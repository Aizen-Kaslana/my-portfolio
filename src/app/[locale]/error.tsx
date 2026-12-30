"use client";

import { useTranslations } from "next-intl";

import { ErrorState } from "@/components/error-state";

export default function LocaleError() {
  const t = useTranslations("Error");

  return (
    <div className="container-page py-16">
      <ErrorState
        title={t("title")}
        description={t("description")}
        actionLabel={t("action")}
        onRetry={() => window.location.reload()}
      />
    </div>
  );
}
