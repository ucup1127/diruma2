"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { HERO_NAV_ITEMS } from "@/data/dirumaData";
import {
  CoffeeCupIcon,
  InstagramOrganicIcon,
  LocationPinIcon,
} from "./icons/OrganicIcons";

function HandDrawnHomeCupMark({
  stroke = "#FFFFFF",
  cupFill = "#1E4D3B",
  steamColor = "#88A896",
  className = "w-8 h-8",
}: {
  stroke?: string;
  cupFill?: string;
  steamColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <path
        d="M5 17L18 6L31 17V30H5V17Z"
        stroke={stroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 18H22V23C22 25.2 20.2 27 18 27H17C14.8 27 13 25.2 13 23V18Z"
        fill={cupFill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M22 19.5H23.8C24.8 19.5 25.5 20.3 25.5 21.3C25.5 22.3 24.8 23 23.8 23H22"
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M16 14.5C15.5 13 17 12 16.5 10.5"
        stroke={steamColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M19.5 14.5C19 13 20.5 12 20 10.5"
        stroke={steamColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const { lang, setLang, toggleLang, t } = useLanguage();
  const [activeHash, setActiveHash] = useState("#tentang");

  useEffect(() => {
    const ids = ["tentang", "menu", "cerita", "lokasi"];
    const onScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.4;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollMid) {
          setActiveHash(`#${ids[i]}`);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mobileTabs = [
    {
      href: "#tentang",
      label: "DIRUMA",
      renderIcon: (active: boolean) => (
        <HandDrawnHomeCupMark
          stroke={active ? "#FFFFFF" : "#1E4D3B"}
          cupFill={active ? "#88A896" : "#E6EFEA"}
          steamColor={active ? "#E6EFEA" : "#C88A55"}
          className="w-5 h-5"
        />
      ),
    },
    {
      href: "#menu",
      label: "MENU",
      renderIcon: () => <CoffeeCupIcon className="w-5 h-5" />,
    },
    {
      href: "#cerita",
      label: t("CERITA", "STORIES"),
      renderIcon: () => <InstagramOrganicIcon className="w-5 h-5" />,
    },
    {
      href: "#lokasi",
      label: t("LOKASI", "LOCATION"),
      renderIcon: () => <LocationPinIcon className="w-5 h-5" />,
    },
  ];

  return (
    <>
      {/* DESKTOP TOP NAVBAR (md and up) */}
      <header className="hidden md:block fixed top-0 inset-x-0 z-50 w-full bg-[#1E4D3B]/92 backdrop-blur-[2px] border-b border-[#88A896]/35">
        <nav
          aria-label="Navigasi Utama Diruma"
          className="w-full px-10 py-3.5 flex items-center justify-between gap-4"
        >
          <a
            href="#tentang"
            className="inline-flex items-center gap-3 text-white focus:outline-none"
          >
            <HandDrawnHomeCupMark />
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-bold tracking-[0.06em] uppercase text-white">
                DIRUMA
              </span>
              <span className="font-mono-ui text-[9px] tracking-[0.2em] uppercase text-[#E6EFEA]">
                COFFEE &amp; LIVING
              </span>
            </div>
          </a>

          <div className="flex items-center gap-7 font-mono-ui text-xs font-bold uppercase tracking-[0.12em] text-white">
            <ul className="flex items-center gap-7">
              {HERO_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`py-1 border-b transition-colors ${
                      activeHash === item.href
                        ? "border-[#88A896] text-[#E6EFEA]"
                        : "border-transparent hover:border-[#88A896] hover:text-[#E6EFEA]"
                    }`}
                  >
                    {lang === "id" ? item.labelId : item.labelEn}
                  </a>
                </li>
              ))}
            </ul>

            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center border border-white/60"
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`cursor-pointer px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  lang === "id"
                    ? "bg-[#FFFFFF] text-[#1E4D3B]"
                    : "bg-transparent text-white/80 hover:text-white"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`cursor-pointer px-2.5 py-1 text-[11px] font-bold border-l border-white/60 transition-colors ${
                  lang === "en"
                    ? "bg-[#FFFFFF] text-[#1E4D3B]"
                    : "bg-transparent text-white/80 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* MOBILE FLOATING BOTTOM NAVBAR (Logo/Icon + Label) */}
      <nav
        aria-label="Navigasi Bawah Mobile Diruma"
        className="md:hidden fixed bottom-3 inset-x-3 mx-auto max-w-md z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-[1.5px] border-[#1E4D3B] rounded-2xl shadow-[0_8px_24px_rgba(30,77,59,0.16)] overflow-hidden grid grid-cols-5"
      >
        {mobileTabs.map((tab) => {
          const isActive = activeHash === tab.href;
          return (
            <a
              key={tab.href}
              href={tab.href}
              onClick={() => setActiveHash(tab.href)}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 font-mono-ui text-[9.5px] font-bold uppercase tracking-wider transition-colors ${
                isActive
                  ? "bg-[#1E4D3B] text-[#FFFFFF]"
                  : "bg-transparent text-[#1E4D3B] hover:bg-[#E6EFEA]"
              }`}
            >
              {tab.renderIcon(isActive)}
              <span className="leading-none">{tab.label}</span>
            </a>
          );
        })}

        {/* Language Toggle Tab */}
        <button
          type="button"
          onClick={toggleLang}
          aria-label={t("Ganti Bahasa", "Switch Language")}
          className="cursor-pointer flex flex-col items-center justify-center gap-1 py-2 px-1 bg-[#FAFAF8]/90 border-l border-[#1E4D3B]/25 text-[#1E4D3B] font-mono-ui text-[9.5px] font-bold uppercase tracking-wider active:bg-[#E6EFEA]"
        >
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-md border border-[#1E4D3B] text-[9px] font-bold leading-none">
            {lang.toUpperCase()}
          </span>
          <span className="leading-none">{lang === "id" ? "BAHASA" : "LANG"}</span>
        </button>
      </nav>
    </>
  );
}
