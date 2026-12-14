import FormKategori from "@/components/FormKategori";
import db from "@/lib/db"
import { notFound } from "next/navigation";

export default async function HalamanUbahKategori({ params }) {
    const { id } = await params;

    const [hasil] = await db.query("SELECT * FROM kategori WHERE id = ?", [id])
    const kategori = hasil[0];
    if (!kategori) notFound();

    return (
        <div>
            <h1>Ubah Kategori</h1>
            <FormKategori kategori={kategori} />
        </div>
    )
}