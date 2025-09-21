/* ===========================
   SIGN UP HANDLER
=========================== */
function initSignup(){
  const form = document.getElementById("signupForm");
  if(!form) return;

  form.addEventListener("submit", e=>{
    e.preventDefault();
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const msg = document.getElementById("signupMsg");

    // Validasi Nama
    if(/\d/.test(fullname)){
      msg.innerHTML = "❌ Nama lengkap tidak boleh mengandung angka.";
      msg.style.color = "red"; return;
    }

    // Validasi Email harus gmail
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if(!emailPattern.test(email)){
      msg.innerHTML = "❌ Email harus @gmail.com.";
      msg.style.color = "red"; return;
    }

    // Validasi No HP
    if(!/^\d{12}$/.test(phone)){
      msg.innerHTML = "❌ Nomor HP harus 12 digit angka.";
      msg.style.color = "red"; return;
    }

    // Validasi Password
    if(password.length !== 8){
      msg.innerHTML = "❌ Password harus tepat 8 karakter.";
      msg.style.color = "red"; return;
    }
    if(password !== confirmPassword){
      msg.innerHTML = "❌ Konfirmasi password tidak sesuai.";
      msg.style.color = "red"; return;
    }

    // Ambil data user lama
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    // Cek kalau email sudah terdaftar
    if(users.find(u => u.email === email)){
      msg.innerHTML = "⚠️ Email sudah terdaftar, silakan login.";
      msg.style.color = "orange"; return;
    }

    // Simpan user baru
    users.push({fullname, email, phone, password});
    localStorage.setItem("users", JSON.stringify(users));

    msg.innerHTML = "✅ Pendaftaran berhasil! Mengalihkan ke Home...";
    msg.style.color = "lightgreen";

    setTimeout(()=> window.location.href = "index.html", 1500);
  });
}

/* ===========================
   LOGIN HANDLER
=========================== */
function initLogin(){
  const form = document.getElementById("loginForm");
  if(!form) return;

  form.addEventListener("submit", e=>{
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("loginMsg");

    // Validasi Email harus gmail
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if(!emailPattern.test(email)){
      msg.innerHTML = "❌ Email harus @gmail.com.";
      msg.style.color = "red"; return;
    }

    // Validasi Password harus 8 karakter
    if(password.length !== 8){
      msg.innerHTML = "❌ Password harus tepat 8 karakter.";
      msg.style.color = "red"; return;
    }

    // Ambil data user
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let user = users.find(u => u.email === email && u.password === password);

    if(user){
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      msg.innerHTML = "✅ Login berhasil! Mengalihkan ke Menu Utama...";
      msg.style.color = "lightgreen";
      setTimeout(()=> window.location.href = "menu.html", 1500);
    } else {
      msg.innerHTML = "❌ Email atau password salah!";
      msg.style.color = "red";
    }
  });
}

/* ===========================
   INIT
=========================== */
document.addEventListener("DOMContentLoaded", ()=>{
  initSignup();
  initLogin();
});

