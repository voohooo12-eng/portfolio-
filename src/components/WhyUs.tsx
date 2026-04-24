"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function WhyUs() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDragging) return;

    const updatePositionFromX = (clientX: number) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));

      setPosition(percentage);
    };

    const handleMouseMove = (e: MouseEvent) => updatePositionFromX(e.clientX);
    const handleTouchMove = (e: TouchEvent) => updatePositionFromX(e.touches[0].clientX);
    const handlePointerUp = () => setIsDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchend", handlePointerUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchend", handlePointerUp);
    };
  }, [isDragging]);

  return (
    <section className="bg-card py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <Reveal className="mb-16 md:mb-20 text-center">
          <p className="eyebrow text-gold mb-4">— Transformation</p>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05] mb-6">
            A Seamless Experience
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            With Essajees Atelier, transforming your space is as smooth an experience as sliding this bar.
          </p>
        </Reveal>

        {/* Image Slider */}
        <Reveal className="mb-12">
          <div
            ref={containerRef}
            className="relative w-full aspect-video overflow-hidden rounded-lg cursor-col-resize bg-neutral-100 group select-none"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* After Image (Full Background) */}
            <img
              src="https://images.unsplash.com/photo-1600121848503-99c6b0dd6b3f?w=1400&h=800&fit=crop&q=90"
              alt="After - Luxury transformed space"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${position}%`, pointerEvents: "none" }}
            >
              <img
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1400&h=800&fit=crop&q=90"
                alt="Before - Bare room"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>

            {/* Thin Subtle Divider Line */}
            <div
              className="absolute top-0 h-full w-px bg-gold/40 pointer-events-none transition-all duration-75"
              style={{ left: `${position}%`, transform: "translateX(-50%)" }}
            />

            {/* Simple Elegant Handle */}
            <div
              className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing group/handle"
              style={{ left: `${position}%`, pointerEvents: "auto" }}
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* Circular Handle - Minimal Design */}
              <div className="relative">
                {/* Outer Circle */}
                <div className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center bg-white/5 backdrop-blur-sm transition-all duration-300 group-hover/handle:border-gold/80 group-hover/handle:bg-white/10">
                  {/* Inner Arrows */}
                  <div className="flex items-center gap-0.5 text-gold/60 transition-colors duration-300 group-hover/handle:text-gold/90">
                    <ChevronLeft size={14} strokeWidth={2.5} />
                    <ChevronRight size={14} strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </div>
            {/* Before/After Labels - Minimal Style */}
            <div className="absolute bottom-4 left-4 text-white text-xs font-medium opacity-70 drop-shadow-sm pointer-events-none">
              Before
            </div>
            <div className="absolute bottom-4 right-4 text-white text-xs font-medium opacity-70 drop-shadow-sm pointer-events-none">
              After
            </div>
          </div>
        </Reveal>

        {/* Footer Text */}
        <Reveal className="text-center">
          <p className="text-foreground/60 text-sm md:text-base leading-relaxed">
            While we do the heavy lifting, all you need to do is walk into your brand new space.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
