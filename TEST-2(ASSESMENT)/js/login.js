function logout() {
  alert("Anda keluar dari sistem");
  window.location.href = "index.html";
}

const key = "login";
if (!localStorage.getItem(key)) {
  localStorage.setItem(key, JSON.stringify([]));
}
const data = JSON.parse(localStorage.getItem(key));

if (data.length === 0) {
  const defualt = {
    username: "admin",
    pass: "bismillah",
  };
  data.push(defualt);
  localStorage.setItem(key, JSON.stringify(data));
}

function login() {
  const user = document.getElementById("user").value;
  const pw = document.getElementById("pw").value;

  if (user === "" || pw === "") {
    alert("Mohon isi data");
  }
  const ambil = data.find((tngkap) => tngkap.pass === pw);
  const ambill = data.find((dta) => dta.username === user);
  if (!ambil || !ambill) {
    alert("Maaf user tidak ada");
    return;
  }
  window.location.href = "star.html";
  alert("Sukses!, anda berhasil login");
}
