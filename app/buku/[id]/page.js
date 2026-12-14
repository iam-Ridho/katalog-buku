import { formatRupiah } from "@/lib/format";
import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db"

export default async function HalamanDetailBuku({ params }) {
    const { id } = await params;

    const [hasil] = await db.query(`
        SELECT b.*, k.nama AS nama_kategori
        FROM buku b
        JOIN kategori k ON k.id = b.kategori_id
        WHERE b.id = ?
    `, [id])

    const buku = hasil[0];
    if (!buku) notFound();

    return (
        <div>
            <h1>{buku.judul}</h1>
            <table>
                <tbody>
                    <tr><th>Penulis</th><td>{buku.penulis}</td></tr>
                    <tr><th>Tahun Terbit</th><td>{buku.tahun}</td></tr>
                    <tr><th>Harga</th><td>{formatRupiah(buku.harga)}</td></tr>
                    <tr><th>Stok</th><td>{buku.stok}</td></tr>
                    <tr><th>Kategori</th><td>{buku.nama_kategori}</td></tr>
                </tbody>
            </table>
            <p className="aksi">
                <Link href={`/buku/${buku.id}/ubah`} className="tombol">
                    Ubah
                </Link>
                <Link href="/buku">← Kembali ke daftar buku</Link>
            </p>
        </div>
    )
}