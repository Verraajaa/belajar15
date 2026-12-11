import Link from "next/link"

export default function Home() {
  return(
    <main>
      <h1>Dashboard Perpustakaan Digital</h1>
      <p>Selamat datang di website Perpustakaan</p>

      <Link href="/buku">Lihat Daftar Buku</Link>
    </main>
  )
}