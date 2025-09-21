document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;
      const message = document.getElementById("loginMessage");

      if (!email || !password) {
        message.textContent = "Email dan password harus diisi!";
        message.style.color = "red";
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        message.textContent = "Format email tidak valid!";
        message.style.color = "red";
      } else {
        message.textContent = "Login berhasil!";
        message.style.color = "lightgreen";
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("signupEmail").value;
      const password = document.getElementById("signupPassword").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const phoneNumber = document.getElementById("phoneNumber").value;
      const message = document.getElementById("signupMessage");

      if (!fullName || !email || !password || !confirmPassword || !phoneNumber) {
        message.textContent = "Semua field harus diisi!";
        message.style.color = "red";
      } else if (!/^[a-zA-Z\s]{3,32}$/.test(fullName)) {
        message.textContent = "Nama lengkap harus 3-32 karakter dan tanpa angka!";
        message.style.color = "red";
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        message.textContent = "Format email tidak valid!";
        message.style.color = "red";
      } else if (password.length < 8) {
        message.textContent = "Password minimal 8 karakter!";
        message.style.color = "red";
      } else if (password !== confirmPassword) {
        message.textContent = "Konfirmasi password tidak sesuai!";
        message.style.color = "red";
      } else if (!/^08\d{8,14}$/.test(phoneNumber)) {
        message.textContent = "Nomor HP harus diawali 08 dan panjang 10-16 digit!";
        message.style.color = "red";
      } else {
        message.textContent = "Sign Up berhasil!";
        message.style.color = "lightgreen";
      }
    });
  }
});
