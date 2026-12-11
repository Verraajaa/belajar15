"use client";

import Link from "next/link";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import buku from "@/data/buku";

function BukuContent() {
    const searchParams = useSearchParams();
    const search = searchParams.get("search") || "";
    const [kategori, setKategori] = useState("Semua");

    const daftarKategori = [
        "Semua",
        ...new Set(buku.map((item) => item.kategori)),
    ];

    const filteredBuku = buku.filter((item) => {
        const cocokSearch = item.judul.toLowerCase().includes(search.toLowerCase());

        const cocokKategori = kategori === "Semua" || item.kategori === kategori;

        return cocokSearch && cocokKategori;
    });

    return(
        <main>
            <div>
                <div>
                    <p>KOLEKSI PERPUSTAKAAN</p>

                    <h1>Daftar Buku</h1>

                    <p>Temukan berbagai buku menarik untuk dibaca</p>
                </div>

                {search && (
                    <p>Hasil Pencarian: <strong>{search}</strong></p>
                )}

                <div>
                    <p>Filter Kategori</p>

                <div>
                    {daftarKategori.map((item) => (
                        <button key={item} onClick={() => setKategori(item)} className={`rounded-full px-5 py-2 font-medium transition ${kategori === item ? "bg-indigo-600 text-white" :"bg-white text-slate-600 hover:bg-indigo-100"}`}>{item}</button>
                    ))}
                </div>
                    </div>
            </div>

            <p>Menampilkan {filteredBuku.length} buku</p>

            <div>
                {filteredBuku.map((item) => (
                    <div key={item.id}>
                        <div>📚</div>
                        <span>{item.kategori}</span>

                        <h2>{item.judul}</h2>

                        <Link href={`/buku/${item.id}`}>Lihat detail</Link>
                    </div>
                ))}
            </div>

            {filteredBuku.length === 0 && (
                <div>
                    <p>Buku tidak ditemukan</p>
                </div>
            )}
        </main>
    )
}

export default function BukuPage() {
    return(
        <Suspense fallback={<p className="p-8">Memuat daftar menu</p>}>
            <BukuContent/>
        </Suspense>
    )
}