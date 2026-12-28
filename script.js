
const form = document.getElementById("orderForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const telepon = document.getElementById("telepon").value;
    const alamat = document.getElementById("alamat").value;
    const layanan = document.getElementById("layananPilihan").value;
    const tanggal = document.getElementById("tanggal").value;

    const hasil = document.getElementById("hasilPesanan");

    hasil.innerHTML = `
        <h3>Pesanan Berhasil Dibuat!</h3>
        <p>Terima kasih, ${nama}.</p>
        <p>Nomor HP: ${telepon}</p>
        <p>Alamat: ${alamat}</p>
        <p>Layanan: ${layanan}</p>
        <p>Jadwal Penjemputan: ${tanggal}</p>
        <p>Silakan tunggu konfirmasi dari pihak DaliWash.</p>
    `;

    form.reset();
});
