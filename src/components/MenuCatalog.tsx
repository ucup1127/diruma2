"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  LOCATION_INFO,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/dirumaData";
import {
  CoffeeCupIcon,
  WarmPlateIcon,
  ArrowHandIcon,
} from "./icons/OrganicIcons";

function CameraBadgeIcon({ active }: { active: boolean }) {
  const stroke = active ? "#FFFFFF" : "#1E4D3B";
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
      <rect x="2.5" y="5.5" width="15" height="10.5" stroke={stroke} strokeWidth="1.6" />
      <path d="M6.5 5.5L8 3.5H12L13.5 5.5" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="10" cy="10.8" r="2.7" stroke={stroke} strokeWidth="1.6" />
    </svg>
  );
}

export function MenuCatalog() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("coffee");
  const [selectedItem, setSelectedItem] = useState<MenuItem>(MENU_ITEMS[0]);

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  const activeCategoryMeta = MENU_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  const handleCategoryClick = (catId: MenuCategoryId) => {
    setActiveCategory(catId);
    const first = MENU_ITEMS.find((i) => i.category === catId);
    if (first) setSelectedItem(first);
  };

  return (
    <section
      id="menu"
      className="w-full h-[100svh] min-h-[600px] flex flex-col overflow-hidden bg-[#FAFAF8] text-[#1E4D3B] pb-[74px] md:pb-0 md:pt-[66px]"
    >
      {/* Clean Top Header (no harsh horizontal line) */}
      <div className="shrink-0 w-full px-4 sm:px-8 pt-4 pb-2 sm:pt-5 sm:pb-3 bg-[#FAFAF8] flex items-center justify-between gap-4">
        <div>
          <p className="font-mono-ui text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#88A896]">
            {t(
              "KLIK MENU UNTUK LIHAT FOTO ASLI",
              "CLICK MENU FOR REAL PHOTO"
            )}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase leading-none text-[#1E4D3B] mt-0.5">
            {t("DAFTAR SAJIAN DIRUMA", "DIRUMA SIGNATURE MENU")}
          </h2>
        </div>

        <span className="hidden sm:inline-block rounded-full bg-[#E6EFEA] px-3.5 py-1 font-mono-ui text-[11px] font-bold uppercase tracking-wider text-[#1E4D3B]">
          {t("DAPUR & BAR PURWOKERTO", "PURWOKERTO KITCHEN & BAR")}
        </span>
      </div>

      {/* MOBILE REAL-PICT COMPACT STRIP */}
      <div className="lg:hidden shrink-0 px-3 pb-2.5 bg-[#FAFAF8]">
        <div className="rounded-2xl bg-[#FFFFFF] border-[1.5px] border-[#1E4D3B]/35 p-2 grid grid-cols-12 gap-2.5 items-stretch">
          <div className="col-span-5 relative h-[106px] sm:h-[130px] rounded-xl overflow-hidden bg-[#E6EFEA]">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedItem.id + selectedItem.photo + "-mob"}
                src={selectedItem.photo}
                alt={lang === "id" ? selectedItem.nameId : selectedItem.nameEn}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <span className="absolute top-1 left-1 bg-[#1E4D3B] text-[#FFFFFF] px-1.5 py-0.5 font-mono-ui text-[9px] font-bold">
              {selectedItem.price}
            </span>
          </div>

          <div className="col-span-7 flex flex-col justify-between min-w-0">
            <div>
              <p className="font-mono-ui text-[9px] font-bold uppercase text-[#C88A55] truncate">
                {lang === "id" ? selectedItem.subtitleId : selectedItem.subtitleEn}
              </p>
              <h3 className="font-display text-lg font-bold uppercase text-[#1E4D3B] leading-tight truncate">
                {lang === "id" ? selectedItem.nameId : selectedItem.nameEn}
              </h3>
              <p className="font-mono-ui text-[9.5px] text-[#1E4D3B]/80 line-clamp-2 mt-0.5 leading-snug">
                {(lang === "id"
                  ? selectedItem.ingredientsId
                  : selectedItem.ingredientsEn
                ).join(" • ")}
              </p>
            </div>

            <a
              href={`${LOCATION_INFO.whatsappUrl}%20Saya%20ingin%20pesan%20${encodeURIComponent(
                selectedItem.nameId
              )}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center justify-center gap-1 bg-[#1E4D3B] py-1 px-2.5 font-mono-ui text-[9.5px] font-bold uppercase text-[#FFFFFF]"
            >
              <span>{t("PESAN SAJIAN INI", "ORDER ITEM")}</span>
              <ArrowHandIcon className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* MAIN BODY (Fits 100svh cleanly on both desktop and mobile!) */}
      <div className="flex-1 min-h-0 w-full grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT: Filter Tabs (Above Tagline!) + Interactive Menu Cards Board */}
        <div className="lg:col-span-7 p-2.5 sm:p-5 xl:p-7 flex flex-col justify-between bg-[#FAFAF8] min-h-0">
          <div className="flex-1 min-h-0 flex flex-col">
            {/* 4 Category Filter Tabs placed right above the category tagline */}
            <div
              role="tablist"
              aria-label={t("Kategori Menu Diruma", "Diruma Menu Categories")}
              className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-2.5 sm:mb-3 shrink-0"
            >
              {MENU_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`cursor-pointer rounded-full px-1 sm:px-3 py-1.5 sm:py-2 font-mono-ui text-[8.5px] sm:text-[11px] font-bold uppercase tracking-tight sm:tracking-wider border-[1.5px] transition-colors truncate ${
                      isActive
                        ? "bg-[#1E4D3B] text-[#FFFFFF] border-[#1E4D3B]"
                        : "bg-[#FFFFFF] text-[#1E4D3B] border-[#1E4D3B]/30 hover:border-[#1E4D3B] hover:bg-[#E6EFEA]"
                    }`}
                  >
                    {lang === "id" ? cat.labelId : cat.labelEn}
                  </button>
                );
              })}
            </div>

            {/* Category Tagline Directly Below Filter Buttons */}
            {activeCategoryMeta && (
              <div className="shrink-0 flex items-center justify-between gap-2 pb-2 mb-2.5 sm:mb-3.5 border-b border-dashed border-[#1E4D3B]">
                <p className="font-mono-ui text-[10px] sm:text-xs text-[#1E4D3B]/85 truncate">
                  {lang === "id"
                    ? activeCategoryMeta.taglineId
                    : activeCategoryMeta.taglineEn}
                </p>
                <span className="font-mono-ui text-[10px] sm:text-[11px] font-bold text-[#C88A55] shrink-0">
                  {filteredItems.length} {t("PILIHAN", "ITEMS")}
                </span>
              </div>
            )}

            {/* Menu Cards Grid */}
            <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {filteredItems.map((item) => {
                  const isSelected = selectedItem.id === item.id;
                  const isFood =
                    item.category === "snacks" || item.category === "heavy";

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className={`cursor-pointer text-left rounded-2xl p-2 sm:p-3 border-[1.5px] transition-colors flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#1E4D3B] text-[#FFFFFF] border-[#1E4D3B]"
                          : "bg-[#FFFFFF] text-[#1E4D3B] border-[#1E4D3B]/25 hover:border-[#1E4D3B] hover:bg-[#E6EFEA]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-0.5 sm:mb-1">
                          <div className="inline-flex items-center gap-1 min-w-0">
                            {isFood ? (
                              <WarmPlateIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            ) : (
                              <CoffeeCupIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            )}
                            {item.badgeId && (
                              <span
                                className={`hidden sm:inline-block px-1.5 py-0.5 font-mono-ui text-[9px] font-bold uppercase border ${
                                  isSelected
                                    ? "bg-[#C88A55] text-[#FFFFFF] border-[#C88A55]"
                                    : "bg-[#E6EFEA] text-[#1E4D3B] border-[#1E4D3B]"
                                }`}
                              >
                                {lang === "id" ? item.badgeId : item.badgeEn}
                              </span>
                            )}
                          </div>
                          <span className="font-mono-ui text-[11px] sm:text-sm font-bold shrink-0">
                            {item.price}
                          </span>
                        </div>

                        <h3 className="font-display text-[15px] sm:text-xl font-bold uppercase leading-tight">
                          {lang === "id" ? item.nameId : item.nameEn}
                        </h3>

                        <p
                          className={`font-mono-ui text-[9.5px] sm:text-[11px] mt-0.5 line-clamp-1 ${
                            isSelected ? "text-[#E6EFEA]" : "text-[#2D6A4F]"
                          }`}
                        >
                          {lang === "id" ? item.subtitleId : item.subtitleEn}
                        </p>
                      </div>

                      <div
                        className={`mt-1.5 sm:mt-2 pt-1 sm:pt-1.5 border-t border-dashed flex items-center justify-between font-mono-ui text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider ${
                          isSelected
                            ? "border-[#88A896] text-[#E6EFEA]"
                            : "border-[#1E4D3B]/40 text-[#1E4D3B]"
                        }`}
                      >
                        <span className="truncate">
                          {isSelected
                            ? t("DILIHAT", "VIEWING")
                            : t("LIHAT FOTO", "SEE PHOTO")}
                        </span>
                        <CameraBadgeIcon active={isSelected} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Delivery Apps Bar */}
          <div className="mt-2 pt-2 border-t-[1.5px] border-[#1E4D3B] flex flex-wrap items-center justify-between gap-2 font-mono-ui text-[10px] sm:text-xs shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold">
                {t("Pesan antar:", "Delivery:")}
              </span>
              <a
                href="https://gofood.co.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 hover:text-[#2D6A4F]"
              >
                GoFood
              </a>
              <span>|</span>
              <a
                href="https://food.grab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 hover:text-[#2D6A4F]"
              >
                GrabFood
              </a>
              <span>|</span>
              <a
                href="https://shopee.co.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 hover:text-[#2D6A4F]"
              >
                ShopeeFood
              </a>
            </div>
          </div>
        </div>

        {/* DESKTOP RIGHT: Framed Real-Pict Photo Showcase (Organic soft-corner frame, no straight divider line!) */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#FAFAF8] p-6 xl:p-8 items-center justify-center min-h-0">
          <div className="w-full max-w-md rounded-3xl bg-[#FFFFFF] border-[1.5px] border-[#1E4D3B]/35 p-4 flex flex-col">
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-dashed border-[#88A896]">
              <span className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#2D6A4F]">
                {t("REAL PICT • SAJIAN DIRUMA", "REAL PICT • DIRUMA SERVE")}
              </span>
              <span className="rounded-full px-2.5 py-0.5 bg-[#1E4D3B] text-[#FFFFFF] font-mono-ui text-xs font-bold">
                {selectedItem.price}
              </span>
            </div>

            <div className="relative h-[195px] xl:h-[235px] w-full rounded-2xl overflow-hidden bg-[#E6EFEA]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedItem.id + selectedItem.photo}
                  src={selectedItem.photo}
                  alt={
                    lang === "id"
                      ? `${selectedItem.nameId} - ${selectedItem.subtitleId}`
                      : `${selectedItem.nameEn} - ${selectedItem.subtitleEn}`
                  }
                  initial={{ opacity: 0.25, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.26 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute bottom-2.5 left-2.5 bg-[#FFFFFF] border border-[#1E4D3B] px-2 py-0.5 font-mono-ui text-[10px] font-bold uppercase text-[#1E4D3B]">
                {lang === "id"
                  ? selectedItem.tastingNotesId
                  : selectedItem.tastingNotesEn}
              </div>
            </div>

            <div className="pt-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl xl:text-3xl font-bold uppercase text-[#1E4D3B] leading-none">
                  {lang === "id" ? selectedItem.nameId : selectedItem.nameEn}
                </h3>
                <span className="font-mono-ui text-[11px] font-bold text-[#C88A55] shrink-0">
                  {lang === "id"
                    ? selectedItem.subtitleId
                    : selectedItem.subtitleEn}
                </span>
              </div>

              <p className="mt-2 font-mono-ui text-[11px] text-[#1E4D3B]/85 leading-relaxed line-clamp-2">
                {lang === "id"
                  ? selectedItem.descriptionId
                  : selectedItem.descriptionEn}
              </p>

              <div className="mt-3 pt-2.5 border-t border-dashed border-[#1E4D3B]">
                <div className="flex flex-wrap gap-1.5">
                  {(lang === "id"
                    ? selectedItem.ingredientsId
                    : selectedItem.ingredientsEn
                  ).map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full px-2.5 py-0.5 bg-[#E6EFEA] font-mono-ui text-[10px] font-bold text-[#1E4D3B]"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`${LOCATION_INFO.whatsappUrl}%20Saya%20ingin%20pesan%20${encodeURIComponent(
                  selectedItem.nameId
                )}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 w-full rounded-full inline-flex items-center justify-center gap-2 bg-[#1E4D3B] py-2.5 px-4 font-mono-ui text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#2D6A4F] transition-colors"
              >
                <span>{t("PESAN SAJIAN INI", "ORDER THIS ITEM")}</span>
                <ArrowHandIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
