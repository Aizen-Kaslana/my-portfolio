import { FooterWave } from "@/components/waves";

export function SiteFooter({ name }: { name: string }) {
  return (
    <footer>
      <div className="container-page">
        <div className="flex min-h-20 items-center justify-between gap-4 border-t">
          <p className="font-semibold">{name}</p>
          <p className="text-muted-foreground">© {new Date().getFullYear()}</p>
        </div>
      </div>
      <FooterWave />
    </footer>
  );
}
