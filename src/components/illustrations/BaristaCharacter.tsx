"use client";

import React from "react";
import { motion, AnimatePresence, type MotionValue } from "framer-motion";

interface BaristaCharacterProps {
  x: MotionValue<number>;
  tilt: MotionValue<number>;
  eyeX: MotionValue<number>;
  eyeY: MotionValue<number>;
  speechText: string | null;
}

/**
 * Hand-drawn black-outline Barista illustration (#1A1A1A stroke)
 * wearing deep botanical green apron (#1E4D3B) over crisp white t-shirt,
 * gently waving hand to greet visitors while sliding smoothly behind the bar.
 */
export function BaristaCharacter({
  x,
  tilt,
  eyeX,
  eyeY,
  speechText,
}: BaristaCharacterProps) {
  return (
    <motion.div
      style={{ x }}
      className="relative flex flex-col items-center pointer-events-none select-none will-change-transform"
    >
      {/* Sharp Receipt-Style Speech Bubble */}
      <div className="absolute -top-14 sm:-top-16 left-1/2 -translate-x-1/2 z-30 w-max max-w-[240px]">
        <AnimatePresence mode="wait">
          {speechText && (
            <motion.div
              key={speechText}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="px-3.5 py-2 bg-[#FFFFFF] border-[1.5px] border-[#1E4D3B] text-center relative"
            >
              <p className="font-mono-ui text-[11px] font-bold text-[#1E4D3B] leading-snug">
                {speechText}
              </p>
              <span
                className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#FFFFFF] border-r-[1.5px] border-b-[1.5px] border-[#1E4D3B] rotate-45"
                aria-hidden="true"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hand-Drawn Barista SVG Figure */}
      <motion.div
        style={{ rotate: tilt, transformOrigin: "bottom center" }}
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="w-[165px] sm:w-[195px] md:w-[215px]"
      >
        <svg
          viewBox="0 0 210 235"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Ilustrasi Barista Diruma Coffee & Living"
        >
          {/* Torso - White T-Shirt (drawn first so sleeves connect seamlessly) */}
          <path
            d="M52 142C54 123 70 116 105 116C140 116 156 123 158 142L163 226H47L52 142Z"
            fill="#FFFFFF"
            stroke="#1A1A1A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Waving Right Forearm & Hand (pivots strictly from inside the fixed sleeve cuff!) */}
          <motion.g
            animate={{ rotate: [-5, 7, -3, 6, -5] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "162px 147px", transformBox: "view-box" }}
          >
            {/* Rounded elbow/upper-arm base tucked cleanly inside sleeve */}
            <path
              d="M155 144C158 140 166 141 168 148C174 136 179 124 183 115C186 109 194 112 192 119C188 132 180 148 169 160C163 166 152 157 155 144Z"
              fill="#F3CBB0"
              stroke="#1A1A1A"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M185 114C186 110 190 109 191 113"
              stroke="#1A1A1A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Static Right T-shirt Sleeve (attached firmly to shoulder & overlaps forearm base) */}
          <path
            d="M144 123C158 124 169 133 174 146L156 154C153 147 148 144 142 143"
            fill="#FFFFFF"
            stroke="#1A1A1A"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left Arm holding cup (starts tucked inside left sleeve) */}
          <path
            d="M47 151C40 168 43 184 55 189C64 192 75 187 82 183"
            stroke="#1A1A1A"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M47 151C40 168 43 184 55 189C64 192 75 187 82 183"
            stroke="#F3CBB0"
            strokeWidth="7.2"
            strokeLinecap="round"
          />

          {/* Static Left T-shirt Sleeve (overlaps left upper arm cleanly) */}
          <path
            d="M66 123C51 126 40 137 36 152L54 159C57 150 62 145 68 143"
            fill="#FFFFFF"
            stroke="#1A1A1A"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Botanical Green Apron (#1E4D3B) */}
          <path
            d="M72 122L66 226H144L138 122L126 126C116 131 94 131 84 126L72 122Z"
            fill="#1E4D3B"
            stroke="#1A1A1A"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M75 123C75 108 86 102 105 102C124 102 135 108 135 123"
            stroke="#C88A55"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect
            x="83"
            y="165"
            width="44"
            height="30"
            fill="#15382B"
            stroke="#88A896"
            strokeWidth="1.6"
          />
          <path
            d="M123 142C123 137 128 134 132 135C132 139 128 143 123 142Z"
            fill="#88A896"
          />

          {/* Coffee Cup in Hand */}
          <g transform="translate(74, 168)">
            <path
              d="M3 4H25L22 25C21.6 27.5 19.5 29 17 29H11C8.5 29 6.4 27.5 6 25L3 4Z"
              fill="#FFFFFF"
              stroke="#1A1A1A"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M24 8C29 8 30 16 23.5 18"
              stroke="#1A1A1A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect x="7" y="11" width="14" height="8" fill="#1E4D3B" />
          </g>

          {/* Neck */}
          <rect
            x="95"
            y="95"
            width="20"
            height="22"
            rx="8"
            fill="#F3CBB0"
            stroke="#1A1A1A"
            strokeWidth="2.6"
          />

          {/* Head */}
          <motion.g style={{ rotate: tilt, originX: "105px", originY: "98px" }}>
            <circle cx="72" cy="70" r="6.5" fill="#F3CBB0" stroke="#1A1A1A" strokeWidth="2.4" />
            <circle cx="138" cy="70" r="6.5" fill="#F3CBB0" stroke="#1A1A1A" strokeWidth="2.4" />

            <rect
              x="74"
              y="34"
              width="62"
              height="68"
              rx="29"
              fill="#F6D5BE"
              stroke="#1A1A1A"
              strokeWidth="2.6"
            />

            {/* Hair & Green Barista Cap */}
            <path
              d="M72 62C70 38 83 22 106 22C128 22 140 36 138 60C133 48 122 44 109 44C95 44 82 47 72 62Z"
              fill="#1A1A1A"
              stroke="#1A1A1A"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M76 37C84 23 124 21 135 37C120 33 90 33 76 37Z"
              fill="#1E4D3B"
              stroke="#1A1A1A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Eyebrows */}
            <path d="M86 58C89 56 93 56 96 57.5" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M114 57.5C117 56 121 56 124 58" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" />

            {/* Tracking Eyes */}
            <circle cx="91" cy="67" r="4.8" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.8" />
            <circle cx="119" cy="67" r="4.8" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="1.8" />
            <motion.circle cx="91" cy="67" r="2.4" fill="#1A1A1A" style={{ x: eyeX, y: eyeY }} />
            <motion.circle cx="119" cy="67" r="2.4" fill="#1A1A1A" style={{ x: eyeX, y: eyeY }} />

            {/* Nose & Friendly Smile */}
            <path d="M105 68V75C105 76.5 107 77 108.5 76" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
            <path d="M96 83C99.5 87.5 110.5 87.5 114 83" stroke="#1A1A1A" strokeWidth="2.4" strokeLinecap="round" />
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
