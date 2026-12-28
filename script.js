
const form = document.getElementById("orderForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Data pelanggan
    const nama = document.getElementById("nama").value;
    const telepon = document.getElementById("telepon").value;
    const alamat = document.getElementById("alamat").value;
    const tanggal = document.getElementById("tanggal").value;

    // Pilihan layanan
    const express = document.getElementById("express").checked;
    const setrika = document.getElementById("setrika").checked;

    const beratExpress = Number(
        document.getElementById("beratExpress").value
    );

    const beratSetrika = Number(
        document.getElementById("beratSetrika").value
    );

    const jarak = Number(
        document.getElementById("jarak").value || 0
    );

    // Validasi
    if (!express && !setrika) {
        alert("Pilih minimal satu layanan!");
        return;
    }

    if (express && beratExpress <= 0) {
        alert("Masukkan berat Laundry Express!");
        return;
    }

    if (setrika && beratSetrika <= 0) {
        alert("Masukkan berat Setrika!");
        return;
    }

    if (jarak < 0) {
        alert("Jarak tidak boleh negatif!");
        return;
    }

    // Harga layanan
    const hargaExpress = 25000;
    const hargaSetrika = 30000;
    const hargaAntarJemput = 15000;

    // Perhitungan
    const biayaExpress = express
        ? beratExpress * hargaExpress : 0;

    const biayaSetrika = setrika
        ? beratSetrika * hargaSetrika : 0;

    const totalBerat =
        (express ? beratExpress : 0) +
        (setrika ? beratSetrika : 0);

    const totalLaundry = biayaExpress + biayaSetrika;

    const biayaPenjemputan = jarak * hargaAntarJemput;

    const totalPembayaran =
        totalLaundry + biayaPenjemputan;

    // Format rupiah
    function rupiah(angka) {
        return "Rp" + angka.toLocaleString("id-ID");
    }

    // Nomor nota
    const nomorNota = "DW-" + Date.now();

    const tanggalNota = new Date(
        tanggal + "T00:00:00"
    ).toLocaleDateString("id-ID");

    // Rincian layanan
    let rincianLayanan = "";

    if (express) {
        rincianLayanan += `
            <tr>
                <td>Laundry Express</td>
                <td>${beratExpress} kg</td>
                <td>${rupiah(hargaExpress)}</td>
                <td>${rupiah(biayaExpress)}</td>
            </tr>
        `;
    }

    if (setrika) {
        rincianLayanan += `
            <tr>
                <td>Setrika</td>
                <td>${beratSetrika} kg</td>
                <td>${rupiah(hargaSetrika)}</td>
                <td>${rupiah(biayaSetrika)}</td>
            </tr>
        `;
    }

    // Menampilkan nota
    const hasil = document.getElementById("hasilPesanan");

    hasil.innerHTML = `
        <div class="nota">
            <h2>DaliWash.</h2>
            <p>Bersih, Wangi, Praktis Tanpa Ribet.</p>

            <hr>

            <h3>NOTA PEMBAYARAN</h3>

            <p>Nomor Nota: ${nomorNota}</p>
            <p>Nama: ${nama}</p>
            <p>No. HP: ${telepon}</p>
            <p>Alamat: ${alamat}</p>
            <p>Tanggal Penjemputan: ${tanggalNota}</p>

            <hr>

            <h3>Rincian Layanan</h3>

            <table border="1" cellpadding="8"
                cellspacing="0" width="100%">
                <tr>
                    <th>Layanan</th>
                    <th>Berat</th>
                    <th>Harga/kg</th>
                    <th>Subtotal</th>
                </tr>
                ${rincianLayanan}
            </table>

            <h3>Rincian Pembayaran</h3>

            <p>Total Berat Laundry:
                <strong>${totalBerat} kg</strong>
            </p>

            <p>Total Biaya Laundry:
                <strong>${rupiah(totalLaundry)}</strong>
            </p>

            <p>Jarak Antar Jemput:
                <strong>${jarak} km</strong>
            </p>

            <p>Biaya Penjemputan:
                <strong>${rupiah(biayaPenjemputan)}</strong>
            </p>

            <hr>

            <h2>
                TOTAL PEMBAYARAN:
                ${rupiah(totalPembayaran)}
            </h2>

            <p>Terima kasih telah menggunakan
                layanan DaliWash!
            </p>

            <button type="button" class="btn"
                id="cetakNota">
                Cetak Nota / Simpan PDF
            </button>
        </div>
    `;

    document.getElementById("cetakNota")
        .addEventListener("click", function() {
            window.print();
        });

    hasil.scrollIntoView({ behavior: "smooth" });
});
