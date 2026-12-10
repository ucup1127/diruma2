"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const IDLE_TIMEOUT_MS = 25_000;

function DirumaEcoLogo() {
  return (
    <div className="flex flex-col items-center gap-1.5 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 text-[#88A896]"
        aria-hidden="true"
      >
        <path
          d="M6 19L20 7L34 19V33H6V19Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 20H24V25.5C24 27.7 22.2 29.5 20 29.5H19C16.8 29.5 15 27.7 15 25.5V20Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M24 21.5H25.8C26.9 21.5 27.7 22.3 27.7 23.3C27.7 24.3 26.9 25 25.8 25H24"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-lg font-bold tracking-[0.18em] uppercase text-[#88A896]">
        DIRUMA
      </span>
    </div>
  );
}

function CutePottedPlantMascot() {
  return (
    <motion.svg
      viewBox="0 0 64 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-14 text-[#88A896]"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Leaves sprouting from pot head */}
      <path
        d="M32 30C27 18 19 13 15 16C14 21 22 28 32 30Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 30C37 16 46 11 50 15C50 21 42 28 32 30Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 30C31 15 33 7 35 6C38 11 36 22 32 30Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Pot Rim & Body */}
      <rect
        x="18"
        y="30"
        width="28"
        height="7"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M21 37H43L40 58H24L21 37Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Little friendly eyes & smile */}
      <circle cx="28" cy="45" r="1.4" fill="currentColor" />
      <circle cx="36" cy="45" r="1.4" fill="currentColor" />
      <path
        d="M29.5 49C31 50.8 33 50.8 34.5 49"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Little waving arms */}
      <path
        d="M21 43C15 44 12 49 14 53"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M43 43C49 44 52 49 50 53"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Little legs */}
      <path
        d="M27 58V67H24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37 58V67H40"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function EcoIdleOverlay() {
  const { t } = useLanguage();
  const [isSleeping, setIsSleeping] = useState(false);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const resetIdleTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setIsSleeping(true);
      }, IDLE_TIMEOUT_MS);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsSleeping(true);
      }
    };

    const handleWindowBlur = () => {
      setIsSleeping(true);
    };

    const handleUserActivity = () => {
      // Only reset timer if not currently in sleep mode; sleep mode requires an explicit click/tap
      setIsSleeping((sleeping) => {
        if (!sleeping) {
          resetIdleTimer();
        }
        return sleeping;
      });
    };

    resetIdleTimer();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("mousemove", handleUserActivity, { passive: true });
    window.addEventListener("scroll", handleUserActivity, { passive: true });
    window.addEventListener("touchstart", handleUserActivity, { passive: true });
    window.addEventListener("keydown", handleUserActivity);

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("scroll", handleUserActivity);
      window.removeEventListener("touchstart", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
    };
  }, []);

  const wakeUp = () => {
    setIsSleeping(false);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setIsSleeping(true);
    }, IDLE_TIMEOUT_MS);
  };

  return (
    <AnimatePresence>
      {isSleeping && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t(
            "Mode Hemat Daya Diruma Coffee & Living",
            "Diruma Coffee & Living Power Saving Mode"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={wakeUp}
          className="fixed inset-0 z-[100] bg-[#040605] text-[#88A896] flex flex-col items-center justify-center px-6 text-center cursor-pointer select-none"
        >
          <div className="max-w-2xl flex flex-col items-center">
            <DirumaEcoLogo />

            <h2 className="mt-7 font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#88A896] leading-tight">
              {t(
                "HARGAI LINGKUNGAN DENGAN TINDAKAN SEDERHANA",
                "CARE FOR THE ENVIRONMENT WITH SIMPLE ACTIONS"
              )}
            </h2>

            <p className="mt-6 font-mono-ui text-xs sm:text-sm uppercase leading-relaxed tracking-wider text-[#88A896]/90 max-w-xl">
              {t(
                "KETIKA PERANGKAT KAMU SEDANG TIDAK DIGUNAKAN ATAU KAMU SEDANG MENELUSURI LAMAN LAIN, TAMPILAN LAYAR INI AKAN MUNCUL SEHINGGA DAPAT MENGURANGI DAYA YANG DIGUNAKAN.",
                "WHEN YOUR DEVICE IS IDLE OR YOU ARE BROWSING ANOTHER TAB, THIS SCREEN APPEARS TO HELP REDUCE POWER CONSUMPTION."
              )}
            </p>

            <p className="mt-7 font-mono-ui text-xs sm:text-sm uppercase tracking-wider text-[#88A896]">
              {t(
                "KLIK PADA BAGIAN MANA PUN UNTUK MELANJUTKAN PENCARIAN INFORMASI.",
                "CLICK ANYWHERE TO CONTINUE EXPLORING."
              )}
            </p>

            <div className="mt-10">
              <CutePottedPlantMascot />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
