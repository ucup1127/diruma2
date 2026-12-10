"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { BaristaCharacter } from "./illustrations/BaristaCharacter";
import {
  HeroBarBackWall,
  HeroBarForeground,
} from "./illustrations/HeroBarScene";

/**
 * SECTION 1: FULL-VIEWPORT ILLUSTRATED COFFEE BAR & INTERACTIVE BARISTA (100vh)
 * - 1 full desktop screen (h-[100svh] min-h-[600px]) edge-to-edge without welcome card
 * - Layer 1: Illustrated bar back wall (sunlit glass window, small polaroid photo cards, menu board)
 * - Layer 2: Hand-drawn Barista tracking cursor horizontally behind the counter while waving
 * - Layer 3: Full-width wooden bar counter with espresso machine, grinder, cups & pastry display
 */
export function HeroSection() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [zoneSpeech, setZoneSpeech] = useState<"left" | "center" | "right">("center");

  const targetX = useMotionValue(0);
  const smoothX = useSpring(targetX, { stiffness: 110, damping: 20, mass: 0.9 });

  const rawTilt = useMotionValue(0);
  const smoothTilt = useSpring(rawTilt, { stiffness: 170, damping: 18 });

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 260, damping: 24 });
  const eyeY = useSpring(rawEyeY, { stiffness: 260, damping: 24 });

  const lastClientXRef = useRef<number | null>(null);
  const tiltTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const checkTouch = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const mobile = coarse || window.innerWidth < 768;
      setIsTouchDevice(mobile);
      if (mobile) targetX.set(0);
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, [targetX]);

  // Subtle greeting rotation on touch devices
  useEffect(() => {
    if (!isTouchDevice) return;
    const zones: Array<"left" | "center" | "right"> = ["center", "left", "right"];
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % zones.length;
      setZoneSpeech(zones[idx]);
    }, 4000);
    return () => clearInterval(timer);
  }, [isTouchDevice]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isTouchDevice || !heroRef.current) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Travel smoothly across the open center workspace between espresso/grinder & pastry case
      const maxTravel = Math.min(260, vw * 0.19);
      const ratio = (e.clientX / vw) * 2 - 1; // -1 to 1
      targetX.set(ratio * maxTravel);

      // Update contextual speech bubble based on cursor zone
      if (e.clientX < vw * 0.34) {
        setZoneSpeech("left");
      } else if (e.clientX > vw * 0.66) {
        setZoneSpeech("right");
      } else {
        setZoneSpeech("center");
      }

      if (lastClientXRef.current !== null) {
        const deltaX = e.clientX - lastClientXRef.current;
        rawTilt.set(Math.max(-7, Math.min(7, deltaX * 0.22)));
        if (tiltTimerRef.current) clearTimeout(tiltTimerRef.current);
        tiltTimerRef.current = setTimeout(() => rawTilt.set(0), 120);
      }
      lastClientXRef.current = e.clientX;

      const baristaCenterX = vw / 2 + ratio * maxTravel;
      rawEyeX.set(Math.max(-1, Math.min(1, (e.clientX - baristaCenterX) / 360)) * 2.2);
      rawEyeY.set(Math.max(-1, Math.min(1, (e.clientY - vh * 0.65) / 300)) * 1.6);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (tiltTimerRef.current) clearTimeout(tiltTimerRef.current);
    };
  }, [isTouchDevice, rawEyeX, rawEyeY, rawTilt, targetX]);

  const speechText =
    zoneSpeech === "left"
      ? t(
          "ESPRESSO & V60 HANGAT SIAP DISEDUH!",
          "FRESH ESPRESSO & V60 READY TO BREW!"
        )
      : zoneSpeech === "right"
        ? t(
            "ADA CROISSANT & PISANG GULA AREN JUGA!",
            "CROISSANTS & PALM SUGAR BANANA TOO!"
          )
        : t(
            "HALO TETANGGA! MAU NGOPI HARI INI?",
            "HELLO NEIGHBOR! COFFEE TODAY?"
          );

  return (
    <section
      id="tentang"
      ref={heroRef}
      className="relative w-full h-[100svh] min-h-[580px] overflow-hidden bg-[#FAFAF8]"
    >
      {/* LAYER 1: Full-Bleed Illustrated Bar Back Wall (Menu Board + Small Photo Cards + Window) */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <HeroBarBackWall />
      </div>

      {/* LAYER 2: Interactive Cursor-Tracking Barista (Lifted above floating mobile bottom nav) */}
      <div className="absolute bottom-[130px] md:bottom-[72px] lg:bottom-[86px] inset-x-0 z-10 flex justify-center pointer-events-none">
        <BaristaCharacter
          x={smoothX}
          tilt={smoothTilt}
          eyeX={eyeX}
          eyeY={eyeY}
          speechText={speechText}
        />
      </div>

      {/* LAYER 3: Full-Width Wooden Bar Counter (Sits cleanly above floating mobile bottom nav) */}
      <div className="absolute bottom-[72px] md:bottom-0 inset-x-0 z-20 w-full pointer-events-none">
        <HeroBarForeground />
      </div>
    </section>
  );
}
