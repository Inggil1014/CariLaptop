const configured = !SUPABASE_URL.startsWith("ISI_");
const sb = (configured && window.supabase) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
// Data laptop nyata (model & prosesor sesuai lini produk resmi). HARGA = ESTIMASI kisaran pasar Indonesia (juta Rp), cek ulang sebelum membeli.
// Skor 1-10: cpu, gpu, ram (8GB=4, 16GB=7, 24GB=8, 32GB=9, 48GB+=10), bat, ringan, layar. Nilai per harga dihitung otomatis.
const L = (n, h, cpu, gpu, ram, bat, ringan, layar, spek) => ({ n, h, cpu, gpu, ram, bat, ringan, layar, spek });
const LAPTOPS = [
  // === 3,5 jt – 7,9 jt (Entry-level, Pelajar & Office) ===
  L("Axioo MyBook Hype 1", 3.6, 2, 1, 4, 6, 8, 4, "Celeron N4020 · 8GB · 256GB SSD · 14\" HD"),
  L("Advan Soulmate Plus", 3.9, 3, 1, 4, 6, 7, 4, "Ryzen 5 3500U · 8GB · 256GB SSD · 14\" HD"),
  L("Zyrex Sky 232 Mini", 4.2, 2, 1, 4, 6, 8, 4, "Celeron N4020 · 8GB · 256GB SSD · 14\" FHD"),
  L("Axioo MyBook Hype 3", 4.5, 3, 1, 4, 6, 7, 4, "Core i3-1005G1 · 8GB · 256GB SSD · 14\" FHD"),
  L("ASUS Vivobook Go 14 (E1404GA)", 4.8, 3, 1, 4, 7, 8, 4, "Core i3-N305 · 8GB · 256GB SSD · 14\" FHD"),
  L("Advan Workpro Lite", 4.9, 4, 1, 4, 6, 7, 4, "Core i3-1220P · 8GB · 256GB SSD · 14\" FHD"),
  L("Lenovo IdeaPad 1 14AMN7", 5.2, 4, 2, 4, 6, 7, 4, "Ryzen 3 7320U · 8GB · 256GB SSD · 14\" FHD"),
  L("Acer Aspire Lite 14 (AL14-31P)", 5.3, 3, 1, 4, 7, 8, 5, "Core i3-N300 · 8GB · 512GB SSD · 14\" WUXGA"),
  L("Acer Aspire 3 (A315-24P)", 5.5, 4, 2, 4, 6, 5, 4, "Ryzen 3 7320U · 8GB · 512GB SSD · 15,6\" FHD"),
  L("Infinix Inbook X2 Gen 11", 5.6, 4, 2, 4, 7, 8, 5, "Core i3-1115G4 · 8GB · 256GB SSD · 14\" FHD IPS"),
  L("HP 14s-dq5115TU", 5.8, 4, 2, 4, 6, 7, 4, "Core i3-1215U · 8GB · 512GB SSD · 14\" FHD"),
  L("Axioo MyBook Hype 5 AMD", 5.9, 5, 2, 4, 6, 7, 5, "Ryzen 5 5500U · 8GB · 256GB SSD · 14\" FHD IPS"),
  L("ASUS Vivobook 14 (X1404ZA)", 6.3, 4, 2, 4, 6, 7, 5, "Core i3-1215U · 8GB · 512GB SSD · 14\" FHD"),
  L("ASUS Vivobook Go 14 (E1404FA)", 6.5, 5, 2, 4, 7, 8, 5, "Ryzen 5 7520U · 8GB · 512GB SSD · 14\" FHD"),
  L("Advan Workplus", 6.9, 7, 3, 7, 6, 7, 5, "Ryzen 5 6600H · 16GB · 512GB SSD · 14\" FHD IPS"),
  L("Lenovo V14 G4 IRU", 7.1, 5, 2, 4, 6, 7, 4, "Core i5-1335U · 8GB · 512GB SSD · 14\" FHD"),
  L("MSI Modern 14 (C12MO)", 7.3, 6, 2, 4, 6, 8, 5, "Core i5-1235U · 8GB · 512GB SSD · 14\" FHD IPS"),
  L("HP 14-em0015AU", 7.5, 6, 2, 7, 6, 7, 5, "Ryzen 5 7520U · 16GB · 512GB SSD · 14\" FHD"),
  L("Dell Inspiron 15 3520", 7.6, 5, 2, 4, 5, 5, 5, "Core i5-1235U · 8GB · 512GB SSD · 15,6\" FHD 120Hz"),
  L("ASUS Vivobook 15 (X1504VA)", 7.8, 6, 2, 4, 6, 6, 5, "Core i5-1335U · 8GB · 512GB SSD · 15,6\" FHD"),

  // === 8 jt – 15,9 jt (Mid-range Produktivitas & Gaming Entry) ===
  L("Infinix Inbook Air Pro+", 8.2, 6, 2, 7, 7, 9, 8, "Core i5-1334U · 16GB · 512GB SSD · 14\" OLED 2,8K"),
  L("Lenovo IdeaPad Slim 3 15IAH8", 8.5, 7, 2, 7, 5, 5, 5, "Core i5-12450H · 16GB · 512GB SSD · 15,6\" FHD"),
  L("Acer Aspire 5 Spin 14", 9.0, 6, 2, 7, 7, 7, 6, "Core i5-1335U · 16GB · 512GB SSD · 14\" WUXGA Touch"),
  L("ASUS Vivobook 14 OLED (A1405VA)", 9.4, 7, 2, 7, 6, 7, 8, "Core i5-13500H · 16GB · 512GB SSD · 14\" OLED 2,8K"),
  L("Axioo Pongo 725", 9.5, 7, 4, 7, 3, 4, 6, "Core i7-12650H · RTX 2050 4GB · 16GB · 512GB SSD · 144Hz"),
  L("Lenovo IdeaPad Slim 5 14ABR8", 9.8, 7, 3, 7, 7, 7, 6, "Ryzen 7 7730U · 16GB · 512GB SSD · 14\" WUXGA"),
  L("MSI Thin 15 (B12UC)", 10.0, 7, 5, 4, 3, 4, 5, "Core i5-12450H · RTX 3050 4GB · 8GB · 512GB SSD"),
  L("HP Pavilion 14-dv2004TX", 10.2, 6, 3, 7, 6, 8, 6, "Core i5-1235U · MX550 · 16GB · 512GB SSD · 14\" FHD"),
  L("ASUS TUF Gaming A15 (FA506NF)", 10.5, 7, 4, 7, 4, 3, 6, "Ryzen 5 7535HS · RTX 2050 4GB · 16GB · 512GB SSD · 144Hz"),
  L("HP Victus 15 (fb1013AX)", 11.0, 7, 4, 7, 4, 3, 6, "Ryzen 5 7535HS · RTX 2050 4GB · 16GB · 512GB SSD · 144Hz"),
  L("Acer Nitro V 15 (ANV15-41)", 11.5, 7, 5, 7, 3, 3, 6, "Ryzen 5 6600H · RTX 3050 6GB · 16GB · 512GB SSD · 144Hz"),
  L("HP Pavilion Aero 13 (be2002AU)", 12.2, 7, 3, 7, 8, 10, 7, "Ryzen 5 7535U · 16GB · 512GB SSD · 13,3\" WUXGA · <1 kg"),
  L("MacBook Air 13 M2", 12.8, 8, 4, 7, 10, 9, 8, "Apple M2 · 16GB · 256GB SSD · 13,6\" Liquid Retina"),
  L("Lenovo ThinkPad E14 Gen 5", 13.0, 6, 2, 7, 7, 7, 5, "Core i5-1335U · 16GB · 512GB SSD · 14\" WUXGA"),
  L("Lenovo LOQ 15 (15IAX9)", 13.5, 7, 5, 7, 3, 3, 6, "Core i5-12450HX · RTX 3050 6GB · 16GB · 512GB SSD · 144Hz"),
  L("ASUS TUF Gaming F15 (FX507ZC4)", 13.8, 7, 5, 7, 4, 3, 6, "Core i5-12500H · RTX 3050 4GB · 16GB · 512GB SSD · 144Hz"),
  L("MSI Cyborg 15 (A13VE)", 14.2, 8, 6, 7, 4, 4, 6, "Core i7-13620H · RTX 4050 6GB · 16GB · 512GB SSD · 144Hz"),
  L("Acer Swift Go 14 (SFG14-73)", 14.5, 8, 3, 7, 7, 8, 9, "Core Ultra 7 155H · 16GB · 512GB SSD · 14\" OLED 2,8K"),
  L("MacBook Air 13 M3", 15.2, 8, 5, 7, 10, 9, 8, "Apple M3 · 16GB · 256GB SSD · 13,6\" Liquid Retina"),
  L("Axioo Pongo 760 V2", 15.5, 8, 7, 7, 3, 4, 6, "Core i7-13620H · RTX 4060 8GB · 16GB · 512GB SSD · 144Hz"),

  // === 16 jt – 29,9 jt (Upper Mid-range, Ultrabook & Gaming Menengah) ===
  L("Lenovo LOQ 15 (15ARP9)", 16.2, 8, 7, 7, 4, 3, 6, "Ryzen 7 7435HS · RTX 4060 8GB · 16GB · 512GB SSD · 144Hz"),
  L("HP Victus 16 (r0089TX)", 16.8, 8, 6, 7, 4, 3, 7, "Core i5-13500HX · RTX 4050 6GB · 16GB · 512GB SSD · 144Hz"),
  L("MacBook Air 13 M4", 17.5, 9, 5, 7, 10, 9, 8, "Apple M4 · 16GB · 256GB SSD · 13,6\" Liquid Retina"),
  L("ASUS TUF Gaming A15 (FA507NV)", 18.2, 8, 7, 7, 5, 3, 7, "Ryzen 7 7735HS · RTX 4060 8GB · 16GB · 512GB SSD · 144Hz"),
  L("ASUS Vivobook Pro 15 OLED (K6502VU)", 19.0, 9, 6, 7, 4, 4, 9, "Core i9-13900H · RTX 4050 6GB · 16GB · 1TB SSD · OLED"),
  L("ASUS Zenbook 14 OLED (UX3405MA)", 19.5, 8, 3, 7, 7, 9, 9, "Core Ultra 7 155H · 16GB · 1TB SSD · 14\" OLED 3K"),
  L("MSI Katana 15 (B13VFK)", 20.5, 8, 7, 7, 3, 3, 6, "Core i7-13620H · RTX 4060 8GB · 16GB · 1TB SSD · 144Hz"),
  L("LG gram 14 (14Z90S)", 21.0, 8, 3, 7, 8, 10, 7, "Core Ultra 7 155H · 16GB · 512GB SSD · 14\" WUXGA · ~1 kg"),
  L("MacBook Air 15 M4", 21.5, 9, 5, 7, 10, 8, 8, "Apple M4 · 16GB · 256GB SSD · 15,3\" Liquid Retina"),
  L("Lenovo Legion Slim 5 (16APH8)", 22.0, 8, 7, 7, 4, 4, 8, "Ryzen 7 7840HS · RTX 4060 8GB · 16GB · 16\" WQXGA 165Hz"),
  L("HP OMEN 16 (wf0031TX)", 23.0, 9, 7, 7, 4, 3, 7, "Core i7-13700HX · RTX 4060 8GB · 16GB · 1TB SSD · 165Hz"),
  L("Lenovo Yoga Slim 7i Aura Edition (15ILL9)", 24.0, 8, 4, 9, 9, 8, 9, "Core Ultra 7 258V · 32GB · 1TB SSD · 15,3\" OLED"),
  L("Acer Predator Helios Neo 16 (PHN16-71)", 24.5, 9, 7, 7, 3, 2, 7, "Core i7-13700HX · RTX 4060 8GB · 16GB · 165Hz"),
  L("Dell XPS 13 (9340)", 25.5, 8, 3, 7, 8, 9, 9, "Core Ultra 7 155H · 16GB · 512GB SSD · 13,4\" OLED 3K"),
  L("ASUS ROG Strix G16 (G614JV)", 26.0, 9, 7, 7, 3, 2, 8, "Core i7-13650HX · RTX 4060 8GB · 16GB · 165Hz"),
  L("ASUS ROG Zephyrus G14 (GA403UV)", 27.5, 8, 7, 7, 7, 8, 9, "Ryzen 9 8945HS · RTX 4060 8GB · 16GB · 14\" OLED 3K 120Hz"),
  L("MacBook Pro 14 M4", 28.0, 9, 6, 7, 10, 6, 10, "Apple M4 · 16GB · 512GB SSD · 14,2\" Liquid Retina XDR"),
  L("MSI Stealth 14 AI Studio (A1VFG)", 29.0, 8, 7, 7, 6, 7, 9, "Core Ultra 7 155H · RTX 4060 8GB · 16GB · 1TB SSD · 14\" OLED"),

  // === 30 jt – 69,9 jt (Flagship, Creator Pro & High-End Gaming) ===
  L("ASUS Zenbook S 14 (UX5406SA)", 33.0, 8, 4, 9, 9, 10, 9, "Core Ultra 7 258V · 32GB · 1TB SSD · 14\" OLED 3K · ~1,2 kg"),
  L("Lenovo ThinkPad X1 Carbon Gen 12", 34.0, 7, 3, 9, 8, 10, 8, "Core Ultra 7 155U · 32GB · 1TB SSD · 14\" OLED 2,8K · ~1,1 kg"),
  L("ASUS Zenbook DUO (UX8406MA)", 35.0, 8, 4, 9, 7, 7, 10, "Core Ultra 9 185H · 32GB · 1TB SSD · Dual 14\" OLED 3K"),
  L("MacBook Pro 14 M4 Pro", 36.0, 10, 8, 8, 9, 6, 10, "Apple M4 Pro · 24GB · 512GB SSD · 14,2\" Liquid Retina XDR"),
  L("Lenovo Yoga Pro 9i 16 (16IMH9)", 38.0, 8, 7, 9, 6, 3, 10, "Core Ultra 9 185H · RTX 4060 · 32GB · 1TB SSD · 16\" mini-LED 3,2K"),
  L("ASUS ProArt PX13 (HN7306WI)", 40.0, 8, 7, 9, 7, 8, 9, "Ryzen AI 9 HX 370 · RTX 4060 · 32GB · 1TB SSD · 13,3\" OLED 2-in-1"),
  L("Razer Blade 14 (2024)", 42.0, 9, 8, 9, 6, 7, 9, "Ryzen 9 8945HS · RTX 4070 8GB · 32GB · 1TB SSD · 14\" QHD+ 240Hz"),
  L("Dell XPS 16 (9640)", 44.0, 9, 8, 9, 6, 4, 10, "Core Ultra 9 185H · RTX 4070 · 32GB · 1TB SSD · 16,3\" OLED 4K"),
  L("MacBook Pro 16 M4 Pro", 46.0, 10, 8, 8, 9, 3, 10, "Apple M4 Pro · 24GB · 512GB SSD · 16,2\" Liquid Retina XDR"),
  L("ASUS ProArt P16 (H7606WI)", 47.0, 9, 8, 9, 6, 4, 10, "Ryzen AI 9 HX 370 · RTX 4070 · 32GB · 1TB SSD · 16\" OLED 4K"),
  L("Lenovo Legion Pro 7i Gen 9 (RTX 4080)", 50.0, 10, 9, 9, 3, 2, 9, "Core i9-14900HX · RTX 4080 12GB · 32GB · 1TB SSD · 16\" 240Hz"),
  L("ASUS ROG Zephyrus G16 (GU605MZ)", 53.0, 9, 9, 9, 6, 6, 10, "Core Ultra 9 185H · RTX 4080 12GB · 32GB · 2TB SSD · 16\" OLED 240Hz"),
  L("Acer Predator Helios 18 (PH18-72)", 56.0, 10, 9, 9, 3, 1, 9, "Core i9-14900HX · RTX 4080 12GB · 32GB · 2TB SSD · 18\" mini-LED"),
  L("MSI Raider GE78 HX (14VHG)", 58.0, 10, 9, 9, 3, 1, 9, "Core i9-14900HX · RTX 4080 12GB · 32GB · 2TB SSD · 17\" QHD+ 240Hz"),
  L("MacBook Pro 14 M4 Max", 60.0, 10, 10, 9, 9, 6, 10, "Apple M4 Max · 36GB · 1TB SSD · 14,2\" Liquid Retina XDR"),
  L("Lenovo ThinkPad P1 Gen 7 Workstation", 64.0, 9, 9, 10, 6, 6, 10, "Core Ultra 9 185H · RTX 3000 Ada · 64GB · 2TB SSD · 16\" OLED 4K"),
  L("Razer Blade 16 (RTX 4090)", 68.0, 10, 10, 9, 4, 3, 10, "Core i9-14900HX · RTX 4090 16GB · 32GB · 2TB SSD · 16\" OLED 240Hz"),

  // === 70 jt – 135 jt (Ultra-Flagship, Sultan Gaming & Mobile Workstation) ===
  L("MacBook Pro 16 M4 Max (48GB)", 72.0, 10, 10, 10, 9, 3, 10, "Apple M4 Max · 48GB · 1TB SSD · 16,2\" Liquid Retina XDR"),
  L("ASUS ROG Strix SCAR 18 (G834JYR)", 76.0, 10, 10, 10, 3, 1, 10, "Core i9-14900HX · RTX 4090 16GB · 64GB · 2TB SSD · 18\" Nebula HDR"),
  L("Alienware m18 R2 (RTX 4090)", 78.0, 10, 10, 10, 2, 1, 9, "Core i9-14900HX · RTX 4090 16GB · 64GB · 2TB SSD · 18\" QHD+ 165Hz"),
  L("Lenovo Legion 9i 16 (Liquid Cooled)", 82.0, 10, 10, 10, 3, 2, 10, "Core i9-14900HX · RTX 4090 16GB · 64GB · 2TB SSD · 16\" mini-LED 3,2K"),
  L("Razer Blade 18 (4K 200Hz)", 86.0, 10, 10, 10, 3, 1, 10, "Core i9-14900HX · RTX 4090 16GB · 64GB · 4TB SSD · 18\" 4K 200Hz"),
  L("MSI Titan 18 HX (A14VIG)", 92.0, 10, 10, 10, 2, 1, 10, "Core i9-14900HX · RTX 4090 16GB · 128GB · 4TB SSD · 18\" mini-LED 4K"),
  L("HP ZBook Fury 16 G11 Workstation", 96.0, 10, 10, 10, 4, 2, 10, "Core i9-14900HX · RTX 4000 Ada 12GB · 64GB ECC · 2TB SSD · 16\" 4K"),
  L("Lenovo ThinkPad P16 Gen 2 Workstation", 105.0, 10, 10, 10, 4, 2, 10, "Core i9-14900HX · RTX 5000 Ada 16GB · 128GB · 4TB SSD · 16\" OLED 4K"),
  L("Dell Precision 7680 Workstation", 112.0, 10, 10, 10, 4, 2, 10, "Core i9-13950HX · RTX 5000 Ada 16GB · 128GB · 4TB SSD · 16\" OLED UHD+"),
  L("MacBook Pro 16 M4 Max (128GB / 4TB)", 115.0, 10, 10, 10, 9, 3, 10, "Apple M4 Max · 128GB Unified · 4TB SSD · 16,2\" Liquid Retina XDR"),
  L("MSI Titan 18 HX Dragon Edition", 125.0, 10, 10, 10, 2, 1, 10, "Core Ultra 9 285HX · RTX 5090 24GB · 128GB · 6TB SSD · 18\" mini-LED 4K"),
  L("MacBook Pro 16 M4 Max Ultimate (128GB / 8TB)", 135.0, 10, 10, 10, 9, 3, 10, "Apple M4 Max · 128GB Unified · 8TB SSD · 16,2\" Liquid Retina XDR")
];
// Nilai per harga dihitung otomatis dari performa dibanding harga
function calcDerived() {
  const raw = LAPTOPS.map(p => ((p.cpu * 2 + p.gpu + p.ram) / 4) / Math.sqrt(p.h)); const m = Math.max(...raw);
  const minH = Math.min(...LAPTOPS.map(p => p.h)), maxH = Math.max(...LAPTOPS.map(p => p.h)), span = Math.log(maxH / minH) || 1;
  LAPTOPS.forEach((p, i) => { p.nilai = Math.max(1, Math.round(raw[i] / m * 10)); p.murah = Math.max(1, Math.min(10, Math.round(10 * (1 - Math.log(p.h / minH) / span)))); });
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
const IC = {
  cmp: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
  check: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  bm: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  bmFill: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  ext: '<svg class="ic" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>',
  hist: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  flag: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
  out: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  spark: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>',
  used: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/></svg>',
  osAll: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  win: '<svg class="ic" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5.5L10.8 4.4V11.5H3V5.5ZM11.8 4.2L21 3V11.5H11.8V4.2ZM3 12.5H10.8V19.6L3 18.5V12.5ZM11.8 12.5H21V21L11.8 19.8V12.5Z"/></svg>',
  mac: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.7 19.5c-.8 1.2-1.7 2.4-3 2.4-1.3 0-1.7-.8-3.2-.8-1.5 0-2 .8-3.2.8-1.3 0-2.3-1.3-3.1-2.5C4.5 17 3.2 12.4 4.9 9.4c.9-1.5 2.4-2.4 4.1-2.4 1.3 0 2.5.9 3.2.9.8 0 2.2-1.1 3.7-.9.6 0 2.4.3 3.6 1.9-.1.1-2.1 1.3-2.1 3.7 0 2.9 2.5 3.9 2.6 3.9-.1.1-.4 1.4-1.3 3ZM15.2 5.4c.7-.8 1.1-2 1-3.1-1 .1-2.1.7-2.8 1.5-.6.7-1.1 1.9-1 3 1.1.1 2.2-.5 2.8-1.4Z"/></svg>'
};
const MP = { baru: [["Shopee", "https://shopee.co.id/search?keyword="], ["Tokopedia", "https://www.tokopedia.com/search?q="], ["Blibli", "https://www.blibli.com/cari/"]], bekas: [["Shopee", "https://shopee.co.id/search?keyword="], ["Tokopedia", "https://www.tokopedia.com/search?q="], ["OLX", "https://www.olx.co.id/items/q-"], ["Facebook Marketplace", "https://www.facebook.com/marketplace/search/?query="]] };
const links = (p, c) => {
  const mpHtml = '<div class="mp-grp"><span class="meta mr-1">' + (kond === "bekas" ? "Cari bekas:" : "Beli di:") + '</span>' + MP[kond].map(([n, u]) => '<a class="mp" target="_blank" rel="noopener noreferrer" href="' + u + (n === "OLX" ? q(p).replace(/%20/g, "-") : q(p)) + '">' + n + IC.ext + '</a>').join("") + '</div>';
  if (!c) return '<div class="mt-2">' + mpHtml + '</div>';
  return '<div class="card-foot">' + mpHtml + '<div class="act-grp">' + cmpBtn(p) + favBtn(p) + '</div></div>';
};
const CHECK = '<details class="mb-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-sm"><summary class="cursor-pointer font-semibold">Checklist sebelum membeli laptop bekas</summary><ul class="list-disc pl-5 mt-2 space-y-1"><li>Baterai: di Windows jalankan <b>powercfg /batteryreport</b>; di MacBook cek jumlah siklus.</li><li>Layar: cek dead pixel, bercak, dan kebocoran cahaya di layar gelap.</li><li>Keyboard, touchpad, port, dan engsel: coba semuanya.</li><li>SSD: cek kesehatannya dengan CrystalDiskInfo.</li><li>Suhu dan kipas: beri beban berat sebentar, dengarkan suara kipas.</li><li>MacBook: pastikan sudah keluar dari iCloud dan tidak terkunci MDM.</li><li>Minta nota, cek garansi lewat nomor seri, dan utamakan COD agar bisa tes langsung.</li></ul></details>';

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
  if (!skipSave) { cmp.clear(); cmpBar(); }
  const keys = [...selN];
  const all = LAPTOPS.filter(p => osPref === "semua" || (osPref === "mac") === p.n.startsWith("MacBook")).map(p => ({ p, ...skor(p, keys) }));
  const inb = all.filter(x => ph(x.p) >= mn && ph(x.p) <= mx);
  const near = noMax ? [] : all.filter(x => ph(x.p) > mx && ph(x.p) <= mx * 1.12).map(x => ({ ...x, near: true }));
  const bestIn = Math.max(0, ...inb.map(x => x.pct));
  const hasil = [...inb, ...near].sort((a, b) => b.pct - a.pct);
  const note = x => {
    if (!x.near) return ''; const d = rp(ph(x.p) - mx);
    return '<div class="note"><b>Catatan:</b> Harganya ' + rp(ph(x.p)) + ', hanya ' + d + ' di atas budgetmu. ' + (x.pct > bestIn ? 'Nabunglah sedikit lagi, laptop ini lebih worth it (kecocokan ' + x.pct + '% vs ' + bestIn + '% terbaik di dalam budget).' : 'Kalau bisa nabung sedikit lagi, ini opsi tambahan yang layak dipertimbangkan.') + '</div>';
  };
  const out = $("out");
  if (!hasil.length) { out.innerHTML = '<div class="card empty">Belum ada laptop pada rentang harga ini. Coba naikkan maksimal atau turunkan minimal.</div>'; return; }
  let h = '<div class="card"><h2>Rekomendasi laptop untuk ' + keys.map(k => NEEDS[k].l).join(" + ") + (kond === "bekas" ? " (bekas)" : "") + '</h2><div class="hint" style="margin-top:0;margin-bottom:.75rem">Harga adalah estimasi (data contoh, Desember 2026). Cek harga terkini di marketplace sebelum membeli.' + (hasil.length > 3 ? ' Arahkan kursor ke urutan 4 dst (atau ketuk di layar sentuh) untuk melihat detail.' : '') + (hasil.length > 10 ? ' Menampilkan 10 teratas dari ' + hasil.length + ' laptop yang cocok.' : '') + '</div>' + (kond === "bekas" ? CHECK : "") + '<div class="res">';
  hasil.slice(0, 10).forEach((x, i) => {
    const sc = x.pct, n = esc(x.p.n), sp = esc(x.p.spek);
    const price = (kond === "bekas" ? '\u00b1 ' + rp(ph(x.p)) + ' (bekas) \u00b7 baru ' + rp(x.p.h) : rp(ph(x.p)));
    const detail = '<div class="why">Unggul di: ' + x.top.map(s => '<span class="tag">' + LABEL[s] + ' ' + x.p[s] + '/10</span>').join("") + x.warn.map(t => '<span class="tag w">' + t + '</span>').join("") + '</div>' + note(x) + links(x.p, 1);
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
$("rst").onclick = () => {
  setKond("baru"); setOs("semua");
  $("min").value = ""; $("max").value = "";
  selN.clear(); paint();
  cmp.clear(); cmpBar();
  $("err").textContent = "";
  $("out").innerHTML = "";
  saveState();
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
[["baru", IC.spark + "Baru"], ["bekas", IC.used + "Bekas"]].forEach(([k, l]) => { const b = document.createElement("button"); b.className = "chip" + (k === kond ? " on" : ""); b.innerHTML = l; b.dataset.k = k; b.onclick = () => setKond(k); $("kond").appendChild(b); });
let lastRes = {};
const cmp = new Set();
const cmpInner = on => on ? IC.check + "Dipilih" : IC.cmp + "Bandingkan";
const cmpBtn = p => { const on = cmp.has(p.n); return '<button type="button" class="act-btn' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-a="cmp" data-n="' + esc(p.n) + '">' + cmpInner(on) + '</button>'; };
function cmpBar() { $("cmpt").innerHTML = '<span class="inline-flex items-center gap-1.5">' + IC.cmp + cmp.size + ' laptop dipilih</span>'; $("cmpbar").style.display = cmp.size ? "flex" : "none"; }
document.addEventListener("click", e => { const r = e.target.closest(".mrow"); if (r) r.parentElement.classList.toggle("open"); });
// ===== Akun (Supabase Auth), riwayat, dan report =====
let histData = [];
const tr = m => /rate limit|too many|seconds/i.test(m) ? "Batas pengiriman email Supabase tercapai. Tunggu sekitar 1 jam, atau matikan Confirm email di Supabase agar daftar tidak mengirim email." : /email address.*invalid/i.test(m) ? "Email ditolak oleh Supabase. Coba alamat lain, misalnya namamu+demo1@gmail.com." : /Invalid login/i.test(m) ? "Email atau password salah." : /already registered/i.test(m) ? "Email sudah terdaftar. Silakan login." : /not confirmed/i.test(m) ? "Email belum dikonfirmasi. Cek kotak masuk emailmu." : /at least/i.test(m) ? "Password terlalu pendek (minimal 6 karakter)." : m;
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
  if (reg && !r.data.session) { modal('<h2>Cek emailmu</h2><p>Kami mengirim link konfirmasi ke <b>' + esc(email) + '</b>. Klik link tersebut, lalu masuk.</p>'); return; }
  closeM();
}
async function saveHist(mn, mx, keys, hasil) {
  const out = $("out");
  if (skipSave) return;
  if (!me) { out.insertAdjacentHTML("beforeend", '<div class="hint">Kamu masuk sebagai Guest. <button class="link" data-a="login">Login</button> agar pencarian tersimpan di riwayat.</div>'); return; }
  if (skipSave) return;
  const { error } = await sb.from("riwayat").insert({ kondisi: kond, harga_min: mn === "" ? null : +mn, harga_max: mx === "" ? null : +mx, kebutuhan: keys, hasil_teratas: hasil.slice(0, 3).map(x => x.p.n + " (" + x.pct + "%)") });
  out.insertAdjacentHTML("beforeend", error ? '<div class="hint">Riwayat gagal disimpan: ' + esc(error.message) + '</div>' : '<div class="hint">Pencarian ini disimpan ke riwayatmu.</div>');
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
const EYE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
const pwField = (id, ac) => '<div class="relative" style="margin-bottom:.5rem"><input id="' + id + '" type="password" autocomplete="' + ac + '" style="margin-bottom:0;padding-right:2.6rem"><button type="button" class="eye" data-eye="' + id + '" aria-label="Tampilkan password">' + EYE + '</button></div>';
document.addEventListener("click", e => { const b = e.target.closest("[data-eye]"); if (!b) return; const i = $(b.dataset.eye), show = i.type === "password"; i.type = show ? "text" : "password"; b.innerHTML = show ? EYE_OFF : EYE; b.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password"); });
function authView(reg) {
  if (!sb) { modal('<h2>' + (reg ? "Daftar" : "Masuk") + '</h2>' + needSb()); return; }
  modal('<h2>' + (reg ? "Daftar akun baru" : "Masuk") + '</h2>' + (reg ? '<label>Username</label><input id="an" type="text" maxlength="20" autocomplete="username" placeholder="contoh: inggil_01">' + '<div class="hint" style="margin-top:0">Username: 3-20 karakter, hanya huruf, angka, atau garis bawah (_).</div>' : '') + '<label>Email</label><input id="au" type="email" autocomplete="email"><label>Password</label>' + pwField("ap", reg ? "new-password" : "current-password") + '' + (reg ? '<div class="hint" style="margin-top:0">Password: minimal 6 karakter.</div>' : '') + '<div class="err" id="ae"></div><button class="btn" id="authgo" data-a="' + (reg ? "doreg" : "dologin") + '">' + (reg ? "Daftar" : "Masuk") + '</button><p class="hint">' + (reg ? 'Sudah punya akun? <button class="link" data-a="login">Masuk</button>' : '<button class="link" data-a="forgot">Lupa password?</button><br>Belum punya akun? <button class="link" data-a="reg">Daftar</button>') + '</p>');
}
function forgotView() {
  if (!sb) { modal('<h2>Reset password</h2>' + needSb()); return; }
  modal('<h2>Reset password</h2><p class="hint" style="margin-top:0">Masukkan <b>Email</b> dan <b>Username</b> akunmu untuk mengatur ulang password baru.</p><label>Email terdaftar</label><input id="fe" type="email" autocomplete="email" placeholder="nama@email.com"><label>Username terdaftar</label><input id="fu" type="text" maxlength="20" autocomplete="username" placeholder="Username akun kamu"><label>Password baru</label>' + pwField("fp", "new-password") + '<div class="hint" style="margin-top:0">Minimal 6 karakter.</div><div class="err" id="fm"></div><button class="btn" data-a="doforgot">Simpan password baru</button><p class="hint"><button class="link" data-a="login">← Kembali ke halaman Masuk</button></p>');
}
function newPwView() {
  modal('<h2>Buat password baru</h2><label>Password baru</label>' + pwField("np", "new-password") + '<label>Ulangi password</label>' + pwField("np2", "new-password") + '<div class="err" id="nm"></div><button class="btn" data-a="donewpw">Simpan password</button>');
}
async function act(a, el) {
  if (a === "login") authView(false);
  else if (a === "reg") authView(true);
  else if (a === "hist") histView();
  else if (a === "report") repView();
  else if (a === "dologin" || a === "doreg") doAuth(a === "doreg");
  else if (a === "forgot") forgotView();
  else if (a === "doforgot") {
    const email = $("fe").value.trim(), uname = $("fu").value.trim(), pw = $("fp").value, fm = $("fm");
    fm.textContent = "";
    if (!/^\S+@\S+\.\S+$/.test(email)) { fm.textContent = "Format email tidak valid."; return; }
    if (!uname) { fm.textContent = "Masukkan username terdaftar."; return; }
    if (pw.length < 6) { fm.textContent = "Password minimal 6 karakter."; return; }
    el.disabled = true; el.textContent = "Menyimpan...";
    const { data, error } = await sb.rpc("reset_password_langsung", { p_email: email, p_username: uname, p_new_password: pw });
    if (error) { el.disabled = false; el.textContent = "Simpan password baru"; fm.textContent = tr(error.message); return; }
    if (!data || !data.ok) { el.disabled = false; el.textContent = "Simpan password baru"; fm.textContent = (data && data.msg) || "Email atau username tidak cocok."; return; }
    modal('<h2>Password berhasil diubah</h2><p>Password untuk <b>' + esc(email) + '</b> sudah diperbarui. Silakan masuk dengan password barumu.</p><button class="btn" data-a="login">Masuk sekarang</button>');
  }
  else if (a === "donewpw") {
    const p = $("np").value, er = $("nm");
    if (p.length < 6) { er.textContent = "Password minimal 6 karakter."; return; }
    if (p !== $("np2").value) { er.textContent = "Kedua password tidak sama."; return; }
    el.disabled = true; el.textContent = "Menyimpan...";
    const { error } = await sb.auth.updateUser({ password: p });
    if (error) { el.disabled = false; el.textContent = "Simpan password"; er.textContent = /different/i.test(error.message) ? "Password baru harus berbeda dari yang lama." : tr(error.message); return; }
    history.replaceState(null, "", location.pathname);
    modal('<h2>Password berhasil diubah</h2><p>Kamu sudah masuk dengan password baru.</p>');
  }
  else if (a === "out") { if (sb) await sb.auth.signOut(); me = meName = mePhoto = null; head(); menu(); cmp.clear(); cmpBar(); $("out").innerHTML = ""; }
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
    modal('<h2>Terima kasih</h2><p>Laporanmu sudah terkirim.</p>');
  }
  else if (a === "rerun") {
    const x = histData[+el.dataset.i]; if (!x) return; closeM();
    cmp.clear(); cmpBar();
    setKond(x.kondisi || "baru"); $("min").value = jtToInput(x.harga_min); $("max").value = jtToInput(x.harga_max); selN = new Set(x.kebutuhan); paint(); skipSave = true; $("go").click(); skipSave = false;
  }
  else if (a === "delone") { const x = histData[+el.dataset.i]; if (!x) return; await sb.from("riwayat").delete().eq("id", x.id); histView(); }
  else if (a === "delall") { await sb.from("riwayat").delete().gt("id", 0); histView(); }
  else if (a === "cmp") {
    const n = el.dataset.n; if (cmp.has(n)) cmp.delete(n); else { if (cmp.size >= 3) { $("cmpt").textContent = "Maksimal 3 laptop"; setTimeout(cmpBar, 1500); return; } cmp.add(n); }
    syncCmpBtns(); cmpBar();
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
    $("cmsg").textContent = error ? error.message : "Tersimpan. Buka lewat menu profil > Perbandingan tersimpan.";
  }
  else if (a === "cmpopen") { const x = cmpSaved[+el.dataset.i]; if (!x) return; cmp.clear(); x.laptop.forEach(n => { if (LAPTOPS.some(l => l.n === n)) cmp.add(n); }); syncCmpBtns(); cmpBar(); cmpView(); }
  else if (a === "cmpdel") { const x = cmpSaved[+el.dataset.i]; if (!x) return; await sb.from("perbandingan").delete().eq("id", x.id); savedCmpView(); }
  else if (a === "cmpgo") cmpView();
  else if (a === "cmpclr") { cmp.clear(); syncCmpBtns(); cmpBar(); }
}
if (sb) sb.auth.onAuthStateChange((_e, session) => {
  if (_e === "PASSWORD_RECOVERY") setTimeout(newPwView, 0);
  const u = session && session.user, md = (u && u.user_metadata) || {};
  me = u ? u.email : null;
  meName = u ? (md.username || md.full_name || md.name || (u.email || "").split("@")[0]) : null;
  mePhoto = u ? (md.avatar_url || md.picture || null) : null;
  head(); menu(); setTimeout(loadFavs, 0);
});
[["semua", IC.osAll + "Semua OS"], ["windows", IC.win + "Windows"], ["mac", IC.mac + "macOS"]].forEach(([k, l]) => { const b = document.createElement("button"); b.className = "chip" + (k === osPref ? " on" : ""); b.innerHTML = l; b.dataset.k = k; b.onclick = () => setOs(k); $("osc").appendChild(b); });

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
function syncCmpBtns() { document.querySelectorAll('[data-a="cmp"]').forEach(b => { const on = cmp.has(b.dataset.n); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.innerHTML = cmpInner(on); }); }
// ===== Wishlist & perbandingan tersimpan =====
let favSet = new Set(), cmpSaved = [];
const favInner = on => on ? IC.bmFill + "Disimpan" : IC.bm + "Simpan";
const favBtn = p => { const on = favSet.has(p.n); return '<button type="button" class="act-btn' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-a="fav" data-n="' + esc(p.n) + '">' + favInner(on) + '</button>'; };
function refreshFavBtns() { document.querySelectorAll('[data-a="fav"]').forEach(b => { const on = favSet.has(b.dataset.n); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.innerHTML = favInner(on); }); }
async function loadFavs() {
  if (!sb || !me) { favSet = new Set(); refreshFavBtns(); return; }
  const { data } = await sb.from("favorit").select("nama_laptop");
  favSet = new Set((data || []).map(x => x.nama_laptop)); refreshFavBtns();
}
function needLogin(msg) { modal('<h2>Login dulu ya</h2><p>' + msg + '</p><button class="btn" data-a="login">Masuk / Daftar</button>'); }
async function wishView() {
  if (!me) { needLogin("Wishlist tersimpan di akunmu, jadi bisa dibuka dari perangkat mana pun."); return; }
  modal('<h2>' + IC.bmFill + 'Wishlist</h2><p class="hint">Memuat...</p>');
  const { data, error } = await sb.from("favorit").select("nama_laptop").order("dibuat_pada", { ascending: false });
  if (error) { modal('<h2>' + IC.bmFill + 'Wishlist</h2><p class="err">' + esc(error.message) + '</p>'); return; }
  if (!data.length) { modal('<h2>' + IC.bmFill + 'Wishlist</h2><p class="hint">Belum ada laptop. Tekan tombol Simpan pada hasil rekomendasi.</p>'); return; }
  modal('<h2>' + IC.bmFill + 'Wishlist (' + data.length + ')</h2>' + data.map(x => {
    const p = LAPTOPS.find(l => l.n === x.nama_laptop);
    return '<div class="hi"><b>' + esc(x.nama_laptop) + '</b>' + (p ? '<br>' + (kond === "bekas" ? "Estimasi bekas " : "") + rp(ph(p)) + ' \u00b7 ' + esc(p.spek) + links(p) : '<br><span class="meta">Data laptop ini sudah tidak tersedia.</span>') + '<br><button class="link" data-a="favdel" data-n="' + esc(x.nama_laptop) + '">Hapus dari wishlist</button></div>';
  }).join(""));
}
async function savedCmpView() {
  if (!me) { needLogin("Perbandingan tersimpan di akunmu, jadi bisa dibuka dari perangkat mana pun."); return; }
  modal('<h2>' + IC.cmp + 'Perbandingan tersimpan</h2><p class="hint">Memuat...</p>');
  const { data, error } = await sb.from("perbandingan").select("*").order("dibuat_pada", { ascending: false });
  if (error) { modal('<h2>' + IC.cmp + 'Perbandingan tersimpan</h2><p class="err">' + esc(error.message) + '</p>'); return; }
  cmpSaved = data;
  if (!data.length) { modal('<h2>' + IC.cmp + 'Perbandingan tersimpan</h2><p class="hint">Belum ada. Pilih 2 sampai 3 laptop, buka perbandingannya, lalu tekan Simpan.</p>'); return; }
  modal('<h2>' + IC.cmp + 'Perbandingan tersimpan</h2>' + data.map((x, i) => '<div class="hi"><b>' + esc(x.nama) + '</b><br>' + x.laptop.map(esc).join(" vs ") + '<br><button class="link" data-a="cmpopen" data-i="' + i + '">Buka</button> \u00b7 <button class="link" data-a="cmpdel" data-i="' + i + '">Hapus</button></div>').join(""));
}
function cmpView() {
  const ps = [...cmp].map(n => LAPTOPS.find(p => p.n === n)).filter(Boolean);
  if (ps.length < 2) { $("cmpt").textContent = "Pilih minimal 2 laptop"; setTimeout(cmpBar, 1500); return; }
  const row = (l, vals, fmt, hi) => { const m = hi ? Math.max(...vals) : Math.min(...vals); return '<tr><th>' + l + '</th>' + vals.map(v => '<td class="' + (v === m ? 'font-bold text-emerald-600 dark:text-emerald-400' : '') + '">' + fmt(v) + '</td>').join("") + '</tr>'; };
  let h = '<h2>' + IC.cmp + 'Perbandingan laptop</h2><div class="tblw"><table><tr><th></th>' + ps.map(p => '<th style="color:inherit">' + esc(p.n) + '</th>').join("") + '</tr>';
  h += row("Kecocokan", ps.map(p => lastRes[p.n] || 0), v => v ? v + "%" : "-", true);
  h += row("Harga (" + kond + ")", ps.map(p => ph(p)), v => rp(v), false);
  Object.entries(LABEL).forEach(([s, l]) => { h += row(l, ps.map(p => p[s]), v => v + "/10", true); });
  h += '<tr><th>Spesifikasi</th>' + ps.map(p => '<td style="white-space:normal;min-width:11rem">' + esc(p.spek) + '</td>').join("") + '</tr>';
  h += '<tr><th>Link</th>' + ps.map(p => '<td style="white-space:normal;min-width:11rem">' + links(p) + '</td>').join("") + '</tr></table></div><p class="hint">Angka hijau tebal = terbaik pada baris itu.</p>';
  h += '<div class="mt-4 flex flex-wrap gap-2 items-center"><input id="cn" type="text" maxlength="60" placeholder="Nama perbandingan (opsional)" style="max-width:16rem;margin:0"><button class="btn inline-flex items-center justify-center gap-1.5" style="margin:0" data-a="cmpsave">' + IC.bm + 'Simpan</button></div><div class="hint" id="cmsg"></div>';
  modal(h, "56rem");
}
function menu() {
  $("menu").innerHTML = '<button data-a="wish">' + IC.bm + 'Wishlist</button><button data-a="cmpsaved">' + IC.cmp + 'Perbandingan tersimpan</button><button data-a="hist">' + IC.hist + 'Riwayat rekomendasi</button><button data-a="report">' + IC.flag + 'Report</button>' + (me ? '<button class="danger" data-a="out">' + IC.out + 'Keluar</button>' : '');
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