// Array untuk menyimpan semua data mahasiswa
let dataMahasiswa = [];
let no = 1;

const form = document.getElementById("dataForm");
const tableBody = document.getElementById("dataTable").getElementsByTagName("tbody")[0];
const jumlahData = document.getElementById("jumlahData");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Ambil data dari form
  const nama = document.getElementById("nama").value;
  const nim = document.getElementById("nim").value;
  const semester = document.getElementById("semester").value;
  const prodi = document.getElementById("prodi").value;
  const email = document.getElementById("email").value;

  // Buat objek data mahasiswa
  const data = {
    nama,
    nim,
    semester,
    prodi,
    email
  };

  // Simpan ke array
  dataMahasiswa.push(data);

  // Tampilkan ke console
  console.log("Data baru ditambahkan:", data);
  console.log(" data saat ini:", dataMahasiswa);

  // Tambahkan ke tabel
  const newRow = tableBody.insertRow();
  newRow.innerHTML = `
    <td>${no++}</td>
    <td>${nama}</td>
    <td>${nim}</td>
    <td>${semester}</td>
    <td>${prodi}</td>
    <td>${email}</td>
  `;

  // Update jumlah data
  jumlahData.textContent = `Jumlah Data: ${dataMahasiswa.length}`;

  // Kosongkan form
  form.reset();
});
