const key = "login";

const regis = JSON.parse(localStorage.getItem(key));

function nambahUser() {
  const username = document.getElementById("regid").value;
  const pass = document.getElementById("passid").value;
  const cpass = document.getElementById("cpassid").value;

  if (username === "" || pass === "" || cpass === "") {
    window.location.href = "index.html";
    alert("Mohon isi data");
  } else if (cpass != pass) {
    alert("Password dan Konfirmasi Password tidak sama");
  } else {
    regis.push({
      username,
      pass,
    });
    localStorage.setItem(key, JSON.stringify(regis));
    // alert("Registrasi akun berhasil");
    window.location.href = "../assesment/index.html";
  }
}
