import { notFound } from "next/navigation";

/** Alamat yang tidak dikenal memakai halaman 404 dua bahasa. */
export default function UnknownPage() {
  notFound();
}
