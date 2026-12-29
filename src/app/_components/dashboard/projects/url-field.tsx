import { Field } from "@/app/_components/dashboard/field";
import { Input } from "@/components/ui/input";
import { isHttpsUrl } from "@/lib/project-rules";

type UrlFieldProps = {
  id: string;
  label: string;
  errorLabel: string;
  value: string;
  onChange: (value: string) => void;
};

/** Boleh kosong, tetapi kalau diisi harus diawali https:// */
export function UrlField({
  id,
  label,
  errorLabel,
  value,
  onChange,
}: UrlFieldProps) {
  const error =
    value !== "" && !isHttpsUrl(value)
      ? `${errorLabel} harus diawali https://`
      : null;

  return (
    <Field id={id} label={label} error={error}>
      <Input
        id={id}
        type="url"
        value={value}
        placeholder="https://"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value.trim())}
      />
    </Field>
  );
}
