"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

// Helper to format default sequential filename matching the prompt specification
const formatDefaultFramePath = (index: number): string => {
  const pad = String(index).padStart(2, "0");
  return `/sequence/frame_${pad}_delay-0.067s.webp`;
};

// Fallback generator in case of alternate naming schemes
const formatFallbackPngPath = (index: number): string => {
  const pad = String(index + 1).padStart(3, "0");
  return `/sequence/ezgif-frame-${pad}.png`;
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dynamic frame paths list (detected from API/manifest or generated)
  const [framePaths, setFramePaths] = useState<string[]>([]);
  const framePathsRef = useRef<string[]>([]);

  // Array of preloaded HTMLImageElement objects
  const imagesRef = useRef<HTMLImageElement[]>([]);
  // Tracking the currently displayed and target frame indices
  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  // Loading state
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);

  // Framer Motion useScroll attached to the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Keep ref in sync with state for access in callbacks
  useEffect(() => {
    framePathsRef.current = framePaths;
  }, [framePaths]);

  // -------------------------------------------------------------
  // 1. DYNAMIC SEQUENCE DETECTION
  // -------------------------------------------------------------
  useEffect(() => {
    let isMounted = true;

    async function detectSequence() {
      try {
        // Attempt 1: Next.js API route that inspects /public/sequence at runtime
        const res = await fetch("/api/sequence");
        if (res.ok) {
          const data = await res.json();
          if (data?.frames && Array.isArray(data.frames) && data.frames.length > 0) {
            if (isMounted) {
              setFramePaths(data.frames);
              return;
            }
          }
        }
      } catch {
        // Continue to manifest fallback
      }

      try {
        // Attempt 2: Static manifest.json in /sequence/
        const res = await fetch("/sequence/manifest.json");
        if (res.ok) {
          const manifest = await res.json();
          if (Array.isArray(manifest) && manifest.length > 0) {
            if (isMounted) {
              setFramePaths(manifest);
              return;
            }
          }
        }
      } catch {
        // Continue to default fallback
      }

      // Attempt 3: Default configured sequence (40 frames, expandable up to 89)
      const defaultList: string[] = [];
      for (let i = 0; i < 40; i++) {
        defaultList.push(formatDefaultFramePath(i));
      }
      if (isMounted) {
        setFramePaths(defaultList);
      }
    }

    detectSequence();

    return () => {
      isMounted = false;
    };
  }, []);

  // -------------------------------------------------------------
  // 2. CANVAS DRAWING (object-fit: cover logic)
  // -------------------------------------------------------------
  const renderFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const total = imagesRef.current.length;
    if (total === 0) return;

    const safeIndex = Math.min(total - 1, Math.max(0, targetIndex));
    const targetImg = imagesRef.current[safeIndex];

    // Determine the best image to render (target image if loaded, or nearest loaded image)
    let imgToDraw: HTMLImageElement | null = null;
    if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
      imgToDraw = targetImg;
    } else {
      // Find nearest loaded frame to prevent any blank canvas flashes
      for (let offset = 1; offset < total; offset++) {
        const prev = safeIndex - offset;
        if (prev >= 0 && imagesRef.current[prev]?.complete && imagesRef.current[prev]?.naturalWidth > 0) {
          imgToDraw = imagesRef.current[prev];
          break;
        }
        const next = safeIndex + offset;
        if (next < total && imagesRef.current[next]?.complete && imagesRef.current[next]?.naturalWidth > 0) {
          imgToDraw = imagesRef.current[next];
          break;
        }
      }
    }

    if (!imgToDraw) return;

    // Canvas resolution and dimensions
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    if (canvasWidth === 0 || canvasHeight === 0) return;

    const imgWidth = imgToDraw.naturalWidth || imgToDraw.width;
    const imgHeight = imgToDraw.naturalHeight || imgToDraw.height;
    if (imgWidth === 0 || imgHeight === 0) return;

    // Object-fit: cover calculation
    // Scale factor to cover entire viewport without blank bars
    const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const drawWidth = imgWidth * scale;
    const drawHeight = imgHeight * scale;
    // Center the image within the canvas
    const drawX = (canvasWidth - drawWidth) / 2;
    const drawY = (canvasHeight - drawHeight) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(imgToDraw, drawX, drawY, drawWidth, drawHeight);

    lastDrawnFrameRef.current = safeIndex;
  }, []);

  // Update canvas internal buffer size handling devicePixelRatio
  const updateCanvasDimensions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    const targetWidth = Math.floor(displayWidth * dpr);
    const targetHeight = Math.floor(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // -------------------------------------------------------------
  // 3. IMAGE PRELOADING
  // -------------------------------------------------------------
  useEffect(() => {
    if (framePaths.length === 0) return;

    let isCancelled = false;
    const totalFrames = framePaths.length;
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const handleImageLoaded = (idx: number) => {
      if (isCancelled) return;
      loadedCount++;
      const progress = Math.round((loadedCount / totalFrames) * 100);
      setLoadProgress(progress);

      // Console debugging requested by user
      console.log(`Loaded ${loadedCount} / ${totalFrames} frames`);

      // Draw immediately on the very first frame loaded
      if (loadedCount === 1) {
        updateCanvasDimensions();
        renderFrame(0);
      }

      // If the current target frame just finished loading, re-render it
      if (currentFrameRef.current === idx) {
        renderFrame(idx);
      }

      if (loadedCount >= totalFrames) {
        setIsLoaded(true);
        updateCanvasDimensions();
        renderFrame(currentFrameRef.current);
      }
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = framePaths[i];

      img.onload = () => handleImageLoaded(i);
      img.onerror = () => {
        // Fallback to alternate PNG path if WebP fails
        const fallback = formatFallbackPngPath(i);
        img.src = fallback;
        img.onload = () => handleImageLoaded(i);
        img.onerror = () => {
          // Count anyway so preloader does not stall
          handleImageLoaded(i);
        };
      };

      images.push(img);
    }

    imagesRef.current = images;

    window.addEventListener("resize", updateCanvasDimensions);
    window.addEventListener("orientationchange", updateCanvasDimensions);
    updateCanvasDimensions();

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", updateCanvasDimensions);
      window.removeEventListener("orientationchange", updateCanvasDimensions);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [framePaths, renderFrame, updateCanvasDimensions]);

  // -------------------------------------------------------------
  // 4. SCROLL TO FRAME SCRUBBING
  // -------------------------------------------------------------
  const handleScrollProgress = useCallback(
    (progress: number) => {
      const totalFrames = framePathsRef.current.length || imagesRef.current.length;
      if (totalFrames <= 0) return;

      // Map scroll progress to frame index:
      // frameIndex = Math.floor(scrollProgress * (totalFrames - 1))
      const clampedProgress = Math.min(Math.max(progress, 0), 1);
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(clampedProgress * (totalFrames - 1)))
      );

      // Console debugging requested by user
      console.log(
        `Current frame: ${frameIndex}, Scroll progress: ${clampedProgress.toFixed(3)}`
      );

      if (frameIndex !== currentFrameRef.current || lastDrawnFrameRef.current !== frameIndex) {
        currentFrameRef.current = frameIndex;

        if (rafIdRef.current) {
          cancelAnimationFrame(rafIdRef.current);
        }
        rafIdRef.current = requestAnimationFrame(() => {
          renderFrame(frameIndex);
        });
      }
    },
    [renderFrame]
  );

  // Hook Framer Motion useScroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    handleScrollProgress(latest);
  });

  // Dual Fallback: Native DOM scroll listener to guarantee 100% responsiveness
  useEffect(() => {
    const handleNativeScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollDistance = rect.height - window.innerHeight;
      if (scrollDistance <= 0) return;

      const progress = -rect.top / scrollDistance;
      handleScrollProgress(progress);
    };

    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    // Trigger initial calculation
    handleNativeScroll();

    return () => {
      window.removeEventListener("scroll", handleNativeScroll);
    };
  }, [handleScrollProgress]);

  return (
    <div
      ref={containerRef}
      className="relative h-[500vh] w-full bg-[#0b090a]"
      id="hero-scroll-container"
    >
      {/* Sticky viewport container (sticks to top for 500vh duration) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* HTML5 Canvas Rendering the image sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          style={{ width: "100%", height: "100%" }}
        />

        {/* Ambient Dark Gradient Vignette for seamless bottom and edge blending */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0b090a] via-[#0b090a]/25 to-transparent opacity-90" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#0b090a]/40 via-transparent to-[#0b090a]/40" />

        {/* Parallax Overlay sitting on top of canvas (z-index 10) */}
        <Overlay scrollYProgress={scrollYProgress} />

        {/* Luxury Loading Screen until initial frames preload */}
        {!isLoaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0b090a] text-white transition-opacity duration-700">
            <div className="relative mb-6">
              <div className="h-14 w-14 rounded-full border-2 border-white/10 border-t-[#f43f5e] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-zinc-400">
                {loadProgress}%
              </div>
            </div>
            <div className="text-sm font-medium tracking-widest text-zinc-300 uppercase">
              Janet T &bull; UI/UX
            </div>
            <div className="mt-2 text-xs text-zinc-500 font-mono">
              Preloading visual sequence ({loadProgress}%)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
