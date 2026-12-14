export function formatRupiah(harga) {
    return "Rp " + Number(harga).toLocaleString("id-ID", {minimumFractionDigits: 2})
}