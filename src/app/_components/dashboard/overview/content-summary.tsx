import { type LucideIcon } from "lucide-react";
import Link from "next/link";

import { Panel, PanelBody } from "@/app/_components/dashboard/panel";

type ContentSummaryProps = {
  title: string;
  href: string;
  icon: LucideIcon;
  headline: string;
  detail: string;
};

export function ContentSummary({
  title,
  href,
  icon: Icon,
  headline,
  detail,
}: ContentSummaryProps) {
  return (
    <Panel
      icon={
        <Icon aria-hidden="true" className="text-muted-foreground size-5" />
      }
      title={
        <Link href={href} className="hover:underline">
          {title}
        </Link>
      }
    >
      <PanelBody className="py-4 md:py-4">
        <p className="font-heading text-subheading font-semibold">{headline}</p>
        <p className="text-small text-muted-foreground mt-1">{detail}</p>
      </PanelBody>
    </Panel>
  );
}
