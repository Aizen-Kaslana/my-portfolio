"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatMonth } from "@/lib/format";

const FIRST_YEAR = 2020;
const ONGOING = "ongoing";

const months = (() => {
  const lastYear = new Date().getFullYear() + 1;
  const result: string[] = [];
  for (let year = lastYear; year >= FIRST_YEAR; year--) {
    for (let month = 12; month >= 1; month--) {
      result.push(`${year}-${String(month).padStart(2, "0")}`);
    }
  }
  return result;
})();

type MonthSelectProps = {
  id: string;
  defaultValue?: string | null;
  /** Tambahkan pilihan Sekarang, untuk yang masih berjalan. */
  allowOngoing?: boolean;
};

export function MonthSelect({
  id,
  defaultValue,
  allowOngoing,
}: MonthSelectProps) {
  return (
    <Select defaultValue={defaultValue ?? undefined}>
      <SelectTrigger id={id}>
        <SelectValue placeholder="Pilih bulan" />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {allowOngoing && <SelectItem value={ONGOING}>Sekarang</SelectItem>}
        {months.map((month) => (
          <SelectItem key={month} value={month}>
            {formatMonth(month)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Nilai awal untuk isian Selesai: kosong berarti masih berjalan. */
export const toEndValue = (start: string | null, end: string | null) =>
  end ?? (start ? ONGOING : null);
