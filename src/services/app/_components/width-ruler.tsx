"use client";
import { useState, type CSSProperties } from "react";
import { clampWidth, WIDTH_RANGE, type WidthBasis } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { storefrontText as text } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";

const BASES: { value: WidthBasis; label: string; help: string }[] = [
  { value: "frame", label: text.widthFrame, help: text.widthFrameHelp },
  { value: "face", label: text.widthFace, help: text.widthFaceHelp },
];
const { min, max } = WIDTH_RANGE;

/** 폭을 넣는 자. 눈금을 밀거나 숫자를 적는다. 고른 폭은 홈, 폭으로 고르기, 상세가 함께 쓴다. */
export function WidthRuler() {
  const { fit, setFit } = useCatalog((s) => ({
    fit: s.fit,
    setFit: s.actions.setFit,
  }));
  // 두 자리까지 적은 숫자를 바로 고치지 않게, 적는 동안에는 적은 그대로 둔다.
  const [typed, setTyped] = useState<string>();
  const help = BASES.find(({ value }) => value === fit.basis)!.help;
  return (
    <div className="md-ruler">
      <div className="md-ruler-basis" role="group" aria-label={text.widthBasis}>
        {BASES.map(({ value, label }) => (
          <Button
            key={value}
            variant="plain"
            size="none"
            aria-pressed={fit.basis === value}
            onClick={() => setFit({ basis: value })}
          >
            {label}
          </Button>
        ))}
      </div>
      <label className="md-ruler-number">
        <Input
          bare
          inputMode="numeric"
          aria-label={text.widthNumber}
          maxLength={3}
          value={typed ?? String(fit.width)}
          onChange={({ target }) => {
            const value = target.value.replaceAll(/\D/g, "");
            setTyped(value);
            if (Number(value) >= min && Number(value) <= max)
              setFit({ width: Number(value) });
          }}
          onBlur={() => {
            if (typed) setFit({ width: clampWidth(Number(typed)) });
            setTyped(undefined);
          }}
        />
        mm
      </label>
      <div
        className="md-ruler-scale"
        style={{ "--at": (fit.width - min) / (max - min) } as CSSProperties}
      >
        <Input
          bare
          type="range"
          min={min}
          max={max}
          step={1}
          value={fit.width}
          aria-label={text.widthSlider}
          onChange={({ target }) => {
            setTyped(undefined);
            setFit({ width: Number(target.value) });
          }}
        />
        <span aria-hidden="true" className="md-ruler-ticks">
          {Array.from({ length: max - min + 1 }, (_, i) => (
            <i key={i} data-ten={(min + i) % 10 === 0 || undefined}>
              {(min + i) % 10 === 0 && <b>{min + i}</b>}
            </i>
          ))}
        </span>
      </div>
      <p className="md-ruler-help">{help}</p>
    </div>
  );
}
