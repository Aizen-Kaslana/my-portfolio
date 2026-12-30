import { Field } from "@/app/_components/dashboard/field";
import { Textarea } from "@/components/ui/textarea";

type TextareaFieldProps = {
  id: string;
  label: string;
  value: string;
  maxLength: number;
  placeholder?: string;
  onChange: (value: string) => void;
};

/** Isian panjang dengan penghitung karakter. Tingginya tetap, teks yang lebih panjang di-scroll di dalamnya. */
export function TextareaField({
  id,
  label,
  value,
  maxLength,
  placeholder,
  onChange,
}: TextareaFieldProps) {
  const isFull = value.length >= maxLength;

  return (
    <Field
      id={id}
      label={label}
      hint={
        <span
          id={`${id}-count`}
          className={isFull ? "text-destructive font-semibold" : undefined}
        >
          {value.length} / {maxLength}
        </span>
      }
    >
      <Textarea
        id={id}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-describedby={`${id}-count`}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}
