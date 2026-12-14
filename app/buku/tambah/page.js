import FormBuku from "@/components/FormBuku";
import db from "@/lib/db"

export default async function HalamanTambahBuku() {
    const [daftarKategori] = await db.query("SELECT id, nama FROM kategori ORDER BY nama");

    return (
        <div>
            <h1>Tambah Buku</h1>
            <FormBuku daftarKategori={daftarKategori}/>
        </div>
    )
}