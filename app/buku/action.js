"use server";

import db from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function simpanBuku(state, formData) {
    const nilai = {
        id: formData.get("id"),
        judul: formData.get("judul").trim(),
        penulis: formData.get("penulis").trim(),
        tahun: formData.get("tahun").trim(),
        harga: formData.get("harga").trim(),
        stok: formData.get("stok").trim(),
        kategori_id: formData.get("kategori_id"),
    }

    const error = {};

    if (nilai.judul === "") error.judul = "Judul wajib diisi";
    else if (nilai.judul.length > 150) error.judul = "Judul maksimal 150 karakter";

    if (nilai.penulis === "") error.penulis = "Penulis wajib diisi";
    else if (nilai.judul.length > 100) error.penulis = "Penulis maksimal 100 karakter"

    const tahun = Number(nilai.tahun);
    const tahunIni = new Date().getFullYear();
    if (nilai.tahun === "" || !Number.isInteger(tahun) || tahun < 1000 || tahun > tahunIni) {
        error.tahun = `Tahun harus bilangan bulat antara 1000 dan ${tahunIni}`
    }

    const harga = Number(nilai.harga)
    if (nilai.harga === "" || harga < 0 || Number.isNaN(harga) || harga >= 100000000) {
        error.harga = "Harga harus angka 0 sampai 99.999.999,99"
    }

    const stok = Number(nilai.stok)
    if (nilai.stok === "" || stok < 0 || Number.isNaN(stok) || !Number.isInteger(stok)) {
        error.stok = "Stok harus bilangan bulat"
    }

    if (nilai.kategori_id === "") error.kategori_id = "Kategori wajib dipilih"

    if (Object.keys(error).length > 0) {
        return { error, nilai };
    }

    const data = [nilai.judul, nilai.penulis, tahun, harga, stok, nilai.kategori_id];
    try {
        if (nilai.id) {
            await db.query(
                "UPDATE buku SET judul = ?, penulis = ?, tahun = ?, harga = ?, stok = ?, kategori_id = ? WHERE id = ?",
                [...data, nilai.id]
            )
        } else {
            await db.query(
                "INSERT INTO buku (judul, penulis, tahun, harga, stok, kategori_id) VALUES (?, ?, ?, ?, ?, ?)",
                data
            )
        }
    } catch (error) {
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return { error: { kategori_id: "Kategori tidak ditemukan. Muat ulang halaman" }, nilai }
        }
        throw error;
    }

    revalidatePath("/buku");
    revalidatePath("/kategori");
    redirect("/buku");
}

export async function hapusBuku(state, formData) {
    const id = formData.get("id");
    await db.query("DELETE FROM buku WHERE id = ?", [id])

    revalidatePath("/buku")
    revalidatePath("/kategori")
    return { error: "" }
}