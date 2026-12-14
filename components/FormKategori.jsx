"use client";

import { simpanKategori } from "@/app/kategori/action";
import Link from "next/link";
import { useActionState } from "react";

export default function FormKategori({ kategori }) {
    const [state, formAction, onProcess] = useActionState(simpanKategori, {});

    return (
        <form action={formAction} className="form">
            <input type="hidden" name="id" defaultValue={kategori?.id} />

            <label htmlFor="nama">Nama Kategori</label>
            <input id="nama" name="nama" defaultValue={state.nama ?? kategori?.nama} />
            {state.error && <p className="galat">{state.error}</p>}

            <div className="tombol-form">
                <button type="submit" className="tombol" disabled={onProcess}>
                    {onProcess ? "Menyimpan..." : "Simpan"}
                </button>
                <Link href="/kategori" className="tombol tommbol-abu">
                    Batal
                </Link>
            </div>
        </form>
    )
}