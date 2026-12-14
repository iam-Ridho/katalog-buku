"use client";

import { simpanBuku } from "@/app/buku/action";
import Link from "next/link";
import { useActionState } from "react";

export default function FormBuku({ daftarKategori, buku }) {
    const [state, formAction, onProcess] = useActionState(simpanBuku, {});

    const awal = state.nilai ?? buku ?? {};
    const error = state.error ?? {};

    return (
        <form action={formAction} className="form">
            <input type="hidden" name="id" defaultValue={buku?.id} />

            <label htmlFor="judul">Judul Buku</label>
            <input id="judul" name="judul" defaultValue={awal.judul} />
            {error.judul && <p className="galat">{error.judul}</p>}

            <label htmlFor="penulis">Penulis</label>
            <input id="penulis" name="penulis" defaultValue={awal.penulis} />
            {error.penulis && <p className="galat">{error.penulis}</p>}

            <label htmlFor="tahun">Tahun Terbit</label>
            <input id="tahun" name="tahun" type="number" defaultValue={awal.tahun} />
            {error.tahun && <p className="galat">{error.tahun}</p>}

            <label htmlFor="harga">Harga (Rp)</label>
            <input id="harga" name="harga" type="number" step="0.01" defaultValue={awal.harga} />
            {error.harga && <p className="galat">{error.harga}</p>}

            <label htmlFor="stok">Stok</label>
            <input id="stok" name="stok" type="number" defaultValue={awal.stok ?? 0} />
            {error.stok && <p className="galat">{error.stok}</p>}

            <label htmlFor="kategori_id">Kategori</label>
            <select
                id="kategori_id"
                name="kategori_id"
                key={awal.kategori_id}
                defaultValue={awal.kategori_id ?? ""}
            >
                <option value="">-- Pilih Kategori --</option>
                {daftarKategori.map((k) => (
                    <option key={k.id} value={k.id} >
                        {k.nama}
                    </option>
                ))}
            </select>
            {error.kategori_id && <p className="galat">{error.kategori_id}</p>}

            <div className="tombol-form">
                <button type="submit" className="tombol" disabled={onProcess}>
                    {onProcess ? "Menyimpan..." : "Simpan"}
                </button>
                <Link href="/buku" className="tombol tommbol-abu">
                    Batal
                </Link>
            </div>
        </form>
    )
}