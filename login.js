// ======================================
// 1. KONFIGURASI SUPABASE
// ======================================

const SUPABASE_URL =
"https://wloppmajabpqqxzatzbu.supabase.co";

const SUPABASE_KEY ="
sb_publishable_YzqyXee1k7Cd0FaPFjI0rA_aeHRF6_h";

// ======================================
// 2. HUBUNGKAN KE SUPABASE
// ======================================

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ======================================
// 3. ELEMEN HTML
// ======================================

const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const message = document.getElementById("message");
const loginBtn = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");

// ======================================
// 4. TAMPILKAN / SEMBUNYIKAN PASSWORD
// ======================================

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "SEMBUNYIKAN";

    } else {

        password.type = "password";
        togglePassword.textContent = "LIHAT";

    }

});

// ======================================
// 5. PROSES LOGIN
// ======================================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = username.value.trim();
    const pass = password.value;

    if (!email || !pass) {

        message.textContent = "Username dan password wajib diisi.";
        return;

    }

    loginBtn.disabled = true;
    loginBtn.textContent = "MEMPROSES...";
    message.textContent = "Menghubungkan ke Supabase...";

    try {

        // LOGIN SUPABASE AUTH

        const { data, error } =
        await supabaseClient.auth.signInWithPassword({

            email: email,
            password: pass

        });

        if (error) {
            throw error;
        }

        // PERIKSA SESSION

        if (!data.session) {

            throw new Error("Session login tidak ditemukan.");

        }

        message.textContent = "Login berhasil!";

        // PINDAH KE HOME

        window.location.href = "home.html";

    } catch (error) {

        console.error("Login error:", error);

        message.textContent = "Login gagal: " + error.message;

        loginBtn.disabled = false;
        loginBtn.textContent = "MASUK";

    }

});