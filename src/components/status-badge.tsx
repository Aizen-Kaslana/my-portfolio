import { Badge } from "@/components/ui/badge";
import { type ProjectStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return status === "published" ? (
    <Badge variant="success">Terbit</Badge>
  ) : (
    <Badge variant="muted">Draf</Badge>
  );
}
