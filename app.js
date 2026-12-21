// Muestra la versión, el tamaño y la fecha del último release. Si GitHub no responde, la
// página sigue funcionando con los textos y enlaces por defecto (releases/latest/download/…),
// que ya apuntan siempre a lo último.
const REPO = "JansenDev/funny-notis-web";

const tamano = (bytes) =>
  bytes >= 1048576
    ? `${(bytes / 1048576).toLocaleString("es", { maximumFractionDigits: 1 })} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
  .then((r) => (r.ok ? r.json() : null))
  .then((release) => {
    if (!release) return;
    const apk = (release.assets || []).find((a) => a.name.toLowerCase().endsWith(".apk"));
    const version = String(release.tag_name || "").replace(/^v/i, "");
    const fecha = new Date(release.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });

    const partes = [`Versión ${version}`];
    if (apk) partes.push(tamano(apk.size));
    partes.push(`publicada el ${fecha}`);
    document.querySelectorAll("[data-version]").forEach((el) => { el.textContent = partes.join(" · "); });
    if (apk) document.querySelectorAll("[data-descarga]").forEach((a) => { a.href = apk.browser_download_url; });
  })
  .catch(() => {});

// Con «reducir movimiento» activado, el video de muestra no arranca solo: se puede reproducir a mano.
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
}
