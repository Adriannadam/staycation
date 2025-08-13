// File: src/components/ImageGallery.jsx

const ImageGallery = ({ images }) => {
  // Pastikan kita memiliki setidaknya 3 gambar untuk ditampilkan
  if (!images || images.length < 3) {
    return null; // Atau tampilkan placeholder jika tidak ada cukup gambar
  }

  // Ambil 3 gambar pertama
  const displayImages = images.slice(0, 3);

  // Berdasarkan Figma: tinggi total 500px.
  // Gap antara gambar kecil secara vertikal. Mari kita asumsikan 10px.
  // Maka tinggi setiap gambar kecil adalah (500 - 10) / 2 = 245px.
  // Ini cocok dengan ukuran 487x245 Anda.

  return (
    // 1. Gunakan Flexbox untuk kontainer utama
    //    dengan gap horizontal 10px (sesuai gap vertikal)
    <div className="flex gap-x-[10px] h-[500px] justify-center">
      {/* 2. Kolom Kiri: Gambar Besar */}
      <div className="w-[1043px] h-500">
        <img
          src={displayImages[0].url}
          alt="Main view"
          className="w-full h-full object-cover rounded-xl"
        />
      </div>

      {/* 3. Kolom Kanan: Dua Gambar Kecil */}
      <div className="w-[521px] flex flex-col gap-y-[10px]">
        {/* Gambar Kecil Atas */}
        <div className="h-[245px]">
          <img
            src={displayImages[1].url}
            alt="View 2"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

        {/* Gambar Kecil Bawah */}
        <div className="h-[245px]">
          <img
            src={displayImages[2].url}
            alt="View 3"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
