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
const NONE = "none";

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
  /** String kosong berarti belum dipilih. */
  value: string;
  onChange: (value: string) => void;
  /** Tambahkan pilihan Sekarang, untuk yang masih berjalan. */
  allowOngoing?: boolean;
  /** Tambahkan pilihan untuk mengosongkan bulan. */
  allowEmpty?: boolean;
};

export function MonthSelect({
  id,
  value,
  onChange,
  allowOngoing,
  allowEmpty,
}: MonthSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => onChange(next === NONE ? "" : next)}
    >
      <SelectTrigger id={id}>
        <SelectValue placeholder="Pilih bulan" />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {allowEmpty && <SelectItem value={NONE}>Tidak diisi</SelectItem>}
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

/** Nilai awal untuk isian Selesai: kosong di database berarti masih berjalan. */
export const toEndValue = (start: string | null, end: string | null) =>
  end ?? (start ? ONGOING : "");

export const fromEndValue = (value: string) =>
  value === "" || value === ONGOING ? null : value;
