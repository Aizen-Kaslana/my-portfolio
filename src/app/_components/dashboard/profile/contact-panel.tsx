import { Field } from "@/app/_components/dashboard/field";
import { Panel, PanelBody } from "@/app/_components/dashboard/panel";
import { Input } from "@/components/ui/input";
import { type ProfilePanelProps } from "./profile-form-values";

export function ContactPanel({ values, onChange }: ProfilePanelProps) {
  return (
    <Panel title="Kontak">
      <PanelBody className="space-y-5">
        <Field id="email" label="Email">
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => onChange({ email: event.target.value })}
          />
        </Field>
        <Field id="github" label="GitHub">
          <Input
            id="github"
            type="url"
            placeholder="https://"
            value={values.githubUrl}
            onChange={(event) => onChange({ githubUrl: event.target.value })}
          />
        </Field>
        <Field id="linkedin" label="LinkedIn">
          <Input
            id="linkedin"
            type="url"
            placeholder="https://"
            value={values.linkedinUrl}
            onChange={(event) => onChange({ linkedinUrl: event.target.value })}
          />
        </Field>
      </PanelBody>
    </Panel>
  );
}
