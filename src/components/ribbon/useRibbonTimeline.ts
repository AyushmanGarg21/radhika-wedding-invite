"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";

export function useRibbonTimeline({
  containerRef,
  onStartOpen,
  onOpenComplete,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  onStartOpen: () => void;
  onOpenComplete: () => void;
}) {
  const hasTriggeredRef = useRef(false);
  const idleTlRef = useRef<gsap.core.Timeline | null>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  const onStartOpenRef = useRef(onStartOpen);
  const onOpenCompleteRef = useRef(onOpenComplete);

  useEffect(() => {
    onStartOpenRef.current = onStartOpen;
    onOpenCompleteRef.current = onOpenComplete;
  }, [onStartOpen, onOpenComplete]);

  // Stage 1: Subtle idle breathing & fabric sway
  useEffect(() => {
    const ctx = gsap.context(() => {
      const idle = gsap.timeline({ repeat: -1, yoyo: true });

      idle
        .to(
          "[data-ribbon='left-ribbon']",
          {
            rotation: 0.85,
            y: 1.5,
            duration: 2.5,
            ease: "sine.inOut",
            transformOrigin: "0% 12%",
          },
          0
        )
        .to(
          "[data-ribbon='right-ribbon']",
          {
            rotation: -0.85,
            y: 1.5,
            duration: 2.5,
            ease: "sine.inOut",
            transformOrigin: "100% 12%",
          },
          0
        )
        .to(
          "[data-ribbon='center-knot']",
          {
            scale: 1.03,
            duration: 2.5,
            ease: "sine.inOut",
            transformOrigin: "50% 50%",
          },
          0
        );

      idleTlRef.current = idle;
    }, containerRef);

    ctxRef.current = ctx;

    return () => {
      idleTlRef.current?.kill();
      openTlRef.current?.kill();
      ctx.revert();
    };
  }, [containerRef]);

  const triggerUntie = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    onStartOpenRef.current();
    idleTlRef.current?.kill();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    ctxRef.current?.add(() => {
      const tl = gsap.timeline({
        defaults: { overwrite: "auto" },
        onComplete: () => {
          onOpenCompleteRef.current();
        },
      });

      if (prefersReducedMotion) {
        tl.to(
          "[data-ribbon='left-ribbon'], [data-ribbon='right-ribbon'], [data-ribbon='center-knot'], [data-cover='left-door'], [data-cover='right-door']",
          { opacity: 0, duration: 0.5, ease: "power2.out" }
        );
        openTlRef.current = tl;
        return;
      }

      // STAGE 2: Knot Loosening & Tension Release (0.00s -> 1.32s)
      tl.to(
        "[data-ribbon='center-knot']",
        {
          rotation: -16,
          scaleX: 1.24,
          scaleY: 0.78,
          y: 6,
          duration: 0.62,
          ease: "power2.out",
          transformOrigin: "50% 50%",
        },
        0
      )
        .to(
          "[data-ribbon='center-knot']",
          {
            rotation: 22,
            scaleX: 1.42,
            scaleY: 0.42,
            y: 28,
            opacity: 0,
            duration: 0.68,
            ease: "power2.in",
          },
          0.62
        )
        // Left & right ribbons loosen & droop downward gradually
        .to(
          "[data-ribbon='left-ribbon']",
          {
            rotation: 15,
            x: -6,
            y: 12,
            rotateX: 16,
            rotateY: -12,
            duration: 0.85,
            ease: "power2.inOut",
            transformOrigin: "0% 12%",
          },
          0.16
        )
        .to(
          "[data-ribbon='right-ribbon']",
          {
            rotation: -15,
            x: 6,
            y: 12,
            rotateX: 16,
            rotateY: 12,
            duration: 0.85,
            ease: "power2.inOut",
            transformOrigin: "100% 12%",
          },
          0.16
        )
        .to(
          "[data-cover='seam-crease']",
          {
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
          },
          0.85
        );

      // STAGE 3: Ribbon Unwrapping & Falling Off Screen (0.98s -> 2.65s)
      tl.to(
        "[data-ribbon='left-ribbon']",
        {
          rotation: 28,
          x: -36,
          y: 56,
          rotateX: 22,
          rotateY: -18,
          duration: 0.76,
          ease: "power1.inOut",
        },
        0.96
      )
        .to(
          "[data-ribbon='right-ribbon']",
          {
            rotation: -28,
            x: 36,
            y: 56,
            rotateX: 22,
            rotateY: 18,
            duration: 0.76,
            ease: "power1.inOut",
          },
          0.96
        )
        .to(
          "[data-ribbon='left-ribbon']",
          {
            rotation: 36,
            x: -245,
            y: 255,
            opacity: 0,
            duration: 0.96,
            ease: "power2.in",
          },
          1.66
        )
        .to(
          "[data-ribbon='right-ribbon']",
          {
            rotation: -36,
            x: 245,
            y: 255,
            opacity: 0,
            duration: 0.96,
            ease: "power2.in",
          },
          1.66
        );

      // STAGE 4: Slow, Majestic Frosted Vellum Gate Opening (1.92s -> 3.95s)
      tl.to(
        "[data-cover='header']",
        {
          opacity: 0,
          y: -12,
          duration: 0.7,
          ease: "power2.out",
        },
        1.92
      )
        .to(
          "[data-cover='left-door']",
          {
            xPercent: -106,
            rotation: -3.5,
            opacity: 0.12,
            duration: 1.65,
            ease: "power2.inOut",
            transformOrigin: "0% 50%",
          },
          2.1
        )
        .to(
          "[data-cover='right-door']",
          {
            xPercent: 106,
            rotation: 3.5,
            opacity: 0.12,
            duration: 1.65,
            ease: "power2.inOut",
            transformOrigin: "100% 50%",
          },
          2.1
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.45,
            ease: "power1.out",
          },
          3.5
        );

      openTlRef.current = tl;
    });
  }, [containerRef]);

  return { triggerUntie };
}
