import TabelBuku from "@/components/TabelBuku"
import db from "@/lib/db"
import Link from "next/link"

export default async function HalamanBuku() {
    const [daftarBuku] = await db.query(`
        SELECT b.id, b.judul, b.penulis, b.tahun, b.harga, b.stok, k.nama AS nama_kategori
        FROM buku b
        JOIN kategori k ON k.id = b.kategori_id
        ORDER BY b.judul 
    `)

    return (
        <div>
            <div className="atas-tabel">
                <h1>Daftar Buku</h1>
                <Link href="/buku/tambah" className="tombol">
                    + Tambah Buku
                </Link>
            </div>
            <TabelBuku daftarBuku={daftarBuku} />
        </div>
    )

}