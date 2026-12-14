export default function Tentang() {
    return (
        <div>
            <h1>Tentang Aplikasi</h1>
            <p className="desc-tentang">
                Tentang aplikasi ini. Aplikasi ini merupakan latihan untuk membahas dasar-dasar
                dari database mysql, next.js dan react dengan setup sederhana yang cocok untuk belajar. Aplikasi ini
                merupakan CRUD sederhana yang berisi katalog buku, dimana terdapat buku dan kategori buku.
            </p>
            <ul>
                <li>Mengelola kategori buku</li>
                <li>Mengelola data buku beserta kategorinya</li>
                <li>Mencari buku berdasarkan judul</li>
            </ul>
        </div>
    )
}