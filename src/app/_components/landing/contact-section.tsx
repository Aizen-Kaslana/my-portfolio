import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { BrandIcon } from "@/components/brand-icon";
import { type Profile } from "@/lib/types";
import { CopyEmailButton } from "./copy-email-button";

type ContactSectionProps = {
  profile: Pick<Profile, "email" | "githubUrl" | "linkedinUrl">;
};

export function ContactSection({ profile }: ContactSectionProps) {
  const t = useTranslations("Contact");
  const links = [
    { name: "github", label: "GitHub", url: profile.githubUrl },
    { name: "linkedin", label: "LinkedIn", url: profile.linkedinUrl },
  ] as const;

  return (
    <section id="contact" className="bg-surface-tint bg-dots">
      <div className="container-page flex flex-col items-center py-14 text-center">
        <h2 className="text-title font-bold">{t("title")}</h2>
        <p className="text-body text-muted-foreground mt-5">{t("invite")}</p>
        <div className="mt-4 flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="font-heading md:text-title text-primary hover:text-primary-hover flex min-h-11 items-center text-xl font-bold break-all"
          >
            {profile.email}
          </a>
          <CopyEmailButton
            email={profile.email}
            label={t("copy")}
            copiedMessage={t("copied")}
            failedMessage={t("copyFailed")}
          />
        </div>
        <ul className="mt-3 flex flex-wrap justify-center gap-x-9">
          {links.map(
            ({ name, label, url }) =>
              url && (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-body hover:text-primary flex min-h-11 items-center gap-2 font-semibold"
                  >
                    <BrandIcon name={name} />
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-primary size-5"
                    />
                  </a>
                </li>
              ),
          )}
        </ul>
      </div>
    </section>
  );
}
