"use server";
// app/kategori/actions.js — Server Actions: fungsi yang MENGUBAH data kategori.
// Semua fungsi di berkas ini berjalan di server, walaupun dipanggil dari form di browser.
import db from "@/lib/db"
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Dipakai form tambah DAN form ubah. Bedanya: saat ubah, form mengirim id.
export async function simpanKategori(state, formData) {
    const id = formData.get("id");
    const nama = formData.get("nama").trim();

    if (nama === "") {
        return { error: "Nama kategori wajib diisi", nama }
    }
    if (nama.length > 50) {
        return { error: "Nama kategori maksimal 50 karakter", nama }
    }
    if (nama.length < 3) {
        return { error: "Nama kategori minimal 3 karakter", nama }
    }

    try {
        if (id) {
            await db.query("UPDATE kategori SET nama = ? WHERE id = ?", [nama, id]);
        } else {
            await db.query("INSERT INTO kategori (nama) VALUES (?)", [nama])
        }
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return { error: `Kategori ${nama} sudah ada`, nama }
        }
        throw error;
    }

    revalidatePath("/kategori");
    redirect("/kategori");
}

export async function hapusKategori(state, formData) {
    const id = formData.get("id");

    try {
        await db.query("DELETE FROM kategori WHERE id = ?", [id])
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return { error: "Masih dipakai buku, tidak bisa dihapus" }
        }
        throw error
    }

    revalidatePath("/kategori")
    return { error: "" }
}