const keyData = "projek_jurusan";

if (!localStorage.getItem(keyData)) {
  // maka kita isi dengan array kosong
  localStorage.setItem(keyData, JSON.stringify([]));
}
const parseData = JSON.parse(localStorage.getItem(keyData));

// buat fungsi untuk nambahin data
function dataMahasiswa() {
  // tangkap value dari input user
  const nama_mahasiswa = document.getElementById("mahasiswa").value;
  const nama_jurusan = document.getElementById("jurusan").value;
  const tugas = document.getElementById("tugas").value;
  const uas = document.getElementById("uas").value;
  const uts = document.getElementById("uts").value;

  // siapin data baru
  const dataBaru = {
    nama_mahasiswa,
    nama_jurusan,
    tugas,
    uts,
    uas,
  };
  //   masukin ke obejk js
  parseData.push(dataBaru);
  //   simpan ke local storage
  localStorage.setItem(keyData, JSON.stringify(parseData));

  alert("Sukses,Data berhasil ditambahkan");
  window.location.href = "mahasiswa.html";
}
const gmbar = '<img src="../tmpl/assets/images/faces/face8.jpg">';
const gmbar2 = '<img src="../tmpl/assets/images/faces-clipart/pic-4.png">';

function tampilkan() {
  const tbody = document.getElementById("tambah");
  const tbody2 = document.getElementById("tmbah2");
  const jmlah = document.getElementById("jmlhSiswa")
  
  if (tbody) {
    tbody.innerHTML = "";
    parseData.forEach((element) => {
      tbody.innerHTML += `
    <tr>
        <td>${gmbar}</td>
        <td>${element.nama_mahasiswa}</td>
        <td>${element.nama_jurusan}</td>
        <td>${element.tugas}</td>
        <td>${element.uts}</td>
        <td>${element.uas}</td>
        <td>
        <button onclick="konfirmasiHapus(${element.id})" class="btn btn-danger btn-rounded btn-icon" >
        <i class="mdi mdi-delete-forever " style="font-size:2em"></i>
        </button>
        </td>
        </tr>`;
    });
  }

  if (tbody2) {
    tbody2.innerHTML = "";
    parseData.forEach((element,index) => {
      tbody2.innerHTML += `
    <tr>
        <td>${index + 1}</td>
        <td>${gmbar2}</td>
        <td>${element.nama_mahasiswa}</td>
        <td>${element.nama_jurusan}</td>
        <td>${element.tugas}</td>
        <td>${element.uts}</td>
        <td>${element.uas}</td>
        </tr>
    `;
    });
  }
    if (jmlah) {
      jmlah.innerHTML += `
      ${parseData.length}
      `;

  }
}
tampilkan();
