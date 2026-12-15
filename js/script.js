// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
    menu.classList.toggle("tampil");
});
// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total (hanya di halaman pesan.html) =====
const form = document.getElementById("formPesan");

if (form) {
  const kue = document.getElementById("produk");
  const jumlah = document.getElementById("jumlah");
  const total = document.getElementById("total");

  function hitungTotal() {
    const harga = parseInt(kue.value) || 0;
    const qty = parseInt(jumlah.value) || 0;
    const hasil = harga * qty;
    total.textContent = formatRupiah(hasil);
    return hasil;
  }

  kue.addEventListener("change", hitungTotal);
  jumlah.addEventListener("input", hitungTotal);
  // Menghitung total saat halaman pertama dibuka
  hitungTotal();
  // ===== 4. Validasi & ringkasan pesanan =====
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // cegah halaman reload

    const nama = document.getElementById("nama").value.trim();
    const wa = document.getElementById("wa").value.trim();
    const error = document.getElementById("pesanError");

    if (nama.length < 3) {
      error.textContent = "Nama minimal 3 huruf.";
      return;
    }
    if (!/^08[0-9]{8,11}$/.test(wa)) {
      error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
      return;
    }
    error.textContent = "";

    const namaKue = kue.options[kue.selectedIndex].text.split(" - ")[0];
    const ringkasan = document.getElementById("ringkasan");
    ringkasan.innerHTML =
      "<h3>Terima kasih, " + nama + "!</h3>" +
      "<p>Pesanan: " + jumlah.value + " x " + namaKue + "</p>" +
      "<p>Total bayar: <strong>" + formatRupiah(hitungTotal()) + "</strong></p>" +
      "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>";
    ringkasan.style.display = "block";
  });
}