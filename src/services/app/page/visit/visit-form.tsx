"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Alert } from "@/lib/components/ui/alert";
import { Button } from "@/lib/components/ui/button";
import { Checkbox } from "@/lib/components/ui/checkbox";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { sampleShop } from "@/lib/shop-mode";
import { storefrontText as text } from "@/lib/ui-text";
import { MAX_TRY, visitDays, type VisitSettings } from "@/lib/visit";
import { useCatalog } from "@/services/app/state/catalog";
import { useVisits } from "@/services/app/state/visits";

const PRODUCTS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 20 },
};

/** 날, 시각, 써 볼 선글라스를 고르고 연락처를 남긴다. */
export function VisitForm({ settings }: { settings: VisitSettings }) {
  const visits = useVisits((s) => ({
    full: s.full.load(),
    placed: s.placed,
    error: s.error,
    busy: s.isSaving,
    actions: s.actions,
  }));
  const products = useCatalog((s) => s.list.load(PRODUCTS)).data.items;
  const days = useMemo(() => visitDays(settings), [settings]);
  const [chosen, setDate] = useState<string>();
  // 처음에는 가장 가까운 여는 날의 시각을 보여 준다.
  const date = chosen ?? days.find((day) => !day.closed)?.date;
  const [time, setTime] = useState<string>();
  const [picked, setPicked] = useState<string[]>([]);
  const [agreed, setAgreed] = useState(false);
  const { restore } = visits.actions;
  useEffect(() => restore(), [restore]);
  // 예약을 마치면 긴 양식이 짧아지므로 결과가 보이는 자리로 옮긴다.
  const done = useRef<HTMLElement>(null);
  const sent = useRef(false);
  useEffect(() => {
    if (visits.placed && sent.current)
      done.current?.scrollIntoView({ block: "center" });
  }, [visits.placed]);

  const isFull = (day: string | undefined, slot: string) =>
    visits.full.data.some((entry) => entry.date === day && entry.time === slot);

  if (visits.placed) {
    const { dateLabel, time, products, name, statusLabel } = visits.placed;
    return (
      <section ref={done} className="md-visit-done" role="status">
        <h2>
          {dateLabel} {time}
        </h2>
        <p>
          {sampleShop
            ? "견본 방문 신청 내역"
            : `${name} 님의 방문 신청 · ${statusLabel}`}
        </p>
        {products.length > 0 && (
          <p>
            써 볼 선글라스 ·{" "}
            {products.map((product) => product.name).join(", ")}
          </p>
        )}
        {sampleShop && <p className="md-note">{text.sampleVisit}</p>}
        <Button variant="outline" onClick={() => visits.actions.reset()}>
          새 방문 신청서 작성
        </Button>
      </section>
    );
  }
  return (
    <form
      className="md-visit-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!date || !time || !agreed) return;
        sent.current = true;
        const form = new FormData(event.currentTarget);
        void visits.actions.create({
          name: String(form.get("name")),
          phone: String(form.get("phone")),
          date,
          time,
          productIds: picked,
          agreed,
        });
      }}
    >
      <fieldset>
        <legend>날짜</legend>
        <div className="md-days">
          {days.map(({ date: value, day, month, weekday, closed }, i) => (
            <Button
              key={value}
              variant="plain"
              size="none"
              disabled={closed}
              aria-label={`${month}월 ${day}일 ${weekday}요일${closed ? " 휴무" : ""}`}
              aria-pressed={value === date}
              onClick={() => {
                setDate(value);
                if (time && isFull(value, time)) setTime(undefined);
              }}
            >
              <small>{i === 0 || day === 1 ? `${month}월` : weekday}</small>
              {day}
            </Button>
          ))}
        </div>
      </fieldset>
      <fieldset disabled={!date}>
        <legend>시간</legend>
        <div className="md-times">
          {settings.times.map((slot) => (
            <Button
              key={slot}
              variant="plain"
              size="none"
              disabled={!date || isFull(date, slot)}
              aria-pressed={slot === time}
              onClick={() => setTime(slot)}
            >
              {slot}
            </Button>
          ))}
        </div>
      </fieldset>
      {products.length > 0 && (
        <fieldset>
          <legend>
            써 볼 선글라스 <small>선택 · 최대 {MAX_TRY}개</small>
          </legend>
          <div className="md-try">
            {products.map(({ id, name, images }) => {
              const on = picked.includes(id);
              return (
                <Button
                  key={id}
                  variant="plain"
                  size="none"
                  aria-pressed={on}
                  disabled={!on && picked.length >= MAX_TRY}
                  onClick={() =>
                    setPicked(
                      on
                        ? picked.filter((entry) => entry !== id)
                        : [...picked, id],
                    )
                  }
                >
                  <span className="md-photo">
                    {images[0] && (
                      <img
                        src={images[0].thumb ?? images[0].url}
                        alt=""
                        loading="lazy"
                      />
                    )}
                  </span>
                  {name}
                </Button>
              );
            })}
          </div>
        </fieldset>
      )}
      {sampleShop && (
        <p className="md-note">
          {text.sampleVisit} 이름과 연락처는 가상 정보로 입력해 주세요.
        </p>
      )}
      <div className="md-visit-person">
        <TextField label="이름" required>
          <Input
            name="name"
            autoComplete={sampleShop ? "off" : "name"}
            maxLength={40}
            required
          />
        </TextField>
        <TextField label="연락처" required>
          <Input
            name="phone"
            inputMode="tel"
            autoComplete={sampleShop ? "off" : "tel"}
            placeholder="010-0000-0000"
            maxLength={20}
            required
          />
        </TextField>
      </div>
      <label className="md-agree">
        <Checkbox
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked === true)}
        />
        {text.visitAgree}
      </label>
      {visits.error && <Alert tone="destructive">{visits.error}</Alert>}
      <Button
        type="submit"
        className="md-wide"
        disabled={!date || !time || !agreed || visits.busy}
      >
        {!date || !time
          ? "방문 시간을 선택해 주세요"
          : sampleShop
            ? "견본 방문 신청하기"
            : text.visitBook}
      </Button>
    </form>
  );
}
