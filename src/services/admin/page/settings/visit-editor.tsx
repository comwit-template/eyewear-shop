"use client";
import { useState } from "react";
import { Button } from "@/lib/components/ui/button";
import { Checkbox } from "@/lib/components/ui/checkbox";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { visitTime, type VisitSettings } from "@/lib/visit";
import { ImageField } from "@/services/admin/_components";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** 매장 사진과 안내, 방문 예약을 받는 시각. */
export function VisitEditor({
  visit,
  onChange,
}: {
  visit: VisitSettings | null;
  onChange(visit: VisitSettings | null): void;
}) {
  const [timesText, setTimesText] = useState(visit?.times.join(", ") ?? "");
  if (!visit)
    return (
      <section className="space-y-4">
        <h3 className="text-title-md">매장 방문</h3>
        <Button
          variant="outline"
          onClick={() => {
            const times = ["12:00", "14:00", "16:00"];
            setTimesText(times.join(", "));
            onChange({
              title: "써 보고 고르기",
              text: "",
              address: "",
              hours: "",
              times,
              closedDays: [],
              capacity: 1,
              days: 14,
            });
          }}
        >
          방문 예약 받기
        </Button>
      </section>
    );
  const update = (patch: Partial<VisitSettings>) =>
    onChange({ ...visit, ...patch });
  const input = (
    key: "title" | "text" | "address" | "hours",
    label: string,
    maxLength: number,
  ) => (
    <TextField label={label} required={key === "title"}>
      <Input
        value={visit[key]}
        maxLength={maxLength}
        onChange={(event) => update({ [key]: event.target.value })}
      />
    </TextField>
  );
  const number = (key: "capacity" | "days", label: string, max: number) => (
    <TextField label={label}>
      <Input
        type="number"
        min={1}
        max={max}
        value={visit[key]}
        onChange={(event) => update({ [key]: Number(event.target.value) })}
      />
    </TextField>
  );
  return (
    <section className="space-y-4">
      <h3 className="text-title-md">매장 방문</h3>
      <div className="flex items-end gap-4">
        {visit.image && (
          <img
            src={visit.image.thumb ?? visit.image.url}
            width={visit.image.width}
            height={visit.image.height}
            alt="매장 사진"
            className="h-28 w-auto"
          />
        )}
        <ImageField
          label="매장 사진"
          helperText="가로 3:2 사진입니다."
          onImage={(image) => update({ image })}
        />
      </div>
      {input("title", "제목", 60)}
      {input("text", "안내 글", 300)}
      {input("address", "주소", 120)}
      {input("hours", "여는 시간", 120)}
      <TextField
        label="예약 받는 시각"
        helperText="12:00, 13:30처럼 쉼표로 나눠 적으세요."
      >
        <Input
          value={timesText}
          onChange={(event) => {
            setTimesText(event.target.value);
            const times = event.target.value
              .split(",")
              .map((time) => time.trim())
              .filter((time) => visitTime.safeParse(time).success);
            update({ times: [...new Set(times)].toSorted().slice(0, 24) });
          }}
        />
      </TextField>
      <div className="flex flex-wrap gap-4" role="group" aria-label="쉬는 요일">
        <span className="text-label">쉬는 요일</span>
        {WEEKDAYS.map((name, day) => (
          <label key={name} className="flex items-center gap-2">
            <Checkbox
              checked={visit.closedDays.includes(day)}
              onCheckedChange={(checked) =>
                update({
                  closedDays: checked
                    ? [...visit.closedDays, day].toSorted()
                    : visit.closedDays.filter((entry) => entry !== day),
                })
              }
            />
            {name}
          </label>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {number("capacity", "한 시각에 받는 예약 수", 20)}
        {number("days", "며칠 뒤까지 받을지", 60)}
      </div>
      <Button variant="ghost" size="sm" onClick={() => onChange(null)}>
        방문 예약 그만 받기
      </Button>
    </section>
  );
}
