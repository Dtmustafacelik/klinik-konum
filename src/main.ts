import "./style.css";
import QRCode from "qrcode";
import { appleMapsUrl, googleMapsUrl, loadHedef } from "./hedef.ts";

const qrCanvas = document.querySelector<HTMLCanvasElement>("#qr");
const qrLink = document.querySelector<HTMLAnchorElement>("#qr-link");
const download = document.querySelector<HTMLButtonElement>("#download");
const clinic = document.querySelector<HTMLElement>("#clinic");
const address = document.querySelector<HTMLElement>("#address");
const maps = document.querySelector<HTMLAnchorElement>("#maps");
const appleMaps = document.querySelector<HTMLAnchorElement>("#apple-maps");
const localNote = document.querySelector<HTMLElement>("#local-note");
const errorBox = document.querySelector<HTMLElement>("#error");

function konumUrl(): string {
  return new URL("./konum.html", window.location.href).toString();
}

function isLocalHost(): boolean {
  return ["localhost", "127.0.0.1"].includes(window.location.hostname);
}

async function renderQr(url: string) {
  if (!qrCanvas) return;
  await QRCode.toCanvas(qrCanvas, url, {
    width: 280,
    margin: 1,
    color: { dark: "#0b1f3a", light: "#ffffff" },
    errorCorrectionLevel: "M",
  });
}

async function start() {
  const url = konumUrl();
  if (qrLink) {
    qrLink.href = url;
    qrLink.textContent = url;
  }
  if (localNote) localNote.hidden = !isLocalHost();

  try {
    await renderQr(url);
  } catch {
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent = "QR kod üretilemedi. Sayfayı yenileyin.";
    }
  }

  download?.addEventListener("click", () => {
    if (!qrCanvas) return;
    const link = document.createElement("a");
    link.href = qrCanvas.toDataURL("image/png");
    link.download = "konum-qr.png";
    link.click();
  });

  try {
    const hedef = await loadHedef();
    const googleUrl = googleMapsUrl(hedef);
    const appleUrl = appleMapsUrl(hedef);
    if (clinic) clinic.textContent = hedef.klinik || "Klinik adı yazılmadı";
    if (address) address.textContent = hedef.adres || "Adres yazılmadı";
    if (maps) {
      if (googleUrl) {
        maps.href = googleUrl;
        maps.hidden = false;
      } else {
        maps.hidden = true;
      }
    }
    if (appleMaps) {
      if (appleUrl) {
        appleMaps.href = appleUrl;
        appleMaps.hidden = false;
      } else {
        appleMaps.hidden = true;
      }
    }
    if (!googleUrl && !appleUrl && errorBox) {
      errorBox.hidden = false;
      errorBox.textContent = "hedef.json içinde adres veya Google Haritalar bağlantısı yok.";
    }
  } catch {
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent = "hedef.json okunamadı. Dosyanın yerinde olduğundan emin olun.";
    }
  }
}

void start();
