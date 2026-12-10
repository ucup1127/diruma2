"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LOCATION_INFO } from "@/data/dirumaData";
import {
  InstagramOrganicIcon,
  ChatBubbleIcon,
} from "./icons/OrganicIcons";

function BuildingLineSketch({ viewIndex }: { viewIndex: number }) {
  if (viewIndex === 1) {
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-36 bg-[#FFFFFF]"
        aria-label="Sketsa Sudut Ruang Living Diruma"
      >
        <rect x="10" y="14" width="240" height="122" stroke="#1E4D3B" strokeWidth="1.5" />
        {/* Large Glass Window */}
        <rect x="26" y="26" width="96" height="82" stroke="#1E4D3B" strokeWidth="1.5" />
        <line x1="74" y1="26" x2="74" y2="108" stroke="#1E4D3B" strokeWidth="1.2" />
        <line x1="26" y1="67" x2="122" y2="67" stroke="#1E4D3B" strokeWidth="1.2" />
        {/* Wooden Long Table & Stools */}
        <line x1="138" y1="92" x2="234" y2="92" stroke="#1E4D3B" strokeWidth="2" />
        <line x1="152" y1="92" x2="152" y2="124" stroke="#1E4D3B" strokeWidth="1.6" />
        <line x1="220" y1="92" x2="220" y2="124" stroke="#1E4D3B" strokeWidth="1.6" />
        {/* Potted Plant */}
        <path d="M214 66H232L229 88H217L214 66Z" stroke="#1E4D3B" strokeWidth="1.5" />
        <path d="M223 66C215 54 206 58 212 67" stroke="#1E4D3B" strokeWidth="1.5" />
        <path d="M223 66C231 53 240 57 234 67" stroke="#1E4D3B" strokeWidth="1.5" />
        <text x="130" y="144" textAnchor="middle" fill="#1E4D3B" fontSize="9" fontFamily="monospace">
          SUDUT RUANG LIVING — SULTAN AGUNG 255
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-36 bg-[#FFFFFF]"
      aria-label="Sketsa Tampak Depan Gedung Diruma Coffee & Living"
    >
      {/* Ground line */}
      <line x1="10" y1="126" x2="250" y2="126" stroke="#1E4D3B" strokeWidth="1.8" />
      {/* Building Facade Sketch */}
      <path d="M36 52L130 20L224 52V126H36V52Z" stroke="#1E4D3B" strokeWidth="1.7" strokeLinejoin="round" />
      {/* Awning & Hanging Sign */}
      <path d="M48 64H212L204 78H56L48 64Z" stroke="#1E4D3B" strokeWidth="1.5" />
      <rect x="94" y="42" width="72" height="16" stroke="#1E4D3B" strokeWidth="1.4" />
      <text x="130" y="53" textAnchor="middle" fill="#1E4D3B" fontSize="8.5" fontWeight="700" fontFamily="monospace">
        DIRUMA
      </text>
      {/* Glass Door & Windows */}
      <rect x="112" y="84" width="36" height="42" stroke="#1E4D3B" strokeWidth="1.6" />
      <rect x="58" y="84" width="42" height="30" stroke="#1E4D3B" strokeWidth="1.5" />
      <rect x="160" y="84" width="42" height="30" stroke="#1E4D3B" strokeWidth="1.5" />
      {/* Potted Trees Flanking Entrance */}
      <rect x="20" y="106" width="12" height="20" stroke="#1E4D3B" strokeWidth="1.4" />
      <circle cx="26" cy="96" r="10" stroke="#1E4D3B" strokeWidth="1.4" />
      <rect x="228" y="106" width="12" height="20" stroke="#1E4D3B" strokeWidth="1.4" />
      <circle cx="234" cy="96" r="10" stroke="#1E4D3B" strokeWidth="1.4" />
      <text x="130" y="142" textAnchor="middle" fill="#1E4D3B" fontSize="9" fontFamily="monospace">
        TAMPAK DEPAN — PURWOKERTO SELATAN
      </text>
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const [sketchIndex, setSketchIndex] = useState(0);

  return (
    <footer
      id="lokasi"
      className="w-full bg-[#FFFFFF] text-[#1E4D3B] font-mono-ui pb-[78px] md:pb-0 md:pt-[66px]"
    >
      {/* 5-Column Clean TUKU-Style Footer Grid */}
      <div className="w-full px-6 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* KOLOM 1: Ilustrasi Sketsa Gedung & Lokasi */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-mono-ui text-xs font-bold uppercase tracking-[0.14em] text-[#1E4D3B]">
            {t("CEK LOKASI DIRUMA", "CHECK DIRUMA LOCATION")}
          </h2>

          <div className="rounded-2xl border-[1.5px] border-[#1E4D3B]/35 p-2.5 bg-[#FAFAF8] overflow-hidden">
            <BuildingLineSketch viewIndex={sketchIndex} />
            <div className="flex items-center justify-between pt-2 border-t border-dashed border-[#88A896] text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setSketchIndex((i) => (i === 0 ? 1 : 0))}
                className="cursor-pointer hover:underline"
              >
                &lt; {t("SEBELUMNYA", "PREVIOUS")}
              </button>
              <button
                type="button"
                onClick={() => setSketchIndex((i) => (i === 0 ? 1 : 0))}
                className="cursor-pointer hover:underline"
              >
                {t("SELANJUTNYA", "NEXT")} &gt;
              </button>
            </div>
          </div>

          <div className="rounded-2xl border-[1.5px] border-[#1E4D3B]/35 bg-[#FFFFFF] overflow-hidden">
            <div className="p-3.5">
              <p className="text-xs font-bold uppercase text-[#1E4D3B]">
                {LOCATION_INFO.name}
              </p>
              <p className="text-[11px] font-bold text-[#1E4D3B]/80 mt-1 leading-relaxed">
                {LOCATION_INFO.addressShort}
              </p>
              <p className="text-[10px] text-[#88A896] mt-1">
                Karang Malang, Teluk, Banyumas 53145
              </p>
            </div>
            <a
              href={LOCATION_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#1E4D3B] text-[#FFFFFF] text-center py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#2D6A4F] transition-colors"
            >
              {t("Petunjuk arah (Google Maps)", "Directions (Google Maps)")}
            </a>
          </div>
        </div>

        {/* KOLOM 2: DIRUMA LIVING */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E4D3B] border-b border-dashed border-[#1E4D3B] pb-2">
            DIRUMA LIVING
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#tentang" className="hover:underline underline-offset-4">
                {t("Tentang Kami", "About Us")}
              </a>
            </li>
            <li>
              <a href="#cerita" className="hover:underline underline-offset-4">
                {t("Ruang & Fasilitas", "Space & Facilities")}
              </a>
            </li>
            <li>
              <a
                href={LOCATION_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                {t("Reservasi Ruang", "Space Reservation")}
              </a>
            </li>
          </ul>
        </div>

        {/* KOLOM 3: INFO KEDAI */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E4D3B] border-b border-dashed border-[#1E4D3B] pb-2">
            {t("INFO KEDAI", "SHOP INFO")}
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <a href="#menu" className="hover:underline underline-offset-4">
                {t("Menu & Komposisi", "Menu & Ingredients")}
              </a>
            </li>
            <li>
              <a href="#lokasi" className="hover:underline underline-offset-4">
                {t("Lokasi Kedai", "Store Location")}
              </a>
            </li>
            <li>
              <a href="#cerita" className="hover:underline underline-offset-4">
                {t("Cerita Tetangga", "Neighbor Stories")}
              </a>
            </li>
            <li>
              <a href="#galeri" className="hover:underline underline-offset-4">
                {t("Galeri & Merch", "Gallery & Merch")}
              </a>
            </li>
          </ul>
        </div>

        {/* KOLOM 4: JAGA IKATAN PERTETANGGAAN! */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E4D3B] leading-relaxed">
            {t("JAGA IKATAN PERTETANGGAAN!", "STAY CONNECTED, NEIGHBORS!")}
          </h3>
          <div className="flex items-center gap-3">
            <a
              href={LOCATION_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Diruma Coffee & Living"
              className="w-10 h-10 rounded-full bg-[#1E4D3B] text-[#FFFFFF] flex items-center justify-center hover:bg-[#2D6A4F] transition-colors"
            >
              <InstagramOrganicIcon className="w-5 h-5" />
            </a>

            <a
              href={LOCATION_INFO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Diruma Coffee & Living"
              className="w-10 h-10 rounded-full bg-[#1E4D3B] text-[#FFFFFF] flex items-center justify-center hover:bg-[#2D6A4F] transition-colors font-bold text-xs"
            >
              TT
            </a>

            <a
              href={LOCATION_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Diruma Coffee & Living"
              className="w-10 h-10 rounded-full bg-[#1E4D3B] text-[#FFFFFF] flex items-center justify-center hover:bg-[#2D6A4F] transition-colors"
            >
              <ChatBubbleIcon className="w-5 h-5" />
            </a>
          </div>
          <p className="text-[11px] font-bold text-[#1E4D3B]/80">
            {LOCATION_INFO.instagramHandle}
          </p>
        </div>

        {/* KOLOM 5: KOTAK LAYANAN */}
        <div className="lg:col-span-2 space-y-3">
          <a
            href={LOCATION_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border-[1.5px] border-[#1E4D3B]/35 p-3.5 hover:bg-[#E6EFEA] transition-colors"
          >
            <p className="text-xs font-bold text-[#1E4D3B]">
              {LOCATION_INFO.phoneDisplay}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#88A896] mt-1">
              {t("INFORMASI & RESERVASI", "INFO & RESERVATION")}
            </p>
          </a>

          <div className="rounded-2xl border-[1.5px] border-[#1E4D3B]/35 p-3.5 bg-[#FAFAF8]">
            <p className="text-xs font-bold text-[#1E4D3B]">
              {LOCATION_INFO.hours}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#88A896] mt-1">
              {t("JAM BUKA SETIAP HARI", "OPEN DAILY")}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Strip */}
      <div className="w-full px-6 sm:px-10 py-5 border-t border-dashed border-[#88A896] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-wider text-[#1E4D3B]">
        <div className="flex flex-wrap items-center gap-4">
          <a href="#tentang" className="hover:underline">
            {t("SYARAT DAN KETENTUAN", "TERMS & CONDITIONS")}
          </a>
          <span>|</span>
          <a href="#lokasi" className="hover:underline">
            {t("KEBIJAKAN PRIVASI", "PRIVACY POLICY")}
          </a>
        </div>
        <p>©2026 DIRUMA COFFEE &amp; LIVING PURWOKERTO.</p>
      </div>
    </footer>
  );
}
