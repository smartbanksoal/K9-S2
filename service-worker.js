// Nama cache versi
const CACHE_NAME = 'K9-S2-v1';

const urlsToCache = [
 './index.html',
 './rekap.html',
 './install.html',
  './icon-512.png',
  './baner-sbs.png',
  
  // Daftar file soal dan gambar:
  '/soal/PAI-K9-S2.html',
  '/soal/PNC-K9-S2.html',
  '/soal/ENG-K9-S2.html',
  '/soal/IPA-K9-S2.html',
  '/soal/MTK-K9-S2.html',
  '/soal/IPS-K9-S2.html',
  '/soal/IND-K9-S2.html',
  '/soal/INF-K9-S2.html',
  '/soal/gambar/soal3_khalifah.jpg',
  '/soal/gambar/soal7_ikhtiar.jpg',
  '/soal/gambar/soal10_tawakal.jpg',
  '/soal/gambar/soal12_seni.jpg',
  '/soal/gambar/soal17_ittiba.jpg',
  '/soal/gambar/tungku-fakfak.jpg',
  '/soal/gambar/kampung-baduy.jpg',
  '/soal/gambar/grafik-demografi.jpg',
  '/soal/gambar/peta-indonesia.jpg',
  '/soal/gambar/sampah-laut.jpg',
  '/soal/gambar/robotic_arm.jpg',
  '/soal/gambar/bottle_caps.jpg',
  '/soal/gambar/lantern.jpg',
  '/soal/gambar/sneakers.jpg',
  '/soal/gambar/backpack.jpg',
  '/soal/gambar/img_reaksi_air.jpg',
  '/soal/gambar/img_pita_magnesium.jpg',
  '/soal/gambar/img_sel_kromosom.jpg',
  '/soal/gambar/img_kultur_jaringan.jpg',
  '/soal/gambar/img_pemanasan_global.jpg',
  '/soal/gambar/soal_translasi_1.jpg',
  '/soal/gambar/soal_refleksi_garis.jpg',
  '/soal/gambar/soal_rotasi_arah.jpg',
  '/soal/gambar/soal_kongruen.jpg',
  '/soal/gambar/soal_dilatasi_titik.jpg',
  '/soal/gambar/astana_indonesia.jpg',
  '/soal/gambar/jembatan_ampera.jpg',
  '/soal/gambar/pesawat_n250.jpg',
  '/soal/gambar/beruang_kutub.jpg',
  '/soal/gambar/peta_afrika.jpg',
  '/soal/gambar/soal-lamun.jpg',
  '/soal/gambar/soal-tsunami.jpg',
  '/soal/gambar/soal-karang.jpg',
  '/soal/gambar/soal-payung.jpg',
  '/soal/gambar/soal-dugong.jpg',
  '/soal/gambar/hoax.jpg',
  '/soal/gambar/router.jpg',
  '/soal/gambar/virus.jpg',
  '/soal/gambar/wifi.jpg',
  '/soal/gambar/firewall.jpg'
];

// Menyimpan file ke cache saat aplikasi pertama kali dibuka (atau saat ganti versi)
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
  // Memaksa service worker baru untuk langsung mengontrol aplikasi
  self.skipWaiting();
});

// FITUR PENTING: Menghapus cache lama (seperti v1) agar memori tidak penuh
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          // Jika nama cache tidak sama dengan 'sts-kelas-5-v2', maka hapus!
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Menghapus cache lama', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Memastikan service worker langsung aktif tanpa harus reload dua kali
  self.clients.claim();
});

// Mengambil file dari cache saat aplikasi berjalan offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Gunakan file dari cache
        }
        return fetch(event.request); // Ambil dari internet jika tidak ada di cache
      })
  );
});