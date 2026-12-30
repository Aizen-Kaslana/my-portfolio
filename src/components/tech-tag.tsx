import { Badge } from "@/components/ui/badge";

export function TechTag({ name }: { name: string }) {
  return (
    <Badge variant="secondary" className="max-w-full shrink whitespace-normal">
      {name}
    </Badge>
  );
}

export function TechTagList({ names }: { names: string[] }) {
  if (names.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => (
        <li key={name} className="flex">
          <TechTag name={name} />
        </li>
      ))}
    </ul>
  );
}
