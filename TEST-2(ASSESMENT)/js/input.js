const keyData = "data_mahasiswa";

if (!localStorage.getItem(keyData)) {
  const adit = [
    {
      nama_mahasiswa: "Aditya Ferdiansyah",
      nama_jurusan: "Teknik Komputer",
      tugas: 90,
      uts: 78,
      uas: 88,
      rtaa: ((90 + 78 + 88) / 3).toFixed(2),
    },
  ];
  localStorage.setItem(keyData, JSON.stringify(adit));
}
const parseData = JSON.parse(localStorage.getItem(keyData));

function dataMahasiswa() {
  const nama_mahasiswa = document.getElementById("mahasiswa").value;
  const nama_jurusan = document.getElementById("jurusan").value;
  const tugas = parseInt(document.getElementById("tugas").value) || 0;
  const uas = parseInt(document.getElementById("uas").value) || 0;
  const uts = parseInt(document.getElementById("uts").value) || 0;

  const smuaNlai = tugas + uas + uts
  const nilai =  smuaNlai / 3
  const rtaa = nilai.toFixed(2)

  

  const dataBaru = {
    id : parseData.length + 1,
    nama_mahasiswa,
    nama_jurusan,
    tugas,
    uts,
    uas,
    rtaa,
  };

  parseData.push(dataBaru);
  localStorage.setItem(keyData, JSON.stringify(parseData));

  alert("Sukses,Data berhasil ditambahkan");
  window.location.href = "mahasiswa.html";
}

const gmbar = '<img src="../tmpl/assets/images/faces/face8.jpg">';
const gmbar2 = '<img src="../tmpl/assets/images/faces-clipart/pic-4.png">';

function tampilkan() {
  const tbody = document.getElementById("tambah");
  const tbody2 = document.getElementById("tmbah2");
  const jmlah = document.getElementById("jmlhSiswa");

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
        <button onclick="konfirmasiHapus(${element.id})" class="btn btn-danger btn-rounded btn-icon">
        <i class="mdi mdi-delete-forever" style="font-size:2em"></i>
        </button>
        </td>
        </tr>`;
    });
  }

  if (tbody2) {
    tbody2.innerHTML = "";
    parseData.forEach((element, index) => {
      tbody2.innerHTML += `
    <tr>
        <td>${index + 1}</td>
        <td>${gmbar2}</td>
        <td>${element.nama_mahasiswa}</td>
        <td>${element.nama_jurusan}</td>
        <td>${element.tugas}</td>
        <td>${element.uts}</td>
        <td>${element.uas}</td>
        <td>${element.rtaa}</td>
      <td>${
        element.rtaa >= 80
          ? '<button type="button" class="btn btn-success text-dark" style="font-size: 10px; padding: 2px 5px; font-weight: bold; text-color : black;">Lulus</button>'
          : '<button type="button" class="btn btn-danger" style="font-size: 10px; padding: 4px 5px; font-weight: bold;">Tidak Lulus</button>'
      } </td>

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

function konfirmasiHapus(id) {
  const yusure = confirm("Yakin mau dihapus?");

  if (yusure) {
    deletMahasiswa(id);
  }
}

function deletMahasiswa(id) {
  const pindId = parseData.findIndex((prsData) => prsData.id === id);

  parseData.splice(pindId, 1);

  localStorage.setItem(keyData, JSON.stringify(parseData));
  tampilkan();
}


tampilkan();
