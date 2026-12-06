/* =========================
   MEMBUKA POPUP FOTO
========================= */

function bukaFoto(id) {

    const popup = document.getElementById(id);

    if (popup) {
        popup.classList.add("aktif");
    }

}


/* =========================
   KEMBALI KE HALAMAN AWAL
========================= */

function kembali() {

    // Tutup semua popup
    document.querySelectorAll(".popup").forEach(popup => {
        popup.classList.remove("aktif");
    });

    // Kembali ke halaman awal
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   BUTTON C - SCROLL KE PESAN
========================= */

function kePesan() {

    const bagianPesan = document.getElementById("bagian-pesan");

    if (bagianPesan) {

        bagianPesan.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


/* =========================
   KIRIM PESAN KE WHATSAPP
========================= */

function kirimWhatsApp(event) {
    event.preventDefault();

    const pesan = document.getElementById("isi-pesan").value.trim();
    const nomorWhatsApp = "6285210302628";

    const linkWhatsApp =
        "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.open(linkWhatsApp, "_blank");
}