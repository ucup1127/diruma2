import React from "react";

interface IconProps {
  className?: string;
}

/**
 * Hand-drawn organic SVG icons:
 * thick rounded strokes (strokeWidth 2.2, strokeLinecap round, strokeLinejoin round)
 * layered over a soft sage green (#88A896 / #E6EFEA) organic accent shape.
 */

export function CoffeeCupIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="17" cy="18" r="9.5" fill="#88A896" fillOpacity="0.32" />
      <path
        d="M7 13H21V20C21 23.866 17.866 27 14 27C10.134 27 7 23.866 7 20V13Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 14.5H23.5C25.433 14.5 27 16.067 27 18C27 19.933 25.433 21.5 23.5 21.5H21"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 8.5C10.4 7 11.8 5.8 11.2 4.3"
        stroke="#C88A55"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 8.5C15.4 7 16.8 5.8 16.2 4.3"
        stroke="#88A896"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HousePlantIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <ellipse cx="16.5" cy="12" rx="9" ry="7.5" fill="#88A896" fillOpacity="0.34" />
      <path
        d="M10 20H22L20.2 27.5H11.8L10 20Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 20V10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16 14C16 9.5 20 6.5 24 7C24 11.5 20.5 14.5 16 14Z"
        fill="#88A896"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 16.5C16 12.5 12 9.5 8.5 10C8.5 14 11.5 17 16 16.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OjolScooterIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="15" cy="17" r="9" fill="#88A896" fillOpacity="0.32" />
      <circle
        cx="9"
        cy="23"
        r="3.5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle
        cx="23.5"
        cy="23"
        r="3.5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M6.5 20H14L17 14.5H21L23.5 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 10H22L20.5 14.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="7"
        y="12.5"
        width="6.5"
        height="5"
        rx="1.5"
        fill="#C88A55"
        fillOpacity="0.4"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function WarmPlateIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <ellipse cx="16" cy="21" rx="10" ry="6" fill="#88A896" fillOpacity="0.32" />
      <path
        d="M5 20C5 23.866 9.925 27 16 27C22.075 27 27 23.866 27 20H5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 20C9.5 15.5 12.5 14 16 14C19.5 14 22.5 15.5 23.5 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12.5 10.5C11.8 8.8 13.5 7.5 12.8 6"
        stroke="#C88A55"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18.5 10.5C17.8 8.8 19.5 7.5 18.8 6"
        stroke="#88A896"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LocationPinIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="17" cy="14" r="8.5" fill="#88A896" fillOpacity="0.34" />
      <path
        d="M16 27C16 27 24 19.8 24 13.5C24 9.082 20.418 5.5 16 5.5C11.582 5.5 8 9.082 8 13.5C8 19.8 16 27 16 27Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="13.5"
        r="3"
        fill="#C88A55"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function ClockHandIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="17.5" cy="16.5" r="9.5" fill="#88A896" fillOpacity="0.32" />
      <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M16 10.5V16L20 18.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FamilyTableIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <ellipse cx="16" cy="16" rx="10.5" ry="7.5" fill="#88A896" fillOpacity="0.3" />
      <circle cx="11.5" cy="11.5" r="3" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="20.5" cy="11.5" r="3" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M6.5 23.5C6.5 20.5 8.8 18.5 11.5 18.5C14.2 18.5 16.5 20.5 16.5 23.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M17.5 19C18.4 18.6 19.4 18.5 20.5 18.5C23.2 18.5 25.5 20.5 25.5 23.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WifiOrganicIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="18" r="9" fill="#88A896" fillOpacity="0.32" />
      <path
        d="M6.5 13C11.8 8.5 20.2 8.5 25.5 13"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M10.2 17.2C13.5 14.3 18.5 14.3 21.8 17.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="22" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function ChatBubbleIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="17" cy="15" r="9" fill="#88A896" fillOpacity="0.32" />
      <path
        d="M16 6.5C10.201 6.5 5.5 10.6 5.5 15.6C5.5 18.2 6.8 20.5 8.8 22.1L7.8 26.5L12.6 24.4C13.7 24.6 14.8 24.8 16 24.8C21.799 24.8 26.5 20.7 26.5 15.6C26.5 10.6 21.799 6.5 16 6.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramOrganicIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="7.5" y="7.5" width="18" height="18" rx="5" fill="#88A896" fillOpacity="0.28" />
      <rect
        x="6.5"
        y="6.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <circle cx="16" cy="16" r="4.3" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="21.5" cy="10.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function CheckLeafIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="15" cy="14" r="9.5" fill="#88A896" fillOpacity="0.35" />
      <path
        d="M9 14.5L12.5 18L19.5 10.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowHandIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12H18.5M18.5 12L13 6.5M18.5 12L13 17.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronLeftHandIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 5.5L8.5 12L15 18.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronRightHandIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 5.5L15.5 12L9 18.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownHandIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 9.5L12 15.5L18 9.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuHamburgerIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 8.5H23M5 14H20M5 19.5H23"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseHandIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 7L21 21M21 7L7 21"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BagHandIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 10.5H21.5L20.3 23H7.7L6.5 10.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 10.5V8.5C10.5 6.567 12.067 5 14 5C15.933 5 17.5 6.567 17.5 8.5V10.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
