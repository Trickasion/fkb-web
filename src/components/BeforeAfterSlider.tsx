"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";

type Props = {
  afterImageUrl?: string | null;
  beforeImageUrl?: string | null;
};

const DEFAULT_AFTER = "/proje-sonrasi.png";
const DEFAULT_BEFORE = "/proje-oncesi.png";

function BeforeAfterSlider({ afterImageUrl, beforeImageUrl }: Props) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const after = afterImageUrl || DEFAULT_AFTER;
  const before = beforeImageUrl || DEFAULT_BEFORE;

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(event.target.value));
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl group">
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url('${after}')` }}
      />

      <div
        className="absolute inset-0 top-0 left-0 h-full overflow-hidden bg-cover bg-left"
        style={{
          width: `${sliderPosition}%`,
          backgroundImage: `url('${before}')`,
        }}
      />

      <input
        type="range"
        min={0}
        max={100}
        value={sliderPosition}
        onChange={handleSliderChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        aria-label="Öncesi ve sonrası karşılaştırması"
      />

      <div
        className="absolute top-0 bottom-0 w-1 bg-white z-10 pointer-events-none"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#0B1E40] border-2 border-white rounded-full flex items-center justify-center shadow-lg">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 9l4-4 4 4m0 6l-4 4-4-4"
              transform="rotate(90 12 12)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default BeforeAfterSlider;
