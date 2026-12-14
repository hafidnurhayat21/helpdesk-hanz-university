// ============================================================
// DATA & VARIABEL GLOBAL (Array & localStorage)
// ============================================================
const STORAGE_KEY = "hanz_university_helpdesk_tickets_v2";

// Array awal dikosongkan agar saat pertama dibuka total laporan = 0
const dataAwalSimulasi = [];

let daftarPengaduan = muatDataDariStorage();

// ============================================================
// FUNGSI PENYIMPANAN & HELPER
// ============================================================
function muatDataDariStorage() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (tersimpan) {
      const parsed = JSON.parse(tersimpan);
      return Array.isArray(parsed) ? parsed : [];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataAwalSimulasi));
    return [];
  } catch (err) {
    console.error("Gagal membaca localStorage:", err);
    return [];
  }
}

function simpanDataKeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarPengaduan));
  } catch (err) {
    console.error("Gagal menyimpan ke localStorage:", err);
  }
}

function buatKodeTiketBaru() {
  const angkaAcak = Math.floor(100 + Math.random() * 900);
  return `HU-2026-${angkaAcak}`;
}

function dapatkanTanggalHariIni() {
  const sekarang = new Date();
  const hari = String(sekarang.getDate()).padStart(2, "0");
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tahun = sekarang.getFullYear();
  return `${hari}/${bulan}/${tahun}`;
}

// ============================================================
// AJAX: PENGAMBILAN DATA JSON (data/panduan.json)
// ============================================================
function muatPanduanHelpdesk() {
  const $statusBox = $("#ajaxStatus");
  const $container = $("#panduanContainer");
  const $selectKategoriForm = $("#kategoriMasalah");
  const $selectFilterKategori = $("#filterKategori");

  $statusBox
    .removeClass("alert-success alert-error")
    .addClass("alert-info")
    .text("Sedang mengambil data kategori & panduan layanan dari JSON...");

  $.ajax({
    url: "data/panduan.json",
    method: "GET",
    dataType: "json",
    success: function (response) {
      $container.empty();

      const nilaiTerpilihForm = $selectKategoriForm.val();
      const nilaiTerpilihFilter = $selectFilterKategori.val();

      if ($selectKategoriForm.length) {
        $selectKategoriForm.find("option:not(:first)").remove();
      }
      if ($selectFilterKategori.length) {
        $selectFilterKategori.find("option:not(:first)").remove();
      }

      const daftarLayanan = Array.isArray(response.layanan)
        ? response.layanan
        : [];

      for (let i = 0; i < daftarLayanan.length; i++) {
        const item = daftarLayanan[i];

        const kartuHTML = `
          <article class="panduan-card">
            <div class="panduan-top">
              <span class="kode-badge">${item.kode}</span>
              <span class="sla-tag">Estimasi: ${item.estimasiRespon}</span>
            </div>
            <h3>${item.kategori}</h3>
            <p class="panduan-pic">PIC: ${item.pic}</p>
            <p class="panduan-faq">${item.faq}</p>
          </article>
        `;
        $container.append(kartuHTML);

        if ($selectKategoriForm.length) {
          $selectKategoriForm.append(
            `<option value="${item.kategori}">${item.kategori}</option>`,
          );
        }
        if ($selectFilterKategori.length) {
          $selectFilterKategori.append(
            `<option value="${item.kategori}">${item.kategori}</option>`,
          );
        }
      }

      if (nilaiTerpilihForm && $selectKategoriForm.length) {
        $selectKategoriForm.val(nilaiTerpilihForm);
      }
      if (nilaiTerpilihFilter && $selectFilterKategori.length) {
        $selectFilterKategori.val(nilaiTerpilihFilter);
      }

      $statusBox
        .removeClass("alert-info alert-error")
        .addClass("alert-success")
        .html(
          `Berhasil memuat <strong>${daftarLayanan.length} kategori layanan</strong> resmi ${response.kampus || "Hanz University"} tanpa reload halaman.`,
        );
    },
    error: function () {
      $statusBox
        .removeClass("alert-info alert-success")
        .addClass("alert-error")
        .text(
          "Gagal memuat file data/panduan.json via AJAX. Opsi kategori tetap tersedia, namun jalankan via Live Server agar AJAX JSON aktif.",
        );
    },
  });
}

// ============================================================
// RENDER DAFTAR PENGADUAN (Array, Perulangan & continue)
// ============================================================
function renderDaftarTiket() {
  const $tbody = $("#tabelTiketBody");
  const $pesanKosong = $("#pesanKosong");
  const kataKunci = ($("#inputCariTiket").val() || "").toLowerCase().trim();
  const filterKat = $("#filterKategori").val() || "SEMUA";

  $tbody.empty();
  let jumlahTampil = 0;

  for (let i = 0; i < daftarPengaduan.length; i++) {
    const tiket = daftarPengaduan[i];

    if (filterKat !== "SEMUA" && tiket.kategori !== filterKat) {
      continue;
    }

    const teksPencarian =
      `${tiket.kodeTiket} ${tiket.nama} ${tiket.nim} ${tiket.judul}`.toLowerCase();
    if (kataKunci !== "" && !teksPencarian.includes(kataKunci)) {
      continue;
    }

    jumlahTampil++;
    const kelasUrgensi =
      tiket.urgensi === "Mendesak" ? "badge-mendesak" : "badge-normal";

    const barisHTML = `
      <tr data-kode="${tiket.kodeTiket}">
        <td><strong>${tiket.kodeTiket}</strong></td>
        <td>
          <strong>${tiket.nama}</strong><br />
          <small>NIM: ${tiket.nim}</small><br />
          <small>${tiket.email} | ${tiket.telepon}</small>
        </td>
        <td>${tiket.kategori}</td>
        <td>
          <strong>${tiket.judul}</strong><br />
          <small>${tiket.deskripsi}</small>
        </td>
        <td><span class="badge-urgensi ${kelasUrgensi}">${tiket.urgensi}</span></td>
        <td>${tiket.tanggal}</td>
        <td>
          <button type="button" class="btn-hapus" data-kode="${tiket.kodeTiket}">
            Hapus
          </button>
        </td>
      </tr>
    `;

    $tbody.append(barisHTML);
  }

  if (jumlahTampil === 0) {
    $pesanKosong.removeClass("hidden");
  } else {
    $pesanKosong.addClass("hidden");
  }

  perbaruiStatistik();
}

function perbaruiStatistik() {
  const total = daftarPengaduan.length;
  let totalMendesak = 0;

  for (let i = 0; i < daftarPengaduan.length; i++) {
    if (daftarPengaduan[i].urgensi === "Mendesak") {
      totalMendesak++;
    }
  }

  const elTotal = document.getElementById("statTotal");
  const elMendesak = document.getElementById("statMendesak");
  const elAktif = document.getElementById("statAktif");

  if (elTotal) elTotal.textContent = total;
  if (elMendesak) elMendesak.textContent = totalMendesak;
  if (elAktif) elAktif.textContent = total;
}

// ============================================================
// VALIDASI FORMULIR & MANIPULASI DOM
// ============================================================
function setStatusError(inputId, errorId, pesan) {
  const inputEl = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);

  if (inputEl) {
    if (pesan) {
      inputEl.classList.add("input-invalid");
    } else {
      inputEl.classList.remove("input-invalid");
    }
  }

  if (errorEl) {
    errorEl.textContent = pesan || "";
  }
}

function validasiFormulir() {
  const daftarError = [];

  const nama = (document.getElementById("namaPelapor")?.value || "").trim();
  const nim = (document.getElementById("nimPelapor")?.value || "").trim();
  const email = (document.getElementById("emailPelapor")?.value || "").trim();
  const telepon = (
    document.getElementById("teleponPelapor")?.value || ""
  ).trim();
  const selectKatEl =
    document.getElementById("kategoriMasalah") ||
    document.getElementById("filterKategori");
  const kategori = (selectKatEl?.value || "").trim();
  const judul = (document.getElementById("judulKeluhan")?.value || "").trim();
  const deskripsi = (
    document.getElementById("deskripsiKeluhan")?.value || ""
  ).trim();

  if (nama.length < 3) {
    const msg = "Nama lengkap minimal 3 karakter.";
    setStatusError("namaPelapor", "errNama", msg);
    daftarError.push(msg);
  } else {
    setStatusError("namaPelapor", "errNama", "");
  }

  const regexNim = /^[0-9]{8,12}$/;
  if (!regexNim.test(nim)) {
    const msg = "NIM harus berupa angka 8 hingga 12 digit.";
    setStatusError("nimPelapor", "errNim", msg);
    daftarError.push(msg);
  } else {
    setStatusError("nimPelapor", "errNim", "");
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    const msg = "Format email tidak valid.";
    setStatusError("emailPelapor", "errEmail", msg);
    daftarError.push(msg);
  } else {
    setStatusError("emailPelapor", "errEmail", "");
  }

  const regexTelepon = /^(08|62)[0-9]{8,12}$/;
  if (!regexTelepon.test(telepon)) {
    const msg = "Nomor HP harus diawali 08 atau 62 (10-14 digit angka).";
    setStatusError("teleponPelapor", "errTelepon", msg);
    daftarError.push(msg);
  } else {
    setStatusError("teleponPelapor", "errTelepon", "");
  }

  if (kategori === "" || kategori === "SEMUA") {
    const msg = "Silakan pilih salah satu kategori masalah.";
    setStatusError("kategoriMasalah", "errKategori", msg);
    daftarError.push(msg);
  } else {
    setStatusError("kategoriMasalah", "errKategori", "");
  }

  if (judul.length < 5) {
    const msg = "Subjek pengaduan minimal 5 karakter.";
    setStatusError("judulKeluhan", "errJudul", msg);
    daftarError.push(msg);
  } else {
    setStatusError("judulKeluhan", "errJudul", "");
  }

  if (deskripsi.length < 15) {
    const msg = "Deskripsi keluhan minimal 15 karakter.";
    setStatusError("deskripsiKeluhan", "errDeskripsi", msg);
    daftarError.push(msg);
  } else {
    setStatusError("deskripsiKeluhan", "errDeskripsi", "");
  }

  return {
    valid: daftarError.length === 0,
    errors: daftarError,
    kategoriTerpilih: kategori,
  };
}

// ============================================================
// EVENT HANDLING MURNI (DOM addEventListener)
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  const formPengaduan = document.getElementById("formPengaduan");
  const deskripsiInput = document.getElementById("deskripsiKeluhan");
  const charCounter = document.getElementById("charCounter");
  const btnReset = document.getElementById("btnResetForm");

  if (deskripsiInput && charCounter) {
    deskripsiInput.addEventListener("input", function () {
      const panjang = deskripsiInput.value.length;
      charCounter.textContent = `${panjang} / 300 karakter (minimal 15)`;
      charCounter.style.color = panjang >= 15 ? "#15803d" : "#64748b";
    });
  }

  if (formPengaduan) {
    formPengaduan.addEventListener("submit", function (event) {
      event.preventDefault();
      const $notifBox = $("#formNotifikasi");
      const hasilValidasi = validasiFormulir();

      if (!hasilValidasi.valid) {
        $notifBox
          .removeClass("hidden alert-success")
          .addClass("alert-error")
          .html(
            `<strong>Pengaduan belum dapat dikirim:</strong><br />• ${hasilValidasi.errors.join("<br />• ")}`,
          );
        return;
      }

      const laporanBaru = {
        kodeTiket: buatKodeTiketBaru(),
        nama: document.getElementById("namaPelapor").value.trim(),
        nim: document.getElementById("nimPelapor").value.trim(),
        email: document.getElementById("emailPelapor").value.trim(),
        telepon: document.getElementById("teleponPelapor").value.trim(),
        kategori: hasilValidasi.kategoriTerpilih,
        urgensi: document.getElementById("tingkatUrgensi")?.value || "Normal",
        judul: document.getElementById("judulKeluhan").value.trim(),
        deskripsi: document.getElementById("deskripsiKeluhan").value.trim(),
        tanggal: dapatkanTanggalHariIni(),
      };

      daftarPengaduan.unshift(laporanBaru);
      simpanDataKeStorage();
      renderDaftarTiket();

      $notifBox
        .removeClass("hidden alert-error")
        .addClass("alert-success")
        .html(
          `Pengaduan berhasil dikirim dengan kode tiket <strong>${laporanBaru.kodeTiket}</strong>.`,
        );

      formPengaduan.reset();
      if (charCounter) {
        charCounter.textContent = "0 / 300 karakter (minimal 15)";
        charCounter.style.color = "#64748b";
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", function () {
      const semuaError = document.querySelectorAll(".error-msg");
      const semuaInput = document.querySelectorAll(".input-invalid");
      semuaError.forEach((el) => (el.textContent = ""));
      semuaInput.forEach((el) => el.classList.remove("input-invalid"));
      $("#formNotifikasi").addClass("hidden");
      if (charCounter) {
        charCounter.textContent = "0 / 300 karakter (minimal 15)";
        charCounter.style.color = "#64748b";
      }
    });
  }
});

// ============================================================
// INTERAKSI JQUERY (Selector, Efek, Event & .on())
// ============================================================
$(document).ready(function () {
  muatPanduanHelpdesk();
  renderDaftarTiket();

  $("#btnTogglePanduan").click(function () {
    $("#panduanContainer").slideToggle(300);
  });

  $("#btnMuatUlangAjax").click(function () {
    muatPanduanHelpdesk();
  });

  $("#inputCariTiket").keyup(function () {
    renderDaftarTiket();
  });

  $("#filterKategori").change(function () {
    renderDaftarTiket();
  });

  $("#panduanContainer")
    .on("mouseenter", ".panduan-card", function () {
      $(this).addClass("highlight-card");
    })
    .on("mouseleave", ".panduan-card", function () {
      $(this).removeClass("highlight-card");
    });

  $("#tabelTiketBody").on("click", ".btn-hapus", function () {
    const kodeHapus = $(this).data("kode");
    const $baris = $(this).closest("tr");

    if (
      confirm(`Apakah Anda yakin ingin menghapus tiket pengaduan ${kodeHapus}?`)
    ) {
      $baris.fadeOut(250, function () {
        $(this).remove();
        daftarPengaduan = daftarPengaduan.filter(
          (item) => item.kodeTiket !== kodeHapus,
        );
        simpanDataKeStorage();
        renderDaftarTiket();
      });
    }
  });
});
