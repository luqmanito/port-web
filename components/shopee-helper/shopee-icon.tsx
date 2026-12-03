import React from "react";

export default function ShopeeHelperIcon({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <span
      className={`${className} inline-flex shrink-0 items-center justify-center rounded-[28%] bg-[#ee4d2d] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.18)]`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-[62%] w-[62%]" fill="none">
        <path
          d="M12.5 19h23l-1.8 18h-19.4l-1.8-18Z"
          fill="currentColor"
          opacity=".96"
        />
        <path
          d="M18 20v-3a6 6 0 0 1 12 0v3"
          stroke="#ee4d2d"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M28.2 24.8c-1.1-.8-2.5-1.2-4.1-1.2-2.6 0-4.4 1.2-4.4 3 0 4 8.6 1.8 8.6 5.8 0 1.8-1.8 3-4.5 3-1.7 0-3.3-.5-4.5-1.4"
          stroke="#ee4d2d"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
