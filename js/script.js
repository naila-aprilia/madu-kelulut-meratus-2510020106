// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
        menu.classList.toggle("tampil");
    });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total (hanya di halaman pesan.html) =====
const form = document.getElementById("formPesan");

if (form) {
    // ===== 5. Validasi Tanggal Pengantaran =====
    const tanggal = document.getElementById("tanggal");

    // Mengambil tanggal hari ini
    const hariIni = new Date();

    // Mengatur tanggal minimal menjadi besok
    hariIni.setDate(hariIni.getDate() + 1);

    // Mengubah format tanggal menjadi YYYY-MM-DD
    const tahun = hariIni.getFullYear();
    const bulan = String(hariIni.getMonth() + 1).padStart(2, "0");
    const hari = String(hariIni.getDate()).padStart(2, "0");

    const tanggalMinimal = tahun + "-" + bulan + "-" + hari;

    // Membatasi pilihan tanggal agar minimal besok
    tanggal.min = tanggalMinimal;

    const kue = document.getElementById("produk");
    const jumlah = document.getElementById("jumlah");
    const total = document.getElementById("total");

    function hitungTotal() {
        const harga = parseInt(kue.value) || 0;
        const qty = parseInt(jumlah.value) || 0;

        // Menghitung subtotal
        const subtotal = harga * qty;

        // Menghitung ongkos kirim
        let ongkir = 0;

        if (subtotal > 0 && subtotal < 100000) {
            ongkir = 10000;
        }

        // Menghitung total akhir
        const hasil = subtotal + ongkir;

        // Menampilkan rincian pembayaran
        document.getElementById("subtotal").textContent =
            formatRupiah(subtotal);

        document.getElementById("ongkir").textContent =
            formatRupiah(ongkir);

        total.textContent = formatRupiah(hasil);

        return hasil;
    }

    // Menjalankan perhitungan saat produk atau jumlah berubah
    kue.addEventListener("change", hitungTotal);
    jumlah.addEventListener("input", hitungTotal);

    // Menghitung total saat halaman pertama dibuka
    hitungTotal();

    // ===== 4. Validasi & ringkasan pesanan =====
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const wa = document.getElementById("wa").value.trim();
        const error = document.getElementById("pesanError");

        if (nama.length < 3) {
            error.textContent = "Nama minimal 3 huruf.";
            return;
        }

        if (!/^08[0-9]{8,11}$/.test(wa)) {
            error.textContent =
                "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
            return;
        }

        error.textContent = "";

        const namaKue =
            kue.options[kue.selectedIndex].text.split(" - ")[0];

        const ringkasan = document.getElementById("ringkasan");

        ringkasan.innerHTML =
            "<h3>Terima kasih, " + nama + "!</h3>" +
            "<p>Pesanan: " + jumlah.value + " x " + namaKue + "</p>" +
            "<p>Total bayar: <strong>" +
            formatRupiah(hitungTotal()) +
            "</strong></p>" +
            "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>";

        ringkasan.style.display = "block";
    });

}

// ===== 6. Tombol Kembali ke Atas =====
const tombolKeAtas = document.getElementById("keAtas");

// Menampilkan tombol ketika halaman digulir
window.addEventListener("scroll", function () {
    if (tombolKeAtas) {
        if (window.scrollY > 300) {
            tombolKeAtas.classList.add("tampil");
        } else {
            tombolKeAtas.classList.remove("tampil");
        }
    }
});

// Kembali ke bagian paling atas ketika diklik
if (tombolKeAtas) {
    tombolKeAtas.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===== 7. Fitur Dark Mode =====
const tombolMode = document.getElementById("darkMode");

// Mengambil mode yang tersimpan
const modeTersimpan = localStorage.getItem("mode");

// Menerapkan mode yang tersimpan
if (modeTersimpan === "gelap") {
    document.body.classList.add("dark-mode");
}

// Mengatur ikon tombol
function ubahIkonMode() {
    if (tombolMode) {
        tombolMode.textContent =
            document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    }
}

ubahIkonMode();

// Mengganti mode ketika tombol diklik
if (tombolMode) {
    tombolMode.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        // Menyimpan pilihan mode
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("mode", "gelap");
        } else {
            localStorage.setItem("mode", "terang");
        }

        ubahIkonMode();
    });
}
