import { Field } from "@/app/_components/dashboard/field";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Input } from "@/components/ui/input";
import { type Profile } from "@/lib/types";

export function ContactPanel({ profile }: { profile: Profile }) {
  return (
    <Panel title="Kontak">
      <PanelBody className="space-y-5">
        <Field id="email" label="Email">
          <Input
            id="email"
            type="email"
            autoComplete="email"
            defaultValue={profile.email}
          />
        </Field>
        <Field id="github" label="GitHub">
          <Input
            id="github"
            type="url"
            placeholder="https://"
            defaultValue={profile.githubUrl ?? ""}
          />
        </Field>
        <Field id="linkedin" label="LinkedIn">
          <Input
            id="linkedin"
            type="url"
            placeholder="https://"
            defaultValue={profile.linkedinUrl ?? ""}
          />
        </Field>
      </PanelBody>
    </Panel>
  );
}
