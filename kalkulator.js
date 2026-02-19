function formatTanggal(dateObj) {
  const options = { day: "2-digit", month: "long", year: "numeric" };
  return dateObj.toLocaleDateString("id-ID", options);
}

function tambahBulan(date, bulan) {
  let d = new Date(date);
  d.setMonth(d.getMonth() + bulan);
  return d;
}

function tambahHari(date, hari) {
  let d = new Date(date);
  d.setDate(d.getDate() + hari);
  return d;
}

function hitungRemisi() {
  const jenisRemisi = document.getElementById("jenisRemisi").value;
  const tglMulai = document.getElementById("tglMulai").value;
  const tahun = parseInt(document.getElementById("tahunHukuman").value);
  const bulan = parseInt(document.getElementById("bulanHukuman").value);
  const jenisPerkara = document.getElementById("jenisPerkara").value;
  const tglInkracht = document.getElementById("tglInkracht").value;
  const kelakuanBaik = document.getElementById("kelakuanBaik").value;

  if (!tglMulai || !tglInkracht) {
    alert("Tanggal mulai menjalani pidana dan tanggal inkracht wajib diisi!");
    return;
  }

  if (tahun === 0 && bulan === 0) {
    alert("Lama hukuman tidak boleh 0!");
    return;
  }

  const mulai = new Date(tglMulai);

  // Total masa pidana dalam bulan
  const totalBulanPidana = (tahun * 12) + bulan;

  // Remisi Umum (estimasi sederhana)
  let remisiUmum = 0;
  if (totalBulanPidana >= 6 && totalBulanPidana < 12) remisiUmum = 1;
  else if (totalBulanPidana >= 12 && totalBulanPidana < 24) remisiUmum = 2;
  else if (totalBulanPidana >= 24 && totalBulanPidana < 36) remisiUmum = 3;
  else if (totalBulanPidana >= 36 && totalBulanPidana < 48) remisiUmum = 4;
  else if (totalBulanPidana >= 48 && totalBulanPidana < 60) remisiUmum = 5;
  else if (totalBulanPidana >= 60) remisiUmum = 6;

  // Remisi Khusus (estimasi sederhana)
  let remisiKhusus = 0;
  if (totalBulanPidana >= 6 && totalBulanPidana < 12) remisiKhusus = 0.5; // 15 hari
  else if (totalBulanPidana >= 12 && totalBulanPidana < 24) remisiKhusus = 1;
  else if (totalBulanPidana >= 24 && totalBulanPidana < 36) remisiKhusus = 1.5; // 45 hari
  else if (totalBulanPidana >= 36) remisiKhusus = 2;

  // Jika tidak berkelakuan baik, remisi = 0
  if (kelakuanBaik === "tidak") {
    remisiUmum = 0;
    remisiKhusus = 0;
  }

  // Total remisi
  let totalRemisiBulan = 0;
  if (jenisRemisi === "umum") totalRemisiBulan = remisiUmum;
  if (jenisRemisi === "khusus") totalRemisiBulan = remisiKhusus;
  if (jenisRemisi === "keduanya") totalRemisiBulan = remisiUmum + remisiKhusus;

  // Hitung tanggal bebas murni
  let tanggalBebas = tambahBulan(mulai, totalBulanPidana);

  // kalau ada 0.5 bulan (15 hari)
  if (totalRemisiBulan % 1 !== 0) {
    tanggalBebas = tambahHari(tanggalBebas, -15);
  }

  tanggalBebas = tambahBulan(tanggalBebas, -Math.floor(totalRemisiBulan));

  // PB = 2/3 masa pidana
  const pbBulan = Math.floor((2 / 3) * totalBulanPidana);
  const tanggalPB = tambahBulan(mulai, pbBulan);

  // CB = 1/2 masa pidana
  const cbBulan = Math.floor((1 / 2) * totalBulanPidana);
  const tanggalCB = tambahBulan(mulai, cbBulan);

  // tampilkan hasil
  document.getElementById("hasilBox").style.display = "block";
  document.getElementById("totalRemisi").innerHTML = totalRemisiBulan + " bulan";
  document.getElementById("bebasMurni").innerHTML = formatTanggal(tanggalBebas);
  document.getElementById("tanggalPB").innerHTML = formatTanggal(tanggalPB);
  document.getElementById("tanggalCB").innerHTML = formatTanggal(tanggalCB);

  // warning perkara berat
  const warningBox = document.getElementById("warningBox");

  if (jenisPerkara !== "umum") {
    warningBox.style.display = "block";
    warningBox.innerHTML =
      "⚠️ Catatan: Untuk perkara <b>" +
      jenisPerkara.toUpperCase() +
      "</b>, pemberian remisi/PB/CB dapat dibatasi oleh aturan khusus (misalnya PP 99/2012) dan memerlukan syarat tambahan.";
  } else {
    warningBox.style.display = "none";
  }
}
