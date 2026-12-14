"use client";
import { formatRupiah } from "@/lib/format";
import Link from "next/link";
import { useState } from "react";
import TombolHapus from "./TombolHapus";
import { hapusBuku } from "@/app/buku/action";

export default function TabelBuku({ daftarBuku }) {
    const [kata, setKata] = useState("");

    const hasil = daftarBuku.filter((buku) => buku.judul.toLowerCase().includes(kata.toLowerCase()));

    return (
        <div>
            <input
                className="cari"
                placeholder="Cari judul buku..."
                value={kata}
                onChange={(e) => setKata(e.target.value)}
            />

            <table>
                <thead>
                    <tr>
                        <th>Judul</th>
                        <th>Penulis</th>
                        <th>Tahun</th>
                        <th className="angka">Harga</th>
                        <th className="angka">Stok</th>
                        <th>Kategori</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {hasil.map((b) => (
                        <tr key={b.id}>
                            <td>
                                <Link href={`/buku/${b.id}`}>{b.judul}</Link>
                            </td>
                            <td>{b.penulis}</td>
                            <td>{b.tahun}</td>
                            <td className="angka">{formatRupiah(b.harga)}</td>
                            <td className="angka">{b.stok}</td>
                            <td>{b.nama_kategori}</td>
                            <td>
                                <div className="aksi">
                                    <Link href={`/buku/${b.id}/ubah`} className="tombol tombol-abu">
                                        Ubah
                                    </Link>
                                    <TombolHapus id={b.id} nama={b.judul} action={hapusBuku} />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {hasil.length === 0 && <p>Buku tidak ditemukan</p>}
        </div>
    )
}