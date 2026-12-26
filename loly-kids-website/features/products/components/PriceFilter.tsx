
'use client';


import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { PRICE_MIN, PRICE_STEP } from '../utils/filters';

const slider =
  'absolute inset-0 w-full appearance-none bg-transparent pointer-events-none accent-loly-sky ' +
  '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none ' +
  '[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full ' +
  '[&::-webkit-slider-thumb]:bg-loly-sky [&::-moz-range-thumb]:pointer-events-auto';

interface Props {
  highestPrice: number;
  min?: number;
  max?: number;
  onChange: (min?: number, max?: number) => void;
}

export default function PriceFilter({
  highestPrice,
  min,
  max,
  onChange,
}: Props) {
  const t = useTranslations("Products");
  // Don't force the minimum limit to PRICE_STEP
  const step = highestPrice < PRICE_STEP ? 1 : PRICE_STEP;

  const limit =
    highestPrice <= PRICE_STEP
      ? Math.max(PRICE_MIN, highestPrice)
      : Math.ceil(highestPrice / PRICE_STEP) * PRICE_STEP;

  const [range, setRange] = useState<[number, number]>([
    Math.min(min ?? PRICE_MIN, limit),
    Math.min(max ?? limit, limit),
  ]);

  // Sync local state when URL filters or API values change
  useEffect(() => {
    setRange([
      Math.min(min ?? PRICE_MIN, limit),
      Math.min(max ?? limit, limit),
    ]);
  }, [min, max, limit]);

  const [low, high] = range;

  const commit = () => {
    onChange(
      low > PRICE_MIN ? low : undefined,
      high < limit ? high : undefined
    );
  };

  return (
    <div className="pt-6 border-t border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4 font-serif">
        {t("price")}</h3>

      <div className="relative h-4">
        <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded bg-gray-200" />

        {/* Minimum price */}
        <input
          type="range"
          aria-label={t("minimumPrice")}
          min={PRICE_MIN}
          max={limit}
          step={step}
          value={low}
          className={slider}
          onPointerUp={commit}
          onKeyUp={commit}
          onChange={(e) =>
            setRange([
              Math.min(Number(e.target.value), high - step),
              high,
            ])
          }
        />

        {/* Maximum price */}
        <input
          type="range"
          aria-label={t("maximumPrice")}
          min={PRICE_MIN}
          max={limit}
          step={step}
          value={high}
          className={slider}
          onPointerUp={commit}
          onKeyUp={commit}
          onChange={(e) =>
            setRange([
              low,
              Math.max(Number(e.target.value), low + step),
            ])
          }
        />
      </div>

      <div className="mt-3 flex justify-between text-sm text-gray-600">
        <span>{low} {t("egp")}</span>
        <span>{high} {t("egp")}</span>
      </div>
    </div>
  );
}
