const WHATSAPP_URL = "https://wa.me/6281313956960";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka navigasi");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka navigasi" : "Tutup navigasi");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNavigation();
});

document.querySelector("#consultation-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const message = [
    "Halo LegalitasAja, saya ingin konsultasi pendampingan NIB.",
    "",
    `Nama pelanggan: ${values.get("name").trim()}`,
    `Jenis usaha: ${values.get("business").trim()}`,
    `Kota/kabupaten: ${values.get("location").trim()}`,
    `Status usaha: ${values.get("status")}`,
    `Catatan tambahan: ${values.get("notes").trim() || "-"}`,
  ].join("\n");

  window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
