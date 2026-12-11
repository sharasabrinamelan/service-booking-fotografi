
// ============================================
// 1. DATA PEMESANAN DAN HARGA PAKET
// ============================================

let dataPesanan = JSON.parse(
    localStorage.getItem("dataPesanan")
) || [];

const hargaPaket = {
    Basic: 250000,
    Standard: 500000,
    Premium: 850000
};

// ============================================
// 2. FUNGSI FORMAT HARGA DAN JAM
// ============================================

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function formatJam(jam) {
    if (!jam) return "-";
    return jam.replace(":", ".") + " WIB";
}

// ============================================
// 3. FUNGSI MENYIMPAN DATA
// ============================================

function simpanData() {
    localStorage.setItem(
        "dataPesanan",
        JSON.stringify(dataPesanan)
    );
}

// ============================================
// 4. FORM BOOKING
// ============================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let nama = document.getElementById("nama").value.trim();
        let telepon = document.getElementById("telepon").value.trim();
        let layanan = document.getElementById("layanan").value;
        let paket = document.getElementById("paket").value;
        let tanggal = document.getElementById("tanggal").value;
        let jam = document.getElementById("jam").value;

        let pesan = document.getElementById("pesan");

        if (!nama || !telepon || !layanan ||
            !paket || !tanggal || !jam) {

            pesan.textContent = "Semua data wajib diisi!";
            return;
        }

        if (!/^[0-9]{10,15}$/.test(telepon)) {

            pesan.textContent =
                "Nomor telepon harus 10-15 digit angka!";

            return;
        }

        let hariIni = new Date();
        hariIni.setHours(0, 0, 0, 0);

        let tanggalBooking = new Date(tanggal + "T00:00:00");

        if (tanggalBooking < hariIni) {

            pesan.textContent =
                "Tanggal pemotretan tidak boleh lewat!";

            return;
        }

        let pesananBaru = {
            id: Date.now(),
            nama: nama,
            telepon: telepon,
            layanan: layanan,
            paket: paket,
            harga: hargaPaket[paket],
            tanggal: tanggal,
            jam: jam
        };

        dataPesanan.push(pesananBaru);

        simpanData();

        alert("Pemesanan berhasil disimpan!");

        bookingForm.reset();
        pesan.textContent = "";

        window.location.href = "pesanan.html";

    });

}

// ============================================
// 5. FUNGSI MENAMPILKAN DATA PESANAN
// ============================================

function tampilkanPesanan(data = dataPesanan) {

    let tabel = document.getElementById("daftarPesanan");

    if (!tabel) return;

    tabel.innerHTML = "";

    if (data.length === 0) {

        tabel.innerHTML = `
            <tr>
                <td colspan="8">
                    Belum ada data pemesanan.
                </td>
            </tr>
        `;

    } else {

        data.forEach(function(pesanan, index) {

            let baris = document.createElement("tr");

            baris.innerHTML = `
                <td>${index + 1}</td>
                <td>${pesanan.nama}</td>
                <td>${pesanan.telepon}</td>
                <td>${pesanan.layanan}</td>
                <td>
                    ${pesanan.paket}
                    (${formatRupiah(pesanan.harga)})
                </td>
                <td>${pesanan.tanggal}</td>
                <td>${formatJam(pesanan.jam)}</td>
                <td>
                    <button
                        class="btn-edit"
                        onclick="editPesanan(${pesanan.id})">
                        Edit
                    </button>

                    <button
                        class="btn-hapus"
                        onclick="hapusPesanan(${pesanan.id})">
                        Hapus
                    </button>
                </td>
            `;

            tabel.appendChild(baris);

        });

    }

    let jumlah = document.getElementById("jumlahPesanan");

    if (jumlah) {
        jumlah.textContent =
            "Total Pesanan: " + dataPesanan.length;
    }

}

// ============================================
// 6. MEMBUAT FORM POP-UP EDIT
// ============================================

function buatFormEdit() {

    if (document.getElementById("modalEdit")) return;

    let modal = document.createElement("div");

    modal.id = "modalEdit";
    modal.className = "modal-edit";

    modal.innerHTML = `

        <div class="modal-content">

            <button
                type="button"
                class="modal-close"
                onclick="tutupEdit()">
                &times;
            </button>

            <p class="section-label">UPDATE BOOKING</p>

            <h2>Edit Data Pesanan</h2>

            <p class="modal-description">
                Ubah informasi pemesanan sesuai kebutuhan.
            </p>

            <form id="formEdit">

                <input type="hidden" id="editId">

                <label for="editNama">
                    Nama Pelanggan
                </label>

                <input
                    type="text"
                    id="editNama"
                    required>

                <label for="editTelepon">
                    Nomor Telepon
                </label>

                <input
                    type="tel"
                    id="editTelepon"
                    required>

                <label for="editLayanan">
                    Jenis Layanan
                </label>

                <select id="editLayanan" required>
                    <option value="Wedding Photography">
                        Wedding Photography
                    </option>

                    <option value="Portrait Photography">
                        Portrait Photography
                    </option>

                    <option value="Event Photography">
                        Event Photography
                    </option>
                </select>

                <label for="editPaket">
                    Paket Fotografi
                </label>

                <select id="editPaket" required>
                    <option value="Basic">
                        Basic - Rp250.000
                    </option>

                    <option value="Standard">
                        Standard - Rp500.000
                    </option>

                    <option value="Premium">
                        Premium - Rp850.000
                    </option>
                </select>

                <label for="editTanggal">
                    Tanggal Pemotretan
                </label>

                <input
                    type="date"
                    id="editTanggal"
                    required>

                <label for="editJam">
                    Jam Pemotretan
                </label>

                <select id="editJam" required>
                    <option value="">-- Pilih Jam --</option>
                    <option value="08:00">08.00 WIB</option>
                    <option value="09:00">09.00 WIB</option>
                    <option value="10:00">10.00 WIB</option>
                    <option value="11:00">11.00 WIB</option>
                    <option value="12:00">12.00 WIB</option>
                    <option value="13:00">13.00 WIB</option>
                    <option value="14:00">14.00 WIB</option>
                    <option value="15:00">15.00 WIB</option>
                    <option value="16:00">16.00 WIB</option>
                    <option value="17:00">17.00 WIB</option>
                    <option value="18:00">18.00 WIB</option>
                    <option value="19:00">19.00 WIB</option>
                    <option value="20:00">20.00 WIB</option>
                </select>

                <div class="modal-buttons">

                    <button
                        type="submit"
                        class="btn-simpan">
                        Simpan Perubahan
                    </button>

                    <button
                        type="button"
                        class="btn-batal"
                        onclick="tutupEdit()">
                        Batal
                    </button>

                </div>

                <p id="pesanEdit"></p>

            </form>

        </div>

    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            tutupEdit();
        }

    });

    document.getElementById("formEdit")
        .addEventListener("submit", simpanEdit);

}

// ============================================
// 7. FUNGSI MEMBUKA FORM EDIT
// ============================================

function editPesanan(id) {

    let pesanan = dataPesanan.find(function(item) {
        return item.id === id;
    });

    if (!pesanan) return;

    buatFormEdit();

    document.getElementById("editId").value = pesanan.id;
    document.getElementById("editNama").value = pesanan.nama;
    document.getElementById("editTelepon").value = pesanan.telepon;
    document.getElementById("editLayanan").value = pesanan.layanan;
    document.getElementById("editPaket").value = pesanan.paket;
    document.getElementById("editTanggal").value = pesanan.tanggal;

    // Memilih jam yang sudah tersimpan
    document.getElementById("editJam").value = pesanan.jam;

    document.getElementById("pesanEdit").textContent = "";

    document.getElementById("modalEdit").style.display = "flex";

}

// ============================================
// 8. FUNGSI MENYIMPAN PERUBAHAN EDIT
// ============================================

function simpanEdit(event) {

    event.preventDefault();

    let id = Number(document.getElementById("editId").value);
    let nama = document.getElementById("editNama").value.trim();
    let telepon = document.getElementById("editTelepon").value.trim();
    let layanan = document.getElementById("editLayanan").value;
    let paket = document.getElementById("editPaket").value;
    let tanggal = document.getElementById("editTanggal").value;
    let jam = document.getElementById("editJam").value;

    let pesan = document.getElementById("pesanEdit");

    if (!nama || !telepon || !layanan ||
        !paket || !tanggal || !jam) {

        pesan.textContent = "Semua data wajib diisi!";
        return;
    }

    if (!/^[0-9]{10,15}$/.test(telepon)) {

        pesan.textContent =
            "Nomor telepon harus 10-15 digit angka!";

        return;
    }

    let hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);

    let tanggalBooking = new Date(tanggal + "T00:00:00");

    if (tanggalBooking < hariIni) {

        pesan.textContent =
            "Tanggal pemotretan tidak boleh lewat!";

        return;
    }

    let index = dataPesanan.findIndex(function(item) {
        return item.id === id;
    });

    if (index === -1) return;

    dataPesanan[index] = {

        ...dataPesanan[index],

        nama: nama,
        telepon: telepon,
        layanan: layanan,
        paket: paket,
        harga: hargaPaket[paket],
        tanggal: tanggal,
        jam: jam

    };

    simpanData();

    tutupEdit();

    perbaruiTampilanPesanan();

    alert("Data pesanan berhasil diperbarui!");

}

// ============================================
// 9. FUNGSI MENUTUP FORM EDIT
// ============================================

function tutupEdit() {

    let modal = document.getElementById("modalEdit");

    if (modal) {
        modal.style.display = "none";
    }

}

// ============================================
// 10. FUNGSI MENGHAPUS PESANAN
// ============================================

function hapusPesanan(id) {

    let konfirmasi = confirm(
        "Yakin ingin menghapus pesanan ini?"
    );

    if (konfirmasi) {

        dataPesanan = dataPesanan.filter(function(pesanan) {
            return pesanan.id !== id;
        });

        simpanData();

        perbaruiTampilanPesanan();

    }

}

// ============================================
// 11. MEMPERBARUI TABEL PESANAN
// ============================================

function perbaruiTampilanPesanan() {

    let kolomCari = document.getElementById("cariPesanan");

    if (kolomCari) {

        let kataKunci = kolomCari.value.toLowerCase();

        let hasil = dataPesanan.filter(function(pesanan) {

            return pesanan.nama.toLowerCase().includes(kataKunci);

        });

        tampilkanPesanan(hasil);

    } else {

        tampilkanPesanan();

    }

}

// ============================================
// 12. MENAMPILKAN DATA SAAT HALAMAN DIBUKA
// ============================================

tampilkanPesanan();

// ============================================
// 13. FITUR PENCARIAN MENGGUNAKAN JQUERY
// ============================================

if (typeof jQuery !== "undefined") {

    $(document).ready(function() {

        $("#cariPesanan").on("keyup", function() {

            let kataKunci = $(this).val().toLowerCase();

            let hasil = dataPesanan.filter(function(pesanan) {

                return pesanan.nama.toLowerCase()
                    .includes(kataKunci);

            });

            tampilkanPesanan(hasil);

        });

    });

}
