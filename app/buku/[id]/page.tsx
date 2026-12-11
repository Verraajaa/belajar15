
import buku from "@/data/buku";
import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

export default async function DetailBuku({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const detail = buku.find(
    (item) => item.id === Number(id)
  );

  if (!detail) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        {/* Tombol Kembali */}
        <Link
          href="/buku"
          className="mb-8 inline-block font-semibold text-indigo-600 hover:text-indigo-800"
        >
          ← Kembali ke Daftar Buku
        </Link>

        {/* Detail Buku */}
        <div className="grid gap-8 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">

          {/* Ilustrasi Buku */}
          <div className="flex min-h-80 items-center justify-center rounded-2xl bg-indigo-50 text-9xl">
            📚
          </div>

          {/* Informasi Buku */}
          <div>
            <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
              {detail.kategori}
            </span>

            <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
              {detail.judul}
            </h1>

            <p className="mt-3 text-lg text-slate-500">
              Oleh {detail.penulis}
            </p>

            <div className="my-8 space-y-4 border-y border-slate-100 py-6">
              <p className="text-slate-600">
                <strong className="text-slate-900">Penerbit:</strong>{" "}
                {detail.penerbit}
              </p>

              <p className="text-slate-600">
                <strong className="text-slate-900">Tahun Terbit:</strong>{" "}
                {detail.tahun}
              </p>

              <p className="text-slate-600">
                <strong className="text-slate-900">Stok:</strong>{" "}
                {detail.stok} buku
              </p>
            </div>

            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Deskripsi Buku
            </h2>

            <p className="leading-relaxed text-slate-600">
              {detail.deskripsi}
            </p>

            <Link
              href="/buku"
              className="mt-8 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Lihat Buku Lainnya
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
