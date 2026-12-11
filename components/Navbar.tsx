
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "../app/globals.css"

export default function Navbar() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    router.push(`/buku?search=${encodeURIComponent(search)}`);
  };

  return (
    <nav>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <Link href="/">
          <div>📖</div>
          <span>Perpustakaan Digital</span>
        </Link>

        <div>
          <Link href="/">Beranda</Link>
        </div>

        <div>
          <Link href="/buku">Buku</Link>
        </div>

        <div>
          <Link href="/tentang">Tentang</Link>
        </div>

        <form onSubmit={handleSearch} className="flex shrink-0 gap-2">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul buku..."
                className="rounded-lg border px-3 py-2"
            />
            <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
            >
                Cari
            </button>
            </form>
      </div>
    </nav>
  );
}
