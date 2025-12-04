// Fungsi ini dipanggil saat tombol "Putar Suara" diklik
function putarSuara(idKartu) {
    
    // 1. Ambil elemen kartu yang diklik berdasarkan ID
    const kartuDipilih = document.getElementById(idKartu);
    const tombol = kartuDipilih.querySelector('.btn-play');
    
    // 2. Cek apakah kartu ini sedang aktif (sedang main)
    const sedangAktif = kartuDipilih.classList.contains('aktif');

    // 3. RESET: Matikan semua kartu lain dulu (biar tidak main barengan)
    const semuaKartu = document.querySelectorAll('.kartu');
    semuaKartu.forEach(kartu => {
        kartu.classList.remove('aktif');
        const btn = kartu.querySelector('.btn-play');
        btn.innerText = "Putar Suara";
        btn.style.backgroundColor = ""; // Reset warna tombol
    });

    // 4. LOGIKA TOGGLE
    if (!sedangAktif) {
        // Jika tadi mati, sekarang NYALAKAN
        kartuDipilih.classList.add('aktif');
        tombol.innerText = "Jeda (Pause)";
        tombol.style.backgroundColor = "#00695C"; // Ubah jadi Hijau Zamrud
        
        // Di sini nanti tempat kode audio.play() jika ada file mp3 asli
        console.log("Memainkan suara dari: " + idKartu);
    } else {
        // Jika tadi nyala, dan diklik lagi, berarti MATIKAN (sudah tercover di langkah reset no 3)
        console.log("Menghentikan suara: " + idKartu);
    }
}