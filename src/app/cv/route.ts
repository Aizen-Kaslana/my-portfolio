import { type NextRequest } from "next/server";

import { getFileName, isAssetUrl } from "@/lib/assets";
import { localize } from "@/lib/format";
import { publicApi } from "@/trpc/public";

/** `/cv` mengunduh CV Indonesia, `/cv?lang=en` CV Inggris. Kalau kosong, memakai CV Indonesia. */
export async function GET(request: NextRequest) {
  const language =
    request.nextUrl.searchParams.get("lang") === "en" ? "en" : "id";
  const { cvIdUrl, cvEnUrl } = await publicApi.profile();
  const url = localize(language, cvIdUrl, cvEnUrl);
  if (!url || !isAssetUrl(url)) {
    return new Response("CV belum diunggah.", { status: 404 });
  }

  const file = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);
  if (!file?.ok) return new Response("CV gagal diambil.", { status: 502 });
  return new Response(file.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${getFileName(url)}"`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
