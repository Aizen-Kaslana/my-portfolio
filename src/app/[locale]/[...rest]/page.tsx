import { notFound } from "next/navigation";

/** Mengarahkan alamat yang tidak dikenal ke halaman 404. */
export default function UnknownPage() {
  notFound();
}
