# Product Requirements Document (PRD): Personal Developer Portfolio

## 1. Ringkasan Proyek (Project Overview)
**Nama Proyek:** Website Portofolio Personal - Alief Ilham Ramadhimas
**Tujuan:** Membangun website portofolio interaktif, modern, dan berkinerja tinggi untuk memamerkan keahlian teknis (Full-Stack & Mobile Development), rekam jejak proyek, dan pencapaian akademis.
**Target Output:** Mendapatkan kesempatan magang profesional (*internship*), pekerjaan penuh waktu, atau proyek *freelance* dengan menarik perhatian tim rekrutmen dan *Hiring Manager*.

## 2. Target Pengguna (Target Audience)
* **Recruiter / HR:** Membutuhkan akses cepat untuk melihat kesesuaian profil, riwayat pendidikan (FTI Universitas Pamulang), daftar keahlian, dan mengunduh CV/Resume.
* **Tech Lead / Hiring Manager / Senior Engineer:** Mencari bukti kedalaman teknis melalui studi kasus proyek, kualitas kode pendukung (performa web, responsivitas), dan tautan langsung ke repositori GitHub.

## 3. Spesifikasi Teknis (Tech Stack)
| Komponen | Teknologi Pilihan | Alasan Penggunaan |
| :--- | :--- | :--- |
| **Framework Utama** | Next.js (App Router) | SEO optimal, *routing* efisien, dan performa *rendering* yang cepat (SSG/SSR). |
| **Styling & UI** | Tailwind CSS + shadcn/ui | Desain "modern & clean", *customizable*, memastikan konsistensi visual. |
| **Form Management** | React Hook Form + Zod | Penanganan *state* formulir yang efisien beserta validasi data sisi klien yang aman. |
| **Theming** | `next-themes` | Implementasi fitur *Dark/Light Mode* yang mulus. |
| **Deployment** | Vercel (atau Docker via VPS) | Kemudahan integrasi CI/CD dari GitHub atau *showcase* kemampuan manajemen server/WSL 2. |

## 4. Kebutuhan Fungsional (Functional Requirements)

### 4.1. Navigasi Global
* Terdapat *Sticky Navbar* dengan tautan ke: Home, About, Skills, Projects, Contact.
* Tombol *toggle* untuk berpindah antara *Light Mode* dan *Dark Mode*.

### 4.2. Halaman Beranda (Hero Section)
* Menampilkan *headline* peran secara jelas: "Full-Stack & Mobile Developer".
* Dua *Call to Action* (CTA) utama: Tombol "View Projects" (jangkar ke seksi proyek) dan "Download Resume" (mengunduh *file* PDF).

### 4.3. Seksi Profil & Pendidikan (About Me)
* Menampilkan ringkasan fokus pengembangan saat ini (seperti *Web Security* dan *System Architecture*).
* Menampilkan status ketersediaan untuk magang/kerja.
* Menampilkan kartu informasi pendidikan dan lokasi.

### 4.4. Seksi Keahlian (Skills Showcase)
* Keahlian dikategorikan menggunakan antarmuka berbasis kartu/tab:
    * *Web & Backend* (Next.js, Laravel, Go, Livewire)
    * *Mobile App* (Flutter, Kotlin, Jetpack Compose)
    * *Tools & Infra* (Docker, WSL 2, Git, Cloudflare Tunnel)

### 4.5. Seksi Proyek Utama (Project Showcase)
* Menampilkan minimal 3 proyek utama dalam bentuk *Card* (memanfaatkan komponen *shadcn/ui*):
    1.  **Pelita Smart Attendance:** Sistem presensi biometrik AI Face Recognition.
    2.  **SIMRS Mobile App:** Aplikasi manajemen rumah sakit.
    3.  **Abah Orchid E-Commerce:** Platform inventaris dan *e-commerce* kebun anggrek.
* Setiap kartu proyek memuat: Gambar *thumbnail*, Judul, Deskripsi teknis singkat, *Badge* teknologi yang digunakan, serta tautan ke *Live Demo* dan *GitHub Repository*.

### 4.6. Seksi Kontak (Contact Form)
* Formulir interaktif yang menerima *Nama*, *Email*, *Subjek*, dan *Pesan*.
* Harus memiliki validasi *error handling* (misal: format email harus valid, pesan tidak boleh kosong).
* Menampilkan tautan eksternal ke profil LinkedIn, GitHub, dan Email langsung.

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)
* **Responsivitas:** Antarmuka harus beradaptasi dengan sempurna pada perangkat seluler, tablet, dan *desktop* (*mobile-first approach*).
* **Aksesibilitas (a11y):** Kontras warna memadai (terutama saat *Dark Mode*), struktur HTML semantik, dan navigasi yang mendukung *keyboard*.
* **Performa:** Memanfaatkan komponen `next/image` untuk optimasi gambar otomatis. Skor *Lighthouse* ditargetkan di atas 90 untuk kategori *Performance, Accessibility, Best Practices*, dan *SEO*.

## 6. Fase Pengembangan (Milestones)
* **Fase 1:** *Setup project* (Inisialisasi Next.js, instalasi Tailwind dan shadcn/ui, konfigurasi *Dark Mode*).
* **Fase 2:** Pembuatan komponen statis (Layout, Navbar, Hero, About, Skills, Footer).
* **Fase 3:** Integrasi konten dinamis/kompleks (*Project Cards*, penulisan *case study* proyek).
* **Fase 4:** Implementasi form kontak (React Hook Form + Zod) dan validasi.
* **Fase 5:** *Testing*, optimasi performa/SEO, dan *Deployment* ke *production*.
