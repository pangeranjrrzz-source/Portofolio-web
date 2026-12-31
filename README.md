# Portofolio-web
# 🚀 PAW — Personal Portfolio Website (v2)

Website portofolio personal milik **Putra Aditya Prasetiyo Wijaya** (Siswa SMK Jurusan Rekayasa Perangkat Lunak / RPL). Website ini dirancang untuk menampilkan profil, keahlian *web development*, daftar proyek, alur kerja, hingga bukti pembelajaran interaktif dalam tampilan modern yang bersih dan responsif.

![Version](https://shields.io)
![HTML5](https://shields.io)
![CSS3](https://shields.io)
![JavaScript](https://shields.io)

---

## 📋 Daftar Isi
- [Tentang Proyek](#-tentang-proyek)
- [Fitur & Struktur Halaman](#-fitur--struktur-halaman)
- [Upgrade dari v1 ke v2 (Changelog)](#-upgrade-dari-v1-ke-v2-changelog)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Cara Menjalankan di Lokal](#-cara-menjalankan-di-lokal)
- [Rencana Pengembangan (Roadmap)](#-rencana-pengembangan-roadmap)

---

## 💡 Tentang Proyek

**PAW Portfolio v2** dibangun dengan fokus pada kejelasan informasi, konsistensi visual, dan pengalaman pengguna (*user experience*) yang interaktif. Mengusung palet warna utama **Biru Royal**, **Putih Bersih**, dan aksen **Hijau Neon**, website ini tidak hanya berfungsi sebagai etalase karya, tetapi juga mendokumentasikan proses belajar *coding* secara langsung.

---

## ✨ Fitur & Struktur Halaman

1. **Animated Preloader**
   - Layar pembuka *full-screen* dengan animasi indikator persentase (`0%` hingga `100%`) sebelum masuk ke halaman utama.
2. **Floating Pill Navbar & Theme Switcher**
   - Navigasi melayang (*sticky/floating*) dengan akses cepat ke setiap bagian (`About`, `Skills`, `Projects`, `Bukti`, `Magang`, `Journey`) serta tombol CTA `Hire Me`.
   - Widget **Tema** di area *Hero* untuk mengganti skema aksen warna tampilan.
3. **Hero Section & Running Marquee**
   - Tipografi latar berukuran besar (`PUTRA`) yang dipadukan dengan foto profil, ringkasan peran (`WEB DEV` / `React JS Learner`), tombol navigasi karya, serta kartu statistik ringkas (`5 Project`, `7 Skill & Tools`, `5 Konsep Dipelajari`).
   - Dilengkapi *running ticker* (teks berjalan) sebagai pemisah visual antarbagian.
4. **About Me (Bento Grid Layout)**
   - Menampilkan latar belakang pendidikan (Siswa SMK RPL), prinsip kerja (*Jelas · Konsisten · Responsif*), dan visualisasi *progress bar* alur kerja (`Ide → Sketsa → Kode → Uji`).
5. **Cara Saya Bekerja (4-Step Workflow)**
   - Penjabaran proses pengerjaan proyek secara terstruktur: **01 Pahami**, **02 Rancang**, **03 Bangun**, dan **04 Evaluasi**.
6. **Interactive Skills Showcase**
   - Kartu keahlian dengan efek *hover* interaktif yang mencakup: **HTML**, **CSS**, **JavaScript**, **React JS**, **Tailwind CSS**, **VS Code**, dan **Git**.
7. **Projects Showcase**
   - Menampilkan daftar proyek lengkap dengan deskripsi teknis dan pratinjau visual:
     - **Ferrari Website**: Katalog *supercar* dengan *intro video*, galeri kartu melayang, dan efek *scroll-driven*.
     - **Sistem Pesanan Ferrari (PHP + MySQL)**: *Backend REST* untuk kalkulasi pemesanan mobil (model, warna, velg) di sisi server.
     - **My Portfolio**: Website portofolio personal dengan tata letak tipografi modern.
     - **Sistem Peminjaman Buku Perpustakaan** *(Dalam pengembangan / Placeholder)*.
     - **StudyKit** *(Dalam pengembangan / Placeholder)*.
8. **Bukti Belajar & Live Demo ("Coba Hitung Nilai")**
   - Menampilkan cuplikan kode JavaScript (*variabel, perulangan `for`, percabangan `if`, `array`*) beserta penjelasan konsepnya.
   - Fitur interaktif **Coba Hitung Nilai** yang memungkinkan pengunjung memasukkan deretan angka (dipisahkan koma) dan menghitung hasilnya langsung di halaman.
9. **Learning Journey**
   - Peta perjalanan belajar bertahap mulai dari dasar `HTML & CSS`, `JavaScript`, `React JS`, `Tailwind CSS`, `PHP & MySQL`, `Git`, hingga `Proyek Nyata & Portofolio`.
10. **Contact Section & Footer**
    - Formulir pesan instan terintegrasi dengan `mailto:` (*Buka Email & Kirim*) tanpa memerlukan konfigurasi server tambahan, lengkap dengan tautan GitHub dan tombol *scroll* cepat kembali ke atas.

---

## 🔄 Upgrade dari v1 ke v2 (Changelog)

Versi **v2** membawa perombakan besar dari sisi desain antarmuka, interaktivitas, dan kelengkapan konten dibandingkan versi pertama (**v1**):

| Aspek | Versi 1 (`v1`) | Versi 2 (`v2`) |
| :--- | :--- | :--- |
| **Tata Letak & UI** | Struktur halaman statis dasar dengan bagian standar (*Hero, About, Projects, Contact*). | Menggunakan konsep **Bento Grid**, *floating pill navbar*, tipografi *oversized* di *Hero*, dan hierarki visual yang lebih rapi. |
| **Animasi & Transisi** | Minim animasi; perpindahan antarbagian masih kaku. | Penambahan **Preloader persentase**, *running marquee ticker*, efek *hover* pada kartu *skills*, dan animasi *progress bar*. |
| **Fitur Interaktif** | Hanya menampilkan teks dan tautan statis. | Penambahan fitur **Bukti Belajar**, widget kalkulator langsung **Coba Hitung Nilai**, serta pengubah **Tema Warna**. |
| **Konten & Struktur** | Hanya berisi profil singkat dan daftar proyek awal. | Penambahan bagian **Cara Saya Bekerja** (4 langkah) dan **Learning Journey** (7 tahap belajar) untuk menunjukkan proses berpikir. |
| **Responsivitas** | Tampilan masih terbatas pada ukuran layar tertentu. | Penyempurnaan *layout* agar lebih konsisten dan mudah dibaca di berbagai ukuran layar. |

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3 (Flexbox, Grid, Keyframe Animations), Vanilla JavaScript (DOM Manipulation)
- **Tools & Version Control:** Visual Studio Code, Git & GitHub
- **Ekosistem Terkait (Proyek):** React JS, Tailwind CSS, PHP, MySQL

---

## 💻 Cara Menjalankan di Lokal

1. **Clone repositori ini:**
   ```bash
   git clone https://github.com
   ```
2. **Masuk ke direktori proyek:**
   ```bash
   cd nama-repo-portofolio
   ```
3. **Jalankan di browser:**
   - Buka file `portofolio v2.html` (atau `index.html`) langsung di browser, **atau**
   - Gunakan ekstensi **Live Server** di VS Code (`Klik kanan > Open with Live Server`) untuk pengalaman terbaik.

---

## 🗺️ Rencana Pengembangan (Roadmap)

- [ ] Menambahkan elemen **Kubus 3D CSS Berputar** pada bagian *Hero* / *Skills* untuk menampilkan *tech stack* secara visual.
- [ ] Mengganti gambar *placeholder* pada proyek **Sistem Peminjaman Buku Perpustakaan** dan **StudyKit** dengan *screenshot* aplikasi asli.
- [ ] Menambahkan tautan demo langsung (*Live Preview*) dan repositori kode pada setiap kartu proyek.
- [ ] Menambahkan tautan akun Instagram dan pembaruan bagian **Magang**.

---

## 📬 Kontak

- **Nama:** Putra Aditya Prasetiyo Wijaya
- **Email:** [pangeranjiro@gmail.com](mailto:pangeranjiro@gmail.com)
- **GitHub:** [https://github.com](https://github.com)
