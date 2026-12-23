const configured = !SUPABASE_URL.startsWith("ISI_");
const sb = (configured && window.supabase) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
// Data laptop nyata (model & prosesor sesuai lini produk resmi). HARGA = ESTIMASI kisaran pasar Indonesia (juta Rp), cek ulang sebelum membeli.
// Skor 1-10: cpu, gpu, ram (8GB=4, 16GB=7, 24GB=8, 32GB=9), bat, ringan, layar. Nilai per harga dihitung otomatis.
const L = (n, h, cpu, gpu, ram, bat, ringan, layar, spek) => ({ n, h, cpu, gpu, ram, bat, ringan, layar, spek });
const LAPTOPS = [
  L("ASUS Vivobook Go 14 (E1404GA)", 4.8, 3, 1, 4, 7, 8, 4, "Core i3-N305 · 8GB · 256GB SSD · 14\" FHD"),
  L("Acer Aspire 3 (A315-24P)", 5.5, 4, 2, 4, 6, 5, 4, "Ryzen 3 7320U · 8GB · 512GB SSD · 15,6\" FHD"),
  L("ASUS Vivobook 14 (X1404ZA)", 6.3, 4, 2, 4, 6, 7, 5, "Core i3-1215U · 8GB · 512GB SSD · 14\" FHD"),
  L("ASUS Vivobook Go 14 (E1404FA)", 6.5, 5, 2, 4, 7, 8, 5, "Ryzen 5 7520U · 8GB · 512GB SSD · 14\" FHD"),
  L("ASUS Vivobook 15 (X1504VA)", 7.8, 6, 2, 4, 6, 6, 5, "Core i5-1335U · 8GB · 512GB SSD · 15,6\" FHD"),
  L("Lenovo IdeaPad Slim 3 15IAH8", 8.5, 7, 2, 7, 5, 5, 5, "Core i5-12450H · 16GB · 512GB SSD · 15,6\" FHD"),
  L("Lenovo IdeaPad Slim 5 14ABR8", 9.8, 7, 3, 7, 7, 7, 6, "Ryzen 7 7730U · 16GB · 512GB SSD · 14\" WUXGA"),
  L("MSI Thin 15 (B12UC)", 10.0, 7, 5, 4, 3, 4, 5, "Core i5-12450H · RTX 3050 4GB · 8GB · 512GB SSD"),
  L("ASUS TUF Gaming A15 (FA506NF)", 10.5, 7, 4, 7, 4, 3, 6, "Ryzen 5 7535HS · RTX 2050 4GB · 16GB · 512GB SSD · 144Hz"),
  L("Acer Nitro V 15 (ANV15-41)", 11.5, 7, 5, 7, 3, 3, 6, "Ryzen 5 6600H · RTX 3050 6GB · 16GB · 512GB SSD · 144Hz"),
  L("Lenovo ThinkPad E14 Gen 5", 13.0, 6, 2, 7, 7, 7, 5, "Core i5-1335U · 16GB · 512GB SSD · 14\" WUXGA"),
  L("Lenovo LOQ 15 (15IAX9)", 13.5, 7, 5, 7, 3, 3, 6, "Core i5-12450HX · RTX 3050 6GB · 16GB · 512GB SSD · 144Hz"),
  L("Acer Swift Go 14 (SFG14-73)", 14.5, 8, 3, 7, 7, 8, 9, "Core Ultra 7 155H · 16GB · 512GB SSD · 14\" OLED 2,8K"),
  L("MacBook Air 13 M4", 17.5, 9, 5, 7, 10, 9, 8, "Apple M4 · 16GB · 256GB SSD · 13,6\" Liquid Retina"),
  L("ASUS Vivobook Pro 15 OLED (K6502VU)", 19.0, 9, 6, 7, 4, 4, 9, "Core i9-13900H · RTX 4050 6GB · 16GB · 1TB SSD · OLED"),
  L("ASUS Zenbook 14 OLED (UX3405MA)", 19.5, 8, 3, 7, 7, 9, 9, "Core Ultra 7 155H · 16GB · 1TB SSD · 14\" OLED 3K"),
  L("MacBook Air 15 M4", 21.5, 9, 5, 7, 10, 8, 8, "Apple M4 · 16GB · 256GB SSD · 15,3\" Liquid Retina"),
  L("Lenovo Legion Slim 5 (16APH8)", 22.0, 8, 7, 7, 4, 4, 8, "Ryzen 7 7840HS · RTX 4060 8GB · 16GB · 16\" WQXGA 165Hz"),
  L("Acer Predator Helios Neo 16 (PHN16-71)", 24.5, 9, 7, 7, 3, 2, 7, "Core i7-13700HX · RTX 4060 8GB · 16GB · 165Hz"),
  L("ASUS ROG Strix G16 (G614JV)", 26.0, 9, 7, 7, 3, 2, 8, "Core i7-13650HX · RTX 4060 8GB · 16GB · 165Hz"),
  L("LG gram 14 (14Z90S)", 21.0, 8, 3, 7, 8, 10, 7, "Core Ultra 7 155H · 16GB · 512GB SSD · 14 inci WUXGA · sekitar 1 kg"),
  L("Lenovo Yoga Slim 7i Aura Edition (15ILL9)", 24.0, 8, 4, 9, 9, 8, 9, "Core Ultra 7 258V · 32GB · 1TB SSD · 15,3 inci OLED"),
  L("MacBook Pro 14 M4", 28.0, 9, 6, 7, 10, 6, 10, "Apple M4 · 16GB · 512GB SSD · 14,2 inci Liquid Retina XDR"),
  L("ASUS Zenbook S 14 (UX5406SA)", 33.0, 8, 4, 9, 9, 10, 9, "Core Ultra 7 258V · 32GB · 1TB SSD · 14 inci OLED 3K · sekitar 1,2 kg"),
  L("Lenovo ThinkPad X1 Carbon Gen 12", 34.0, 7, 3, 9, 8, 10, 8, "Core Ultra 7 155U · 32GB · 1TB SSD · 14 inci OLED 2,8K · sekitar 1,1 kg"),
  L("Lenovo Yoga Pro 9i 16 (16IMH9)", 38.0, 8, 7, 9, 6, 3, 10, "Core Ultra 9 185H · RTX 4060 · 32GB · 1TB SSD · 16 inci mini-LED 3,2K"),
  L("ASUS ProArt PX13 (HN7306WI)", 40.0, 8, 7, 9, 7, 8, 9, "Ryzen AI 9 HX 370 · RTX 4060 · 32GB · 1TB SSD · 13,3 inci OLED 2-in-1"),
  L("MacBook Pro 16 M4 Pro", 46.0, 10, 8, 8, 9, 3, 10, "Apple M4 Pro · 24GB · 512GB SSD · 16,2 inci Liquid Retina XDR"),
  L("ASUS ProArt P16 (H7606WI)", 47.0, 9, 8, 9, 6, 4, 10, "Ryzen AI 9 HX 370 · RTX 4070 · 32GB · 1TB SSD · 16 inci OLED 4K"),
  L("MacBook Pro 14 M4 Max", 60.0, 10, 10, 9, 9, 6, 10, "Apple M4 Max · 36GB · 1TB SSD · 14,2 inci Liquid Retina XDR"),
  L("MacBook Pro 14 M4 Pro", 36.0, 10, 8, 8, 9, 6, 10, "Apple M4 Pro · 24GB · 512GB SSD · 14,2\" Liquid Retina XDR")
];
// Nilai per harga dihitung otomatis dari performa dibanding harga
function calcDerived() {
  const raw = LAPTOPS.map(p => ((p.cpu * 2 + p.gpu + p.ram) / 4) / Math.sqrt(p.h)); const m = Math.max(...raw);
  LAPTOPS.forEach((p, i) => { p.nilai = Math.max(1, Math.round(raw[i] / m * 10)); p.murah = Math.max(1, Math.min(10, Math.round(10 * (1 - Math.log(p.h / 4.8) / Math.log(12.5))))); });
}
const DEFAULT = JSON.parse(JSON.stringify(LAPTOPS));
calcDerived();
// Bobot tiap kebutuhan (spesifikasi : bobot)
const NEEDS = {
  kuliah: { l: "Kuliah / Office", w: { bat: 4, ringan: 3, cpu: 3, ram: 2 } },
  coding: { l: "Coding", w: { cpu: 4, ram: 4, layar: 1, bat: 2 } },
  desain: { l: "Desain grafis", w: { layar: 4, gpu: 3, ram: 3, cpu: 2 } },
  video: { l: "Edit video", w: { cpu: 4, gpu: 4, ram: 4, layar: 2 } },
  gaming: { l: "Gaming", w: { gpu: 5, cpu: 3, ram: 2, layar: 1 } },
  hemat: { l: "Hemat & tahan lama", w: { murah: 5, nilai: 3, bat: 2, cpu: 1 } },
  mobile: { l: "Sering dibawa", w: { ringan: 5, bat: 4 } }
};
const LABEL = { cpu: "prosesor", gpu: "grafis", ram: "RAM", bat: "baterai", ringan: "portabilitas", layar: "layar", nilai: "nilai per harga", murah: "harga terjangkau" };
let selN = new Set();
const $ = id => document.getElementById(id);
const rp = j => "Rp " + Math.round(j * 1e6).toLocaleString("id-ID");
const rpToJt = v => { const d = String(v).replace(/\D/g, ""); return d ? Number(d) / 1e6 : ""; };
const jtToInput = j => (j === null || j === undefined || j === "") ? "" : Math.round(j * 1e6).toLocaleString("id-ID");
let kond = "baru", osPref = "semua";
const used = p => Math.round(p.h * (p.n.startsWith("MacBook") ? 0.72 : (p.h < 8 ? 0.55 : 0.62)) * 10) / 10;
const ph = p => kond === "bekas" ? used(p) : p.h;
const q = p => encodeURIComponent(p.n.replace(/[()]/g, "") + (kond === "bekas" ? " bekas" : ""));
const MP = { baru: [["Shopee", "https://shopee.co.id/search?keyword="], ["Tokopedia", "https://www.tokopedia.com/search?q="], ["Blibli", "https://www.blibli.com/cari/"]], bekas: [["Shopee", "https://shopee.co.id/search?keyword="], ["Tokopedia", "https://www.tokopedia.com/search?q="], ["OLX", "https://www.olx.co.id/items/q-"], ["Facebook Marketplace", "https://www.facebook.com/marketplace/search/?query="]] };
const links = (p, c) => '<div class="flex flex-wrap gap-2 mt-3 items-center"><span class="meta">' + (kond === "bekas" ? "Cari bekas di:" : "Beli di:") + '</span>' + MP[kond].map(([n, u]) => '<a class="mp" target="_blank" rel="noopener noreferrer" href="' + u + (n === "OLX" ? q(p).replace(/%20/g, "-") : q(p)) + '">' + n + ' ↗</a>').join("") + (c ? cmpBtn(p) + favBtn(p) : "") + '</div>';
const CHECK = '<details class="mb-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-sm"><summary class="cursor-pointer font-semibold">✅ Checklist sebelum membeli laptop bekas</summary><ul class="list-disc pl-5 mt-2 space-y-1"><li>Baterai: di Windows jalankan <b>powercfg /batteryreport</b>; di MacBook cek jumlah siklus.</li><li>Layar: cek dead pixel, bercak, dan kebocoran cahaya di layar gelap.</li><li>Keyboard, touchpad, port, dan engsel: coba semuanya.</li><li>SSD: cek kesehatannya dengan CrystalDiskInfo.</li><li>Suhu dan kipas: beri beban berat sebentar, dengarkan suara kipas.</li><li>MacBook: pastikan sudah keluar dari iCloud dan tidak terkunci MDM.</li><li>Minta nota, cek garansi lewat nomor seri, dan utamakan COD agar bisa tes langsung.</li></ul></details>';

function chips(el, items, onClick) {
  el.innerHTML = "";
  items.forEach(it => {
    const b = document.createElement("button"); b.className = "chip"; b.textContent = it.l; b.dataset.k = it.k;
    b.onclick = () => { onClick(it.k); paint(); }; el.appendChild(b);
  });
}
function paint() {
  [...$("butuh").children].forEach(b => b.classList.toggle("on", selN.has(b.dataset.k)));
}

chips($("butuh"), Object.entries(NEEDS).map(([k, v]) => ({ l: v.l, k })), k => selN.has(k) ? selN.delete(k) : selN.add(k));

// Syarat minimum per kebutuhan (skor 1-10). Jika di bawahnya, skor dikurangi dan muncul peringatan.
const MIN = { kuliah: { bat: 5 }, coding: { ram: 7, cpu: 6 }, desain: { layar: 6, ram: 7 }, video: { ram: 7, gpu: 4, cpu: 7 }, gaming: { gpu: 5, cpu: 6 }, mobile: { ringan: 6, bat: 6 } };
function skor(p, keys) {
  // gabungkan bobot semua kebutuhan terpilih, lalu hitung persentase
  const w = {};
  keys.forEach(k => { for (const [s, b] of Object.entries(NEEDS[k].w)) w[s] = (w[s] || 0) + b; });
  let tot = 0, maks = 0; const kont = [];
  for (const [s, b] of Object.entries(w)) { tot += p[s] * b; maks += 10 * b; kont.push([s, p[s] * b]); }
  kont.sort((a, b) => b[1] - a[1]);
  const fit = tot / maks, overall = (p.cpu * 3 + p.gpu + p.ram * 2 + p.bat + p.layar) / 80;
  let pen = 1; const warn = []; if (keys.includes("gaming") && p.n.startsWith("MacBook")) { pen *= 0.6; warn.push("macOS: pilihan game terbatas"); }
  keys.forEach(k => { for (const [s, v] of Object.entries(MIN[k] || {})) if (p[s] < v) { pen *= 0.88; const t = LABEL[s] + " kurang untuk " + NEEDS[k].l; if (!warn.includes(t)) warn.push(t); } });
  pen = Math.max(pen, 0.6);
  return { pct: Math.round(((keys.includes("hemat") ? 0.9 : 0.75) * fit + (keys.includes("hemat") ? 0.1 : 0.25) * overall) * pen * 100), top: kont.slice(0, 3).map(x => x[0]), warn };
}

$("go").onclick = () => {
  const err = $("err"); err.textContent = "";
  if (selN.size === 0) { err.textContent = "Pilih minimal satu kebutuhan dulu."; return; }
  let mn = rpToJt($("min").value), mx = rpToJt($("max").value); if (mn === "") mn = NaN; if (mx === "") mx = NaN;
  if (isNaN(mn)) mn = 0;
  const noMax = isNaN(mx); if (noMax) mx = Infinity;
  if (mn > mx) { err.textContent = "Harga minimal tidak boleh lebih besar dari maksimal."; return; }
  if (mn === mx && mx > 0) { const t = mx; mn = t * 0.9; mx = t * 1.1; }
  const keys = [...selN];
  const all = LAPTOPS.filter(p => osPref === "semua" || (osPref === "mac") === p.n.startsWith("MacBook")).map(p => ({ p, ...skor(p, keys) }));
  const inb = all.filter(x => ph(x.p) >= mn && ph(x.p) <= mx);
  const near = noMax ? [] : all.filter(x => ph(x.p) > mx && ph(x.p) <= mx * 1.12).map(x => ({ ...x, near: true }));
  const bestIn = Math.max(0, ...inb.map(x => x.pct));
  const hasil = [...inb, ...near].sort((a, b) => b.pct - a.pct);
  const note = x => {
    if (!x.near) return ''; const d = rp(ph(x.p) - mx);
    return '<div class="note">💡 Harganya ' + rp(ph(x.p)) + ', hanya ' + d + ' di atas budgetmu. ' + (x.pct > bestIn ? 'Nabunglah sedikit lagi, laptop ini lebih worth it (kecocokan ' + x.pct + '% vs ' + bestIn + '% terbaik di dalam budget).' : 'Kalau bisa nabung sedikit lagi, ini opsi tambahan yang layak dipertimbangkan.') + '</div>';
  };
  const out = $("out");
  if (!hasil.length) { out.innerHTML = '<div class="card empty">Belum ada laptop pada rentang harga ini. Coba naikkan maksimal atau turunkan minimal.</div>'; return; }
  let h = '<div class="card"><h2>Rekomendasi laptop untuk ' + keys.map(k => NEEDS[k].l).join(" + ") + (kond === "bekas" ? " (bekas)" : "") + '</h2><div class="hint" style="margin-top:0;margin-bottom:.75rem">Harga adalah estimasi (data contoh, Desember 2026). Cek harga terkini di marketplace sebelum membeli.' + (hasil.length > 3 ? ' Arahkan kursor ke urutan 4 dst (atau ketuk di layar sentuh) untuk melihat detail.' : '') + (hasil.length > 10 ? ' Menampilkan 10 teratas dari ' + hasil.length + ' laptop yang cocok.' : '') + '</div>' + (kond === "bekas" ? CHECK : "") + '<div class="res">';
  hasil.slice(0, 10).forEach((x, i) => {
    const sc = x.pct, n = esc(x.p.n), sp = esc(x.p.spek);
    const price = (kond === "bekas" ? '\u00b1 ' + rp(ph(x.p)) + ' (bekas) \u00b7 baru ' + rp(x.p.h) : rp(ph(x.p)));
    const detail = '<div class="why">Unggul di: ' + x.top.map(s => '<span class="tag">' + LABEL[s] + ' ' + x.p[s] + '/10</span>').join("") + x.warn.map(t => '<span class="tag w">\u26a0 ' + t + '</span>').join("") + '</div>' + note(x) + links(x.p, 1);
    if (i < 3) h += '<div class="rec top"><div class="item"><div class="rank">' + (i + 1) + '</div><div><h3>' + n + '</h3><div class="meta">' + price + ' \u00b7 ' + sp + '</div></div><div class="score"><b>' + sc + '%</b><span class="meta">cocok</span></div></div><div class="bar"><i style="width:' + sc + '%"></i></div>' + detail + '</div>';
    else h += '<div class="rec mini"><div class="mrow"><div class="rank">' + (i + 1) + '</div><div class="mname"><b>' + n + '</b><span class="meta"> \u00b7 ' + price + '</span></div><b class="mscore">' + sc + '%</b></div><div class="mdet"><div class="mdin"><div class="meta mt-2">' + sp + '</div><div class="bar"><i style="width:' + sc + '%"></i></div>' + detail + '</div></div></div>';
  });
  h += '</div></div>';
  // tabel perbandingan
  h += '<div class="card"><h2>Perbandingan spesifikasi</h2><div class="tblw"><table><tr><th>Laptop</th><th>Harga</th>' +
    Object.values(LABEL).map(l => '<th>' + l + '</th>').join("") + '<th>Skor</th></tr>';
  hasil.slice(0, 10).forEach(x => {
    h += '<tr><td>' + x.p.n + '</td><td>' + rp(ph(x.p)) + '</td>' +
    Object.keys(LABEL).map(s => '<td>' + x.p[s] + '</td>').join("") + '<td><b>' + x.pct + '%</b></td></tr>';
  });
  h += '</table></div></div>';
  out.innerHTML = h;
  lastRes = Object.fromEntries(hasil.map(x => [x.p.n, x.pct]));
  saveHist(rpToJt($("min").value), rpToJt($("max").value), keys, hasil);
  out.scrollIntoView({ behavior: "smooth" });
};
// ===== Akun guest, login simulasi, dan riwayat =====
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let me = null, meName = null, mePhoto = null, skipSave = false;
function hargaTxt(mn, mx) { return mn && mx ? rp(mn) + " – " + rp(mx) : mx ? "maks " + rp(mx) : mn ? "min " + rp(mn) : "semua harga"; }
function setDrawer(on) { $("drawer").classList.toggle("open", on); $("scrim").classList.toggle("open", on); }
addEventListener("scroll", () => { const y = scrollY; $("hero").style.opacity = Math.max(0, 1 - y / 320); $("hero").style.transform = "translateY(" + (-y * 0.3) + "px)"; $("pw").style.opacity = Math.max(0, 1 - y / 140); $("pw").style.pointerEvents = y > 110 ? "none" : ""; }, { passive: true });
function modal(html, w) { $("mbody").parentElement.style.maxWidth = w || ""; $("mbody").innerHTML = html; $("modal").style.display = "flex"; }
function closeM() { $("modal").style.display = "none"; }
document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]");
  if (el) { act(el.dataset.a, el); setDrawer(false); return; }
  if (e.target.closest("#pbtn")) { setDrawer(true); return; }
  if (e.target.id === "scrim" || e.target.id === "dclose") setDrawer(false);
  if (e.target.id === "modal" || e.target.id === "mx") closeM();
});
head(); menu();
function setKond(k) { kond = k;[...$("kond").children].forEach(b => b.classList.toggle("on", b.dataset.k === k)); $("kondhint").textContent = k === "bekas" ? "Harga bekas adalah estimasi kasar (usia pakai 1–2 tahun, sekitar 55–72% dari harga baru) dan sangat bervariasi antar penjual. Rentang harga di bawah dihitung dari harga bekas." : ""; }
[["baru", "🆕 Baru"], ["bekas", "♻️ Bekas"]].forEach(([k, l]) => { const b = document.createElement("button"); b.className = "chip" + (k === kond ? " on" : ""); b.textContent = l; b.dataset.k = k; b.onclick = () => setKond(k); $("kond").appendChild(b); });
let lastRes = {};
const cmp = new Set();
const cmpBtn = p => '<button class="mp' + (cmp.has(p.n) ? ' on' : '') + '" data-a="cmp" data-n="' + esc(p.n) + '">' + (cmp.has(p.n) ? "✓ Dipilih" : "⚖ Bandingkan") + '</button>';
function cmpBar() { $("cmpt").textContent = "⚖ " + cmp.size + " laptop dipilih"; $("cmpbar").style.display = cmp.size ? "flex" : "none"; }
document.addEventListener("click", e => { const r = e.target.closest(".mrow"); if (r) r.parentElement.classList.toggle("open"); });
// ===== Akun (Supabase Auth), riwayat, dan report =====
let histData = [];
const tr = m => /Invalid login/i.test(m) ? "Email atau password salah." : /already registered/i.test(m) ? "Email sudah terdaftar. Silakan login." : /not confirmed/i.test(m) ? "Email belum dikonfirmasi. Cek kotak masuk emailmu." : /at least/i.test(m) ? "Password terlalu pendek (minimal 6 karakter)." : m;
const needSb = () => sb ? null : '<p class="hint">Supabase belum dikonfigurasi. Isi <b>SUPABASE_URL</b> dan <b>SUPABASE_ANON_KEY</b> di bagian atas script.</p>';
async function doAuth(reg) {
  const email = $("au").value.trim(), pw = $("ap").value, err = m => { $("ae").textContent = m; };
  if (!/^\S+@\S+\.\S+$/.test(email)) { err("Format email tidak valid."); return; }
  const uname = reg ? $("an").value.trim() : "";
  if (reg && !/^[A-Za-z0-9_]{3,20}$/.test(uname)) { err("Username 3-20 karakter: huruf, angka, atau garis bawah (_)."); return; }
  if (pw.length < 6) { err("Password minimal 6 karakter."); return; }
  const b = $("authgo"); b.disabled = true; b.textContent = "Memproses...";
  const r = reg ? await sb.auth.signUp({ email, password: pw, options: { data: { username: uname } } }) : await sb.auth.signInWithPassword({ email, password: pw });
  b.disabled = false; b.textContent = reg ? "Daftar" : "Masuk";
  if (r.error) { err(tr(r.error.message)); return; }
  if (reg && r.data && r.data.user && Array.isArray(r.data.user.identities) && r.data.user.identities.length === 0) { err("Email ini sudah terdaftar. Silakan masuk, atau pakai Lupa password kalau lupa."); return; }
  if (reg && !r.data.session) { modal('<h2>Cek emailmu 📧</h2><p>Kami mengirim link konfirmasi ke <b>' + esc(email) + '</b>. Klik link tersebut, lalu masuk.</p>'); return; }
  closeM();
}
async function saveHist(mn, mx, keys, hasil) {
  const out = $("out");
  if (skipSave) return;
  if (!me) { out.insertAdjacentHTML("beforeend", '<div class="hint">🔒 Kamu masuk sebagai Guest. <button class="link" data-a="login">Login</button> agar pencarian tersimpan di riwayat.</div>'); return; }
  if (skipSave) return;
  const { error } = await sb.from("riwayat").insert({ kondisi: kond, harga_min: mn === "" ? null : +mn, harga_max: mx === "" ? null : +mx, kebutuhan: keys, hasil_teratas: hasil.slice(0, 3).map(x => x.p.n + " (" + x.pct + "%)") });
  out.insertAdjacentHTML("beforeend", error ? '<div class="hint">⚠ Riwayat gagal disimpan: ' + esc(error.message) + '</div>' : '<div class="hint">✅ Pencarian ini disimpan ke riwayatmu.</div>');
}
async function histView() {
  if (!me) { modal('<h2>Riwayat pencarian</h2><p>Riwayat hanya tersedia untuk akun yang sudah login. Kamu sedang memakai akun Guest.</p><button class="btn" data-a="login">Masuk / Daftar</button>'); return; }
  modal('<h2>Riwayat pencarian</h2><p class="hint">Memuat...</p>');
  const { data, error } = await sb.from("riwayat").select("*").order("dibuat_pada", { ascending: false }).limit(30);
  if (error) { modal('<h2>Riwayat pencarian</h2><p class="err">' + esc(error.message) + '</p>'); return; }
  histData = data;
  if (!data.length) { modal('<h2>Riwayat pencarian</h2><p class="hint">Belum ada pencarian. Coba cari laptop dulu.</p>'); return; }
  modal('<h2>Riwayat pencarian</h2>' + data.map((x, i) => '<div class="hi"><b>' + new Date(x.dibuat_pada).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }) + '</b><br>Harga (' + (x.kondisi === "bekas" ? "bekas" : "baru") + '): ' + esc(hargaTxt(x.harga_min, x.harga_max)) + '<br>Kebutuhan: ' + x.kebutuhan.map(k => esc(NEEDS[k] ? NEEDS[k].l : k)).join(", ") + '<br>Hasil teratas: ' + x.hasil_teratas.map(esc).join("; ") + '<br><button class="link" data-a="rerun" data-i="' + i + '">Cari lagi</button> · <button class="link" data-a="delone" data-i="' + i + '">Hapus</button></div>').join("") + '<button class="chip" data-a="delall">Hapus semua riwayat</button>');
}
function repView() {
  modal('<h2>Report</h2><p class="hint">Laporkan data laptop yang salah, bug, atau beri saran.</p><label>Jenis laporan</label><select id="rt"><option>Data laptop salah (harga/spesifikasi)</option><option>Bug atau masalah tampilan</option><option>Saran fitur</option><option>Lainnya</option></select><label>Pesan</label><textarea id="rm" rows="4" maxlength="500"></textarea><div class="err" id="re"></div><button class="btn" data-a="sendrep">Kirim laporan</button>');
}
function paintAv(el) { el.textContent = ""; if (mePhoto) { const i = document.createElement("img"); i.src = mePhoto; i.alt = ""; i.referrerPolicy = "no-referrer"; i.className = "h-full w-full object-cover"; el.appendChild(i); } else el.textContent = (meName || "G")[0].toUpperCase(); }
function head() { paintAv($("av")); paintAv($("av2")); $("pbtn").title = meName || "Guest"; $("dname").textContent = meName || "Guest"; $("dsub").textContent = me || "Belum login"; }
function authView(reg) {
  if (!sb) { modal('<h2>' + (reg ? "Daftar" : "Masuk") + '</h2>' + needSb()); return; }
  modal('<h2>' + (reg ? "Daftar akun baru" : "Masuk") + '</h2>' + (reg ? '<label>Username</label><input id="an" type="text" maxlength="20" autocomplete="username" placeholder="contoh: inggil_01">' + '<div class="hint" style="margin-top:0">Username: 3-20 karakter, hanya huruf, angka, atau garis bawah (_).</div>' : '') + '<label>Email</label><input id="au" type="email" autocomplete="email"><label>Password</label><input id="ap" type="password" autocomplete="' + (reg ? "new-password" : "current-password") + '">' + (reg ? '<div class="hint" style="margin-top:0">Password: minimal 6 karakter.</div>' : '') + '<div class="err" id="ae"></div><button class="btn" id="authgo" data-a="' + (reg ? "doreg" : "dologin") + '">' + (reg ? "Daftar" : "Masuk") + '</button><p class="hint">' + (reg ? 'Sudah punya akun? <button class="link" data-a="login">Masuk</button>' : '<button class="link" data-a="forgot">Lupa password?</button><br>Belum punya akun? <button class="link" data-a="reg">Daftar</button>') + '</p>');
}
function forgotView() {
  if (!sb) { modal('<h2>Lupa password</h2>' + needSb()); return; }
  modal('<h2>Lupa password</h2><p class="hint" style="margin-top:0">Masukkan emailmu. Kami kirim link untuk membuat password baru.</p><label>Email</label><input id="fe" type="email" autocomplete="email"><div class="err" id="fm"></div><button class="btn" data-a="doforgot">Kirim link reset</button><p class="hint"><button class="link" data-a="login">Kembali ke Masuk</button></p>');
}
function newPwView() {
  modal('<h2>Buat password baru</h2><label>Password baru</label><input id="np" type="password" autocomplete="new-password"><label>Ulangi password</label><input id="np2" type="password" autocomplete="new-password"><div class="err" id="nm"></div><button class="btn" data-a="donewpw">Simpan password</button>');
}
async function act(a, el) {
  if (a === "login") authView(false);
  else if (a === "reg") authView(true);
  else if (a === "hist") histView();
  else if (a === "report") repView();
  else if (a === "dologin" || a === "doreg") doAuth(a === "doreg");
  else if (a === "forgot") forgotView();
  else if (a === "doforgot") {
    const email = $("fe").value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { $("fm").textContent = "Format email tidak valid."; return; }
    el.disabled = true; el.textContent = "Mengirim...";
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    if (error) { el.disabled = false; el.textContent = "Kirim link reset"; $("fm").textContent = /rate|seconds/i.test(error.message) ? "Terlalu sering meminta. Coba lagi beberapa saat lagi." : tr(error.message); return; }
    modal('<h2>Cek emailmu 📧</h2><p>Jika <b>' + esc(email) + '</b> terdaftar, link untuk membuat password baru sudah dikirim. Cek juga folder Spam.</p>');
  }
  else if (a === "donewpw") {
    const p = $("np").value, er = $("nm");
    if (p.length < 6) { er.textContent = "Password minimal 6 karakter."; return; }
    if (p !== $("np2").value) { er.textContent = "Kedua password tidak sama."; return; }
    el.disabled = true; el.textContent = "Menyimpan...";
    const { error } = await sb.auth.updateUser({ password: p });
    if (error) { el.disabled = false; el.textContent = "Simpan password"; er.textContent = /different/i.test(error.message) ? "Password baru harus berbeda dari yang lama." : tr(error.message); return; }
    history.replaceState(null, "", location.pathname);
    modal('<h2>Password berhasil diubah ✅</h2><p>Kamu sudah masuk dengan password baru.</p>');
  }
  else if (a === "out") { if (sb) await sb.auth.signOut(); me = meName = mePhoto = null; head(); menu(); $("out").innerHTML = ""; }
  else if (a === "sendrep") {
    const m = $("rm").value.trim(), jenis = $("rt").value, er = $("re");
    if (m.length < 5) { er.textContent = "Tulis pesan minimal 5 karakter."; return; }
    el.disabled = true; el.textContent = "Mengirim...";
    let dbOk = false, mailOk = false, dbErr = "";
    if (sb) { const { error } = await sb.from("report").insert({ jenis, pesan: m }); dbOk = !error; if (error) dbErr = error.message; }
    if (typeof WEB3FORMS_KEY !== "undefined" && !String(WEB3FORMS_KEY).startsWith("ISI_")) {
      try { const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: "[CariLaptop] " + jenis, from_name: meName || "Guest", message: "Pengirim: " + (me || "Guest") + "\nJenis: " + jenis + "\n\n" + m }) }); mailOk = r.ok; } catch (e) { }
    }
    el.disabled = false; el.textContent = "Kirim laporan";
    if (!dbOk && !mailOk) { er.textContent = dbErr || "Laporan gagal terkirim. Coba lagi."; return; }
    modal('<h2>Terima kasih 🙏</h2><p>Laporanmu sudah terkirim.</p>');
  }
  else if (a === "rerun") {
    const x = histData[+el.dataset.i]; if (!x) return; closeM();
    setKond(x.kondisi || "baru"); $("min").value = jtToInput(x.harga_min); $("max").value = jtToInput(x.harga_max); selN = new Set(x.kebutuhan); paint(); skipSave = true; $("go").click(); skipSave = false;
  }
  else if (a === "delone") { const x = histData[+el.dataset.i]; if (!x) return; await sb.from("riwayat").delete().eq("id", x.id); histView(); }
  else if (a === "delall") { await sb.from("riwayat").delete().gt("id", 0); histView(); }
  else if (a === "cmp") {
    const n = el.dataset.n; if (cmp.has(n)) cmp.delete(n); else { if (cmp.size >= 3) { $("cmpt").textContent = "Maksimal 3 laptop"; setTimeout(cmpBar, 1500); return; } cmp.add(n); }
    document.querySelectorAll('[data-a="cmp"]').forEach(b => { const on = cmp.has(b.dataset.n); b.classList.toggle("on", on); b.textContent = on ? "✓ Dipilih" : "⚖ Bandingkan"; }); cmpBar();
  }
  else if (a === "wish") wishView();
  else if (a === "cmpsaved") savedCmpView();
  else if (a === "fav") {
    const n = el.dataset.n;
    if (!me) { needLogin("Login untuk menyimpan laptop ke wishlist."); return; }
    const had = favSet.has(n);
    const r = had ? await sb.from("favorit").delete().eq("nama_laptop", n) : await sb.from("favorit").insert({ nama_laptop: n });
    if (r.error && !/duplicate/i.test(r.error.message)) { modal('<h2>Gagal menyimpan</h2><p class="err">' + esc(r.error.message) + '</p>'); return; }
    if (had) favSet.delete(n); else favSet.add(n);
    refreshFavBtns();
  }
  else if (a === "favdel") { await sb.from("favorit").delete().eq("nama_laptop", el.dataset.n); favSet.delete(el.dataset.n); refreshFavBtns(); wishView(); }
  else if (a === "cmpsave") {
    if (!me) { needLogin("Login untuk menyimpan perbandingan."); return; }
    const nama = ($("cn").value.trim() || "Perbandingan " + new Date().toLocaleDateString("id-ID")).slice(0, 60);
    const { error } = await sb.from("perbandingan").insert({ nama, laptop: [...cmp] });
    $("cmsg").textContent = error ? error.message : "✅ Tersimpan. Buka lewat menu profil > Perbandingan tersimpan.";
  }
  else if (a === "cmpopen") { const x = cmpSaved[+el.dataset.i]; if (!x) return; cmp.clear(); x.laptop.forEach(n => { if (LAPTOPS.some(l => l.n === n)) cmp.add(n); }); syncCmpBtns(); cmpBar(); cmpView(); }
  else if (a === "cmpdel") { const x = cmpSaved[+el.dataset.i]; if (!x) return; await sb.from("perbandingan").delete().eq("id", x.id); savedCmpView(); }
  else if (a === "cmpgo") cmpView();
  else if (a === "cmpclr") { cmp.clear(); document.querySelectorAll('[data-a="cmp"]').forEach(b => { b.classList.remove("on"); b.textContent = "⚖ Bandingkan"; }); cmpBar(); }
}
if (sb) sb.auth.onAuthStateChange((_e, session) => {
  if (_e === "PASSWORD_RECOVERY") setTimeout(newPwView, 0);
  const u = session && session.user, md = (u && u.user_metadata) || {};
  me = u ? u.email : null;
  meName = u ? (md.username || md.full_name || md.name || (u.email || "").split("@")[0]) : null;
  mePhoto = u ? (md.avatar_url || md.picture || null) : null;
  head(); menu(); setTimeout(loadFavs, 0);
});
[["semua", "Semua OS"], ["windows", "🪟 Windows"], ["mac", "🍎 macOS"]].forEach(([k, l]) => { const b = document.createElement("button"); b.className = "chip" + (k === osPref ? " on" : ""); b.textContent = l; b.dataset.k = k; b.onclick = () => setOs(k); $("osc").appendChild(b); });

// ===== Format Rupiah otomatis pada kolom harga =====
["min", "max"].forEach(id => $(id).addEventListener("input", e => { const d = e.target.value.replace(/\D/g, ""); e.target.value = d ? Number(d).toLocaleString("id-ID") : ""; }));
// ===== Tombol naik/turun harga (kelipatan Rp 500.000, tahan untuk mengulang) =====
const PRICE_STEP = 500000;
function stepPrice(id, dir) { const el = $(id), cur = Number(el.value.replace(/\D/g, "")) || 0, next = Math.max(0, cur + dir * PRICE_STEP); el.value = (dir < 0 && next === 0) ? "" : next.toLocaleString("id-ID"); el.dispatchEvent(new Event("input")); }
let holdT;
document.querySelectorAll("[data-step]").forEach(b => {
  const go = () => stepPrice(b.dataset.step, +b.dataset.d), stop = () => { clearTimeout(holdT); clearInterval(holdT); };
  b.addEventListener("pointerdown", e => { e.preventDefault(); go(); holdT = setTimeout(() => { holdT = setInterval(go, 90); }, 400); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, stop));
});
["min", "max"].forEach(id => $(id).addEventListener("keydown", e => { if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); stepPrice(id, e.key === "ArrowUp" ? 1 : -1); } }));
function setOs(k) { osPref = k;[...$("osc").children].forEach(c => c.classList.toggle("on", c.dataset.k === k)); }
function syncCmpBtns() { document.querySelectorAll('[data-a="cmp"]').forEach(b => { const on = cmp.has(b.dataset.n); b.classList.toggle("on", on); b.textContent = on ? "\u2713 Dipilih" : "\u2696 Bandingkan"; }); }
// ===== Wishlist & perbandingan tersimpan =====
let favSet = new Set(), cmpSaved = [];
const favBtn = p => { const on = favSet.has(p.n); return '<button class="mp' + (on ? ' on' : '') + '" data-a="fav" data-n="' + esc(p.n) + '">' + (on ? "\u2764\ufe0f Disimpan" : "🤍 Wishlist") + '</button>'; };
function refreshFavBtns() { document.querySelectorAll('[data-a="fav"]').forEach(b => { const on = favSet.has(b.dataset.n); b.classList.toggle("on", on); b.textContent = on ? "\u2764\ufe0f Disimpan" : "🤍 Wishlist"; }); }
async function loadFavs() {
  if (!sb || !me) { favSet = new Set(); refreshFavBtns(); return; }
  const { data } = await sb.from("favorit").select("nama_laptop");
  favSet = new Set((data || []).map(x => x.nama_laptop)); refreshFavBtns();
}
function needLogin(msg) { modal('<h2>Login dulu ya</h2><p>' + msg + '</p><button class="btn" data-a="login">Masuk / Daftar</button>'); }
async function wishView() {
  if (!me) { needLogin("Wishlist tersimpan di akunmu, jadi bisa dibuka dari perangkat mana pun."); return; }
  modal('<h2>\u2764\ufe0f Wishlist</h2><p class="hint">Memuat...</p>');
  const { data, error } = await sb.from("favorit").select("nama_laptop").order("dibuat_pada", { ascending: false });
  if (error) { modal('<h2>\u2764\ufe0f Wishlist</h2><p class="err">' + esc(error.message) + '</p>'); return; }
  if (!data.length) { modal('<h2>\u2764\ufe0f Wishlist</h2><p class="hint">Belum ada laptop. Tekan tombol 🤍 Wishlist pada hasil rekomendasi.</p>'); return; }
  modal('<h2>\u2764\ufe0f Wishlist (' + data.length + ')</h2>' + data.map(x => {
    const p = LAPTOPS.find(l => l.n === x.nama_laptop);
    return '<div class="hi"><b>' + esc(x.nama_laptop) + '</b>' + (p ? '<br>' + (kond === "bekas" ? "Estimasi bekas " : "") + rp(ph(p)) + ' \u00b7 ' + esc(p.spek) + links(p) : '<br><span class="meta">Data laptop ini sudah tidak tersedia.</span>') + '<br><button class="link" data-a="favdel" data-n="' + esc(x.nama_laptop) + '">Hapus dari wishlist</button></div>';
  }).join(""));
}
async function savedCmpView() {
  if (!me) { needLogin("Perbandingan tersimpan di akunmu, jadi bisa dibuka dari perangkat mana pun."); return; }
  modal('<h2>\u2696 Perbandingan tersimpan</h2><p class="hint">Memuat...</p>');
  const { data, error } = await sb.from("perbandingan").select("*").order("dibuat_pada", { ascending: false });
  if (error) { modal('<h2>\u2696 Perbandingan tersimpan</h2><p class="err">' + esc(error.message) + '</p>'); return; }
  cmpSaved = data;
  if (!data.length) { modal('<h2>\u2696 Perbandingan tersimpan</h2><p class="hint">Belum ada. Pilih 2 sampai 3 laptop, buka perbandingannya, lalu tekan Simpan.</p>'); return; }
  modal('<h2>\u2696 Perbandingan tersimpan</h2>' + data.map((x, i) => '<div class="hi"><b>' + esc(x.nama) + '</b><br>' + x.laptop.map(esc).join(" vs ") + '<br><button class="link" data-a="cmpopen" data-i="' + i + '">Buka</button> \u00b7 <button class="link" data-a="cmpdel" data-i="' + i + '">Hapus</button></div>').join(""));
}
function cmpView() {
  const ps = [...cmp].map(n => LAPTOPS.find(p => p.n === n)).filter(Boolean);
  if (ps.length < 2) { $("cmpt").textContent = "Pilih minimal 2 laptop"; setTimeout(cmpBar, 1500); return; }
  const row = (l, vals, fmt, hi) => { const m = hi ? Math.max(...vals) : Math.min(...vals); return '<tr><th>' + l + '</th>' + vals.map(v => '<td class="' + (v === m ? 'font-bold text-emerald-600 dark:text-emerald-400' : '') + '">' + fmt(v) + '</td>').join("") + '</tr>'; };
  let h = '<h2>\u2696 Perbandingan laptop</h2><div class="tblw"><table><tr><th></th>' + ps.map(p => '<th style="color:inherit">' + esc(p.n) + '</th>').join("") + '</tr>';
  h += row("Kecocokan", ps.map(p => lastRes[p.n] || 0), v => v ? v + "%" : "-", true);
  h += row("Harga (" + kond + ")", ps.map(p => ph(p)), v => rp(v), false);
  Object.entries(LABEL).forEach(([s, l]) => { h += row(l, ps.map(p => p[s]), v => v + "/10", true); });
  h += '<tr><th>Spesifikasi</th>' + ps.map(p => '<td style="white-space:normal;min-width:11rem">' + esc(p.spek) + '</td>').join("") + '</tr>';
  h += '<tr><th>Link</th>' + ps.map(p => '<td style="white-space:normal;min-width:11rem">' + links(p) + '</td>').join("") + '</tr></table></div><p class="hint">Angka hijau tebal = terbaik pada baris itu.</p>';
  h += '<div class="mt-4 flex flex-wrap gap-2 items-center"><input id="cn" type="text" maxlength="60" placeholder="Nama perbandingan (opsional)" style="max-width:16rem;margin:0"><button class="btn" style="margin:0" data-a="cmpsave">💾 Simpan</button></div><div class="hint" id="cmsg"></div>';
  modal(h, "56rem");
}
function menu() {
  $("menu").innerHTML = '<button data-a="wish">\u2764\ufe0f Wishlist</button><button data-a="cmpsaved">\u2696 Perbandingan tersimpan</button><button data-a="hist">🕘 Riwayat rekomendasi</button><button data-a="report">🚩 Report</button>' + (me ? '<button class="danger" data-a="out">🚪 Keluar</button>' : '');
  $("authbtn").style.display = me ? "none" : "";
}
head(); menu();
// ===== Isian form bertahan saat refresh (hilang saat tab ditutup) =====
const SS_KEY = "carilaptop_state";
(function restore() {
  let st = null; try { st = JSON.parse(sessionStorage.getItem(SS_KEY) || "null"); } catch (e) { }
  if (!st) return;
  setKond(st.kond || "baru"); setOs(st.osPref || "semua");
  $("min").value = st.min || ""; $("max").value = st.max || "";
  selN = new Set(st.needs || []); paint();
  (st.cmp || []).forEach(n => cmp.add(n)); cmpBar();
  if (st.searched && selN.size) { skipSave = true; $("go").click(); skipSave = false; setTimeout(() => scrollTo({ top: st.y || 0, behavior: "instant" }), 80); }
})();
function saveState() { try { sessionStorage.setItem(SS_KEY, JSON.stringify({ kond, osPref, min: $("min").value, max: $("max").value, needs: [...selN], cmp: [...cmp], searched: $("out").innerHTML.trim() !== "", y: scrollY })); } catch (e) { } }
["click", "input", "scroll"].forEach(ev => addEventListener(ev, () => setTimeout(saveState, 0), { passive: true }));