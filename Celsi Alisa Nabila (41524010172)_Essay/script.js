// Elemen DOM
const bungaList = document.querySelectorAll('.bunga');
const keranjang = document.getElementById('keranjang');
const btnTeks = document.getElementById('btnTeks');
const btnBg = document.getElementById('btnBg');

function konversiWarna(input) {
  const warnaMap = {
    merah: "red",
    biru: "blue",
    kuning: "yellow",
    hijau: "green",
    hitam: "black",
    putih: "white",
    ungu: "purple",
    jingga: "orange",
    abu: "gray",
    abuabu: "gray",
    coklat: "brown",
    pink: "pink"
  };
  const lower = input.trim().toLowerCase();
  return warnaMap[lower] || input; 
}

// Tambah bunga ke keranjang
bungaList.forEach(bunga => {
  bunga.addEventListener('click', () => {
    const clone = bunga.cloneNode(true);
    keranjang.appendChild(clone);

    // Hapus bunga jika diklik di keranjang
    clone.addEventListener('click', () => {
      keranjang.removeChild(clone);
    });
  });
});

// Ubah warna teks seluruh halaman
btnTeks.addEventListener('click', () => {
  const warnaInput = prompt("Masukkan warna teks (contoh: merah, blue, #ff0000):");
  if (warnaInput) {
    const warna = konversiWarna(warnaInput);
    document.querySelectorAll("h2, h3, p, button").forEach(el => {
      el.style.color = warna;
    });
  }
});

// Ubah warna latar belakang
btnBg.addEventListener('click', () => {
  const warnaInput = prompt("Masukkan warna latar belakang (contoh: kuning, green, #ffff00):");
  if (warnaInput) {
    const warna = konversiWarna(warnaInput);
    document.body.style.backgroundColor = warna;
  }
});
