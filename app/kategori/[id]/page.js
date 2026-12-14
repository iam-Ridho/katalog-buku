import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db"

export default async function HalamanDetailKategori({params}) {
    const {id} = await params;

    const [hasil] = await db.query(`
        SELECT * FROM kategori WHERE id = ?
    `, [id]);

    const kategori = hasil[0];
    if(!kategori) notFound();

    const [daftarBuku] = await db.query(`
        SELECT id, judul, penulis FROM buku WHERE kategori_id = ? ORDER BY judul    
    `, [id])

    return (
        <div>
            <h1>Kategori: {kategori.nama}</h1>
            <ul>
                {daftarBuku.map((b) => (
                    <li key={b.id}>
                        <Link href={`/buku/${b.id}`}>{b.judul}</Link> - {b.penulis}
                    </li>
                ))}
            </ul>
            {daftarBuku.length === 0 && <p>Belum ada buku di kategori</p>}
            <p>
                <Link href="/kategori">← Kembali ke daftar kategori</Link>
            </p>
        </div>
    )



}