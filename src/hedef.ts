export type Hedef = {
  klinik: string;
  tanitim: string;
  adres: string;
  harita: string;
  enlem: number | null;
  boylam: number | null;
};

const MAPS_HOSTS = new Set([
  "maps.google.com",
  "www.google.com",
  "google.com",
  "maps.app.goo.gl",
  "goo.gl",
  "g.page",
]);

export function googleMapsUrl(hedef: Hedef): string | null {
  const harita = hedef.harita.trim();
  if (harita !== "") {
    return allowedGoogleMapsUrl(harita);
  }

  const query = searchQuery(hedef);
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function appleMapsUrl(hedef: Hedef): string | null {
  const query = hedef.klinik.trim() || searchQuery(hedef);
  if (hedef.enlem !== null && hedef.boylam !== null) {
    const params = new URLSearchParams({
      ll: `${hedef.enlem},${hedef.boylam}`,
      q: query || `${hedef.enlem},${hedef.boylam}`,
    });
    return `https://maps.apple.com/?${params.toString()}`;
  }
  if (!query) return null;
  return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
}

export function preferredMapsUrl(hedef: Hedef): string | null {
  if (isAppleDevice()) return appleMapsUrl(hedef) ?? googleMapsUrl(hedef);
  return googleMapsUrl(hedef);
}

export function isAppleDevice(): boolean {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua);
  const iPadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return iOS || iPadOs;
}

export function allowedGoogleMapsUrl(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  if (url.protocol !== "https:") return null;
  if (!MAPS_HOSTS.has(url.hostname)) return null;

  if (url.hostname === "www.google.com" || url.hostname === "google.com") {
    if (!url.pathname.startsWith("/maps")) return null;
  }
  if (url.hostname === "goo.gl" && !url.pathname.startsWith("/maps")) return null;

  return url.toString();
}

export async function loadHedef(): Promise<Hedef> {
  const response = await fetch(`./hedef.json?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Hedef dosyası okunamadı.");
  }

  const data = (await response.json()) as Partial<Hedef>;
  return {
    klinik: typeof data.klinik === "string" ? data.klinik : "",
    tanitim: typeof data.tanitim === "string" ? data.tanitim.trim() : "",
    adres: typeof data.adres === "string" ? data.adres : "",
    harita: typeof data.harita === "string" ? data.harita : "",
    enlem: typeof data.enlem === "number" ? data.enlem : null,
    boylam: typeof data.boylam === "number" ? data.boylam : null,
  };
}

function searchQuery(hedef: Hedef): string {
  return [hedef.klinik.trim(), hedef.adres.trim()].filter(Boolean).join(", ");
}
