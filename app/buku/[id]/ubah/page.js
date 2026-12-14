import FormBuku from "@/components/FormBuku";
import db from "@/lib/db"
import { notFound } from "next/navigation";

export default async function HalamanUbahBuku({ params }) {
    const { id } = await params;

    const [hasil] = await db.query("SELECT * FROM buku WHERE id = ?", [id])
    const buku = hasil[0];
    if (!buku) notFound();

    const [daftarKategori] = await db.query("SELECT id, nama FROM kategori ORDER BY nama")

    return (
        <div>
            <h1>Ubah Buku</h1>
            <FormBuku  daftarKategori={daftarKategori} buku={buku}/>
        </div>
    )
}