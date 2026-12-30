"use client";

type SkipLinkProps = { label: string };

/** Tautan untuk melewati menu dengan keyboard. */
export function SkipLink({ label }: SkipLinkProps) {
  return (
    <a
      href="#isi"
      onClick={(event) => {
        // Memindahkan fokus tanpa mengubah URL.
        event.preventDefault();
        document.getElementById("isi")?.focus();
      }}
      className="bg-primary text-primary-foreground sr-only rounded-md font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3"
    >
      {label}
    </a>
  );
}
