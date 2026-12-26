import "./konum.css";
import { appleMapsUrl, googleMapsUrl, loadHedef, preferredMapsUrl } from "./hedef.ts";

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`#${id} bulunamadı`);
  return element as T;
}

const tanitim = byId<HTMLParagraphElement>("tanitim");
const adres = byId<HTMLElement>("adres");
const harita = byId<HTMLAnchorElement>("harita");
const digerHarita = byId<HTMLAnchorElement>("diger-harita");
const yenile = byId<HTMLButtonElement>("yenile");

function showLink(link: HTMLAnchorElement, url: string) {
  link.href = url;
  link.hidden = false;
}

async function render() {
  yenile.hidden = true;

  try {
    const hedef = await loadHedef();
    const google = googleMapsUrl(hedef);
    const apple = appleMapsUrl(hedef);
    const preferred = preferredMapsUrl(hedef);

    tanitim.textContent = hedef.tanitim || hedef.klinik;
    adres.textContent = hedef.adres;
    adres.hidden = hedef.adres === "";

    if (!preferred) {
      tanitim.textContent = "Klinik konumu şu anda güncelleniyor. Lütfen karttaki telefon numarasından ulaşın.";
      return;
    }

    showLink(harita, preferred);
    if (google && apple) {
      const other = preferred === apple ? google : apple;
      digerHarita.textContent = other === google ? "Google Haritalar ile aç" : "Apple Haritalar ile aç";
      showLink(digerHarita, other);
    }
  } catch {
    tanitim.textContent = "Klinik bilgisi yüklenemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.";
    yenile.hidden = false;
  }
}

yenile.addEventListener("click", () => void render());
void render();
