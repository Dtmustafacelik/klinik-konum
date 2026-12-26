import "./style.css";
import { appleMapsUrl, googleMapsUrl, loadHedef, preferredMapsUrl } from "./hedef.ts";

const status = document.querySelector<HTMLParagraphElement>("#status");
const googleLink = document.querySelector<HTMLAnchorElement>("#google-maps");
const appleLink = document.querySelector<HTMLAnchorElement>("#apple-maps");

function showLinks(google: string | null, apple: string | null) {
  if (googleLink && google) {
    googleLink.href = google;
    googleLink.hidden = false;
  }
  if (appleLink && apple) {
    appleLink.href = apple;
    appleLink.hidden = false;
  }
}

async function redirect() {
  try {
    const hedef = await loadHedef();
    const google = googleMapsUrl(hedef);
    const apple = appleMapsUrl(hedef);
    const preferred = preferredMapsUrl(hedef);

    if (!preferred) {
      if (status) {
        status.textContent = "Konum henüz ayarlanmadı. hedef.json içine klinik adresini veya Google Haritalar bağlantısını yazın.";
      }
      return;
    }

    if (status) {
      status.textContent = `${hedef.klinik || "Klinik"} konumuna yönlendiriliyorsunuz…`;
    }
    showLinks(google, apple);
    window.location.replace(preferred);
  } catch {
    if (status) {
      status.textContent = "Konum bilgisi yüklenemedi. Sayfayı yenileyin veya klinikle iletişime geçin.";
    }
  }
}

void redirect();
