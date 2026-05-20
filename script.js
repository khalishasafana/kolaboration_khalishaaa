// Hamburger menu
const btn = document.getElementById('hamburgerBtn');
const menu = document.getElementById('navMenu');

btn.addEventListener('click', () => {
  btn.classList.toggle('open');  // Menambahkan animasi X pada tombol garis tiga
  menu.classList.toggle('open'); // Membuka/menutup laci menu
});

// Menutup menu jika mengklik di luar area menu
document.addEventListener('click', e => {
  if (!btn.contains(e.target) && !menu.contains(e.target)) {
    btn.classList.remove('open');
    menu.classList.remove('open');
  }
});

// Menutup menu secara otomatis saat salah satu link menu diklik
menu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    btn.classList.remove('open');
    menu.classList.remove('open');
  });
});