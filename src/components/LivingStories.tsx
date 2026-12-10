"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

function PanoramicStorySequence({
  suffix,
  lang,
}: {
  suffix: string;
  lang: "id" | "en";
}) {
  return (
    <div className="flex items-stretch h-full shrink-0 select-none">
      {/* SEGMENT 1: Full-Height Story Photo with Editorial Title + Bottom-Left Narrative */}
      <div className="relative w-[290px] sm:w-[370px] lg:w-[420px] h-full shrink-0 overflow-hidden bg-[#1E4D3B]">
        <img
          src="/images/story-laptop2.jpg"
          alt="Mahasiswa dan tetangga nugas di Diruma"
          draggable={false}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-none mb-2">
            {lang === "id" ? "KATANYA SINGGAH," : "STOPPED BY ONCE,"}
          </p>
          <p className="font-mono-ui text-[10px] sm:text-[11px] leading-relaxed text-[#FAFAF8]/95">
            {lang === "id"
              ? "Berawal dari mampir kerja sebentar di Jl. Sultan Agung No. 255, lama-lama jadi ruang pulang paling nyaman untuk nugas, ngopi, dan bercerita."
              : "Started with a quick work session on Jl. Sultan Agung 255—slowly became our favorite living space to study, sip coffee, and unwind."}
          </p>
        </div>
      </div>

      {/* SEGMENT 2: Full-Height Cozy Table Story + 2 Embedded Moment Frames */}
      <div className="relative w-[360px] sm:w-[480px] lg:w-[540px] h-full shrink-0 overflow-hidden bg-[#1E4D3B] border-l-[3px] border-[#FFFFFF]">
        <img
          src="/images/friends.jpg"
          alt="Kebersamaan sore di meja panjang Diruma"
          draggable={false}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"
          aria-hidden="true"
        />

        {/* Two subtle bottom-right inset photo tiles like the uploaded collage */}
        <div className="hidden sm:grid grid-cols-2 gap-1.5 absolute bottom-5 right-5 w-[210px]">
          <div className="aspect-[4/3] overflow-hidden border-2 border-white">
            <img
              src="/images/chicken-bowl.jpg"
              alt="Chicken with Rice"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden border-2 border-white">
            <img
              src="/images/french-fries.jpg"
              alt="French Fries"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="absolute bottom-5 left-5 right-5 sm:right-[235px] text-white">
          <p className="font-mono-ui text-[10px] sm:text-[11px] leading-relaxed text-[#FAFAF8]/95">
            {lang === "id"
              ? "Dari obrolan tugas kelompok sampai tawa akhir pekan bersama Chicken with Rice, French Fries, dan Diruma Tetangga."
              : "From study group talks to weekend laughter over Chicken with Rice, French Fries, and Diruma Tetangga."}
          </p>
        </div>
      </div>

      {/* SEGMENT 3: Tightly-Packed Asymmetric Photo Mosaic Grid (Just like the reference collage!) */}
      <div className="w-[340px] sm:w-[460px] lg:w-[520px] h-full shrink-0 bg-[#FFFFFF] p-[3px] grid grid-cols-3 grid-rows-3 gap-[3px]">
        <div className="col-span-2 row-span-2 overflow-hidden bg-[#E6EFEA]">
          <img
            src="/images/kopi-susu.jpg"
            alt="Diruma Tetangga"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden bg-[#E6EFEA]">
          <img
            src="/images/matcha.jpg"
            alt="Diruma Mertua"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden bg-[#E6EFEA]">
          <img
            src="/images/iced-latte2.jpg"
            alt="Diruma Mantan"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden bg-[#E6EFEA]">
          <img
            src="/images/cemilan.jpg"
            alt="Cemilan Diruma"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden bg-[#E6EFEA]">
          <img
            src="/images/snack-crispy.jpg"
            alt="Otak-Otak Diruma"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden bg-[#E6EFEA]">
          <img
            src="/images/makanan.jpg"
            alt="Nasi Goreng Diruma"
            draggable={false}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* SEGMENT 4: Morning Bar & WFC Story + Right Side Mosaic Strip */}
      <div className="flex items-stretch h-full shrink-0 border-l-[3px] border-[#FFFFFF]">
        <div className="relative w-[270px] sm:w-[330px] h-full overflow-hidden bg-[#1E4D3B]">
          <img
            src="/images/story-laptop1.jpg"
            alt="Suasana kerja pagi di Diruma"
            draggable={false}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="font-mono-ui text-[10px] sm:text-[11px] leading-relaxed text-[#FAFAF8]/95">
              {lang === "id"
                ? "Setiap pagi pukul 07.00 WIB, kehangatan kopi dan sinar matahari di teras siap menyambut hari Anda di Purwokerto Selatan."
                : "Every morning at 7:00 AM, warm brews and sunlit terrace corners welcome your day in South Purwokerto."}
            </p>
          </div>
        </div>

        {/* Dense 2x4 Vertical Photo Mosaic */}
        <div
          key={suffix}
          className="w-[210px] sm:w-[270px] h-full bg-[#FFFFFF] p-[3px] pl-[3px] grid grid-cols-2 grid-rows-3 gap-[3px]"
        >
          <div className="overflow-hidden bg-[#E6EFEA]">
            <img
              src="/images/storefront-3.jpg"
              alt="Teras Depan Diruma"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden bg-[#E6EFEA]">
            <img
              src="/images/v60.jpg"
              alt="Manual Brew V60"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-2 overflow-hidden bg-[#E6EFEA]">
            <img
              src="/images/story-laptop3.jpg"
              alt="Sudut Laptop Diruma"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden bg-[#E6EFEA]">
            <img
              src="/images/chicken-rice.jpg"
              alt="Mie Tek-Tek Purwokerto"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden bg-[#E6EFEA]">
            <img
              src="/images/ricebowl.jpg"
              alt="Sajian Hangat Diruma"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LivingStories() {
  const { lang, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef<number>(0);
  const isPointerOverRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragScrollLeftRef = useRef<number>(0);
  const [isGrabbing, setIsGrabbing] = useState(false);

  // Smooth continuous auto-scroll loop
  useEffect(() => {
    let rafId = 0;
    const step = () => {
      const el = trackRef.current;
      if (el) {
        const now = performance.now();
        const halfWidth = el.scrollWidth / 2;

        if (
          !isPointerOverRef.current &&
          !isDraggingRef.current &&
          now > pausedUntilRef.current &&
          halfWidth > 0
        ) {
          el.scrollLeft += 0.75;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Shift + Mouse Wheel & Touchpad horizontal scroll support
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const halfWidth = el.scrollWidth / 2;
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        const delta =
          e.shiftKey && Math.abs(e.deltaX) === 0 ? e.deltaY : e.deltaX;
        if (delta !== 0) {
          e.preventDefault();
          el.scrollLeft += delta;
          pausedUntilRef.current = performance.now() + 1400;

          if (halfWidth > 0) {
            if (el.scrollLeft >= halfWidth) el.scrollLeft -= halfWidth;
            if (el.scrollLeft < 0) el.scrollLeft += halfWidth;
          }
        }
      }
    };

    const handleScrollWrap = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth <= 0) return;
      if (el.scrollLeft >= halfWidth) {
        el.scrollLeft -= halfWidth;
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("scroll", handleScrollWrap, { passive: true });
    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("scroll", handleScrollWrap);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    setIsGrabbing(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragScrollLeftRef.current = el.scrollLeft;
    pausedUntilRef.current = performance.now() + 1800;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.25;
    trackRef.current.scrollLeft = dragScrollLeftRef.current - walk;
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsGrabbing(false);
    pausedUntilRef.current = performance.now() + 1200;
  };

  return (
    <section
      id="cerita"
      className="w-full h-[100svh] min-h-[600px] bg-[#E6EFEA] flex flex-col justify-between overflow-hidden pb-[78px] md:pb-6 pt-5 md:pt-[76px]"
    >
      {/* Clean Header */}
      <div className="shrink-0 w-full px-5 sm:px-10 pb-3.5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#2D6A4F] mb-1">
            {t("CERITA TETANGGA • @DIRUMACOFFEELIVING", "NEIGHBOR STORIES • @DIRUMACOFFEELIVING")}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[0.98] text-[#1E4D3B]">
            {t(
              "BERAWAL DARI SINGGAH, BERAKHIR JADI KELUARGA",
              "STARTED AS A STOPBY, ENDED UP LIKE FAMILY"
            )}
          </h2>
        </div>
      </div>

      {/* Continuous Seamless Panoramic Photo Collage (Zero straight borders, zero visible scrollbar!) */}
      <div className="flex-1 min-h-0 w-full relative flex flex-col">
        <div
          ref={trackRef}
          onMouseEnter={() => {
            isPointerOverRef.current = true;
          }}
          onMouseLeave={() => {
            isPointerOverRef.current = false;
            stopDragging();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onTouchStart={() => {
            pausedUntilRef.current = performance.now() + 2500;
          }}
          onTouchEnd={() => {
            pausedUntilRef.current = performance.now() + 1400;
          }}
          className={`flex-1 min-h-0 w-full flex items-stretch overflow-x-auto no-scrollbar bg-[#FFFFFF] ${
            isGrabbing ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          <PanoramicStorySequence suffix="set-a" lang={lang} />
          <PanoramicStorySequence suffix="set-b" lang={lang} />
        </div>
      </div>

      {/* Bottom Clean Instagram Link Strip */}
      <div className="shrink-0 w-full px-5 sm:px-10 pt-3 flex items-center justify-between font-mono-ui text-[10px] sm:text-xs text-[#1E4D3B]">
        <span className="font-bold">
          {t("JL. SULTAN AGUNG NO. 255 • PURWOKERTO SELATAN", "JL. SULTAN AGUNG NO. 255 • SOUTH PURWOKERTO")}
        </span>
        <a
          href="https://instagram.com/dirumacoffeeliving"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline underline-offset-4 hover:text-[#2D6A4F]"
        >
          @dirumacoffeeliving
        </a>
      </div>
    </section>
  );
}
