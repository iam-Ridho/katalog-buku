import TombolHapus from "@/components/TombolHapus";
import db from "@/lib/db"
import Link from "next/link";
import { hapusKategori } from "./action";

export default async function HalamanKategori() {
    // LEFT JOIN + COUNT: hitung jumlah buku di setiap kategori (kategori tanpa buku tetap tampil)
    const [daftarKategori] = await db.query(`
        SELECT k.id, k.nama, COUNT(b.id) AS jumlah_buku
        FROM kategori k
        LEFT JOIN buku b ON b.kategori_id = k.id
        GROUP BY k.id, k.nama
        ORDER BY k.nama
    `);

    return (
        <div>
            <div className="atas-tabel">
                <h1>Daftar Kategori</h1>
                <Link href="/kategori/tambah" className="tombol">
                    + Tambah kategori
                </Link>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama</th>
                        <th className="angka">Jumlah Buku</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {daftarKategori.map((kategori, urutan) => (
                        <tr key={kategori.id}>
                            <td>{urutan + 1}</td>
                            <td>
                                <Link href={`/kategori/${kategori.id}`}>{kategori.nama}</Link>
                            </td>
                            <td className="angka">{kategori.jumlah_buku}</td>
                            <td>
                                <div className="aksi">
                                    <Link href={`/kategori/${kategori.id}/ubah`} className="tombol tombol-abu">
                                        Ubah
                                    </Link>
                                    <TombolHapus id={kategori.id} nama={kategori.nama} action={hapusKategori} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>Total: {daftarKategori.length} kategori</p>
        </div>
    )
}