const pilihJrusan = "jurusan";

if (!localStorage.getItem(pilihJrusan)) {
  localStorage.setItem(pilihJrusan, JSON.stringify([]));
}
const jursan = JSON.parse(localStorage.getItem(pilihJrusan));
if (jursan.length === 0) {
  jursan.push({
    id: 1,
    kode: "50101",
    nama_jurusan: "Teknik Komputer",
  });
  jursan.push({
    id: 2,
    kode: "50102",
    nama_jurusan: "Ekonomi Bisnis",
  });
  jursan.push({
    id: 3,
    kode: "50103",
    nama_jurusan: "Pendidikan",
  });
}

localStorage.setItem(pilihJrusan, JSON.stringify(jursan));

function tampilkanJurusan() {
  const optJurusan = document.getElementById("jurusan");
  if (!optJurusan) return;
  optJurusan.innerHTML = '<option value="" hidden>Pilih Data Jurusan</option>';
  jursan.forEach((element) => {
    const option = document.createElement("option");
    option.value = element.nama_jurusan;
    option.textContent = `${element.kode} - ${element.nama_jurusan}`;
    optJurusan.appendChild(option);
  });
}

function tampiloutput() {
  const dataJurusan = document.getElementById("dtaJrsan");
  if (!dataJurusan) return;
  dataJurusan.innerHTML = "";
  jursan.forEach((dta) => {
    dataJurusan.innerHTML += `
  <tr>
  <td>${dta.id}</td>
  <td>${dta.kode}</td>
  <td>${dta.nama_jurusan}</td>
  <td><button class="btn btn-success btn-sm text-dark" style="font-size: 10px; padding: 2px 5px; font-weight: bold;">active</button></td>
  </tr>
  `;
  });
  const ttal = document.getElementById("ttol");
  if (ttal) ttal.textContent = jursan.length;
}
const sumJurs = document.getElementById("jmlhJurusan");
if (sumJurs)
  sumJurs.innerText += `
  ${jursan.length}
  `;

const sumJurs2 = document.getElementById("jmlhJurusan");
if (sumJurs2)
  sumJurs2.innerHTML = `
  ${jursan.length}
  `;

document.addEventListener("DOMContentLoaded", () => {
  tampilkanJurusan();
  tampiloutput();
});
