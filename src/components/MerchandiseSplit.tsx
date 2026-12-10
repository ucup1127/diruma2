"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { MERCH_ITEMS, LOCATION_INFO } from "@/data/dirumaData";

export function MerchandiseSplit() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="galeri"
      className="w-full h-[100svh] min-h-[600px] pb-[74px] md:pb-0 md:pt-[66px] grid grid-cols-1 lg:grid-cols-2 border-y-[1.5px] border-[#1E4D3B] overflow-hidden"
    >
      {/* KOLOM KIRI (50% - Katalog Produk Kedai Diruma) */}
      <div className="bg-[#2D6A4F] text-[#FFFFFF] p-4 sm:p-8 lg:p-10 flex flex-col justify-between min-h-0">
        <div>
          <p className="font-mono-ui text-[10px] font-bold uppercase tracking-[0.16em] text-[#E6EFEA] mb-1">
            {t("MERCHANDISE RESMI", "OFFICIAL MERCHANDISE")}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[0.98] text-[#FFFFFF] mb-4 sm:mb-6">
            {t("LINI PRODUK KEDAI DIRUMA", "DIRUMA SHOP LINEUP")}
          </h2>

          {/* Grid Kartu Produk Kotak Bersih (rounded-none) */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {MERCH_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFFFF] text-[#1E4D3B] border-[1.5px] border-[#1E4D3B] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square w-full overflow-hidden border-b-[1.5px] border-[#1E4D3B] bg-[#FAFAF8]">
                    <img
                      src={item.photo}
                      alt={lang === "id" ? item.nameId : item.nameEn}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-2 sm:p-3">
                    <h3 className="font-mono-ui text-[10px] sm:text-xs font-bold leading-snug text-[#1E4D3B] line-clamp-2 min-h-[28px] sm:min-h-[34px]">
                      {lang === "id" ? item.nameId : item.nameEn}
                    </h3>
                    <p className="mt-1 font-mono-ui text-[11px] sm:text-sm font-bold text-[#2D6A4F]">
                      {item.price}
                    </p>
                  </div>
                </div>

                <div className="px-2 sm:px-3 pb-2.5 sm:pb-3">
                  <a
                    href={`${LOCATION_INFO.whatsappUrl}%20Saya%20ingin%20beli%20${encodeURIComponent(
                      item.nameId
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono-ui text-[10px] sm:text-[11px] font-bold text-[#1E4D3B] border-b border-dashed border-[#1E4D3B] pb-0.5 hover:text-[#C88A55] hover:border-[#C88A55] transition-colors"
                  >
                    {t("Beli sekarang", "Buy now")}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="hidden sm:block pt-4 border-t border-dashed border-[#E6EFEA]/40 font-mono-ui text-xs text-[#E6EFEA]">
          {t(
            "Tersedia di kasir Diruma Jl. Sultan Agung No. 255 & pemesanan WhatsApp.",
            "Available at Diruma cashier Jl. Sultan Agung No. 255 & via WhatsApp."
          )}
        </p>
      </div>

      {/* KOLOM KANAN (50% - Foto Etalase Pintu Kedai Asli) */}
      <div className="relative min-h-[210px] lg:min-h-0 border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-[#1E4D3B] overflow-hidden bg-[#FAFAF8]">
        <img
          src="/images/storefront-3.jpg"
          alt="Etalase Pintu Masuk dan Jendela Kaca Diruma Coffee & Living Purwokerto"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute top-3 left-3 sm:top-6 sm:left-6 bg-[#FFFFFF] border-[1.5px] border-[#1E4D3B] px-3 py-1.5">
          <p className="font-display text-base sm:text-lg font-bold uppercase text-[#1E4D3B] leading-none">
            DIRUMA
          </p>
          <p className="font-mono-ui text-[9px] sm:text-[10px] font-bold text-[#2D6A4F] mt-0.5">
            NO. 255 • PURWOKERTO
          </p>
        </div>

        <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 bg-[#1E4D3B] border-[1.5px] border-[#FFFFFF] px-3 py-2 text-[#FFFFFF]">
          <p className="font-mono-ui text-[9px] uppercase tracking-widest text-[#E6EFEA]">
            {t("STIKER JAM BUKA", "OPENING HOURS")}
          </p>
          <p className="font-mono-ui text-[10px] sm:text-xs font-bold mt-0.5">
            {t("SETIAP HARI • 07.00 - 22.00 WIB", "DAILY • 07:00 - 22:00 WIB")}
          </p>
        </div>
      </div>
    </section>
  );
}
