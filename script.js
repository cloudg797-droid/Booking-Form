const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");

const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

const dataPaket = {
    "Bali Escape" : {
        durasi : "3 Hari 2 Malam",
        malam : 2,
        harga : 2450000,
    },
    "Bromo Sunrise" : {
        durasi : "2 Hari 1 Malam",
        malam : 1,
        harga : 1350000,
    },
    
    "Raja Ampat" : {
        durasi : "4 Hari 3 Malam",
        malam : 3,
        harga : 5750000,
    },
    "Labuan Bajo" : {
        durasi : "3 Hari 2 Malam",
        malam : 2,
        harga : 3950000,
    },
};

function formatRupiah(angka) {
    return "Rp. " + angka.toLocaleString("id-ID")
};

function formatTanggal(tanggal) {
    return tanggal.toLocaleDateString("id-ID", {
        day : "numeric",
        month : "long",
        year : "numeric"
    }
    )
};

formBooking.addEventListener("submit", function(event) {
    event.preventDefault();
    const nama = inputNama.value;
    const paket = inputPaket.value;
    const jumlah = Number(inputJumlah.value);
    const berangkat = inputBerangkat.value;

    const daftarError = [];

    // mengubah string 2026-07-25 menjadi objek date js
    const tanggalBerangkat = new Date(berangkat)
    
    // Mengambil tanggal hari ini jamnya dibuang sisa tanggalnya saja
    const hariIni = new Date()
    hariIni.setHours(0, 0, 0, 0);
    
    if (nama === "") {
        daftarError.push("Nama pemesan wajib diisi!")
    } else if (nama.length < 3) {
        daftarError.push("Nama pemesan minimal 3 karakter!")
    } else if (paket === "") {
        daftarError.push("Pilih paket terlebih dahulu!")
    } else if (jumlah === "") {
        daftarError.push("Jumlah orang wajib diisi!")
    } else if (jumlah < 1) {
        daftarError.push("Jumlah orang minimal 1 orang!")
    } else if (jumlah > 20) {
        daftarError.push("Jumlah orang maksimal 20 orang!")
    } else if (berangkat === "") {
        daftarError.push("Tanggal berangkat wajib diisi")
    } else if (tanggalBerangkat < hariIni) {
        daftarError.push("Tanggal berangkat minimal hari ini!")
    }


    if (daftarError.length > 0) {
        pesanError.textContent = daftarError.join();
        pesanError.classList.remove("d-none")
        return;        
    } else {
        pesanError.textContent = daftarError.join();
        pesanError.classList.add("d-none")
    }

    const detail = dataPaket[paket]

    const totalHarga = detail.harga * jumlah;
    bagianInvoice.classList.remove("d-none")
    bagianForm.classList.add("d-none")
    document.getElementById("outNama").textContent = nama;
    document.getElementById("outPaket").textContent = paket;
    document.getElementById("outBerangkat").textContent = formatTanggal(tanggalBerangkat);
    document.getElementById("outDurasi").textContent = detail.durasi;
    document.getElementById("outPeserta").textContent = jumlah;
    document.getElementById("outHarga").textContent = formatRupiah(detail.harga)


    
   
});

bagianInvoice.addEventListener("submit", function(event) {
    
})