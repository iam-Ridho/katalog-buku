"use client";

import { useActionState } from "react";

export default function TombolHapus({ id, nama, action }) {
    const [state, formAction] = useActionState(action, {})

    function konfirmasi(event) {
        if(!confirm(`Yakin menghapus ${nama}?`)) {
            event.preventDefault();
        }
    }

    return (
        <form action={formAction} onSubmit={konfirmasi} className="aksi">
            <input type="hidden" name="id" value={id} />
            <button className="tombol tombol-merah" type="submit">
                Hapus
            </button>
            {state.error && <p className="galat">{state.error}</p>}
        </form>
    )
}