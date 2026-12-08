const API_URL = "https://script.google.com/macros/s/AKfycbzxfMr0I97rqFwUatzjZA2qaRvUfkhG2tTa2NXp6frQSKMgI_Lkep_IC6oUXLFlL6pB/exec";
localStorage.removeItem("earth_role");
localStorage.removeItem("earth_user");
localStorage.removeItem("earth_user_id");
const state = {
  role: "guest",
  cache: {},
  pending: {},
  preloading: null,
  siteReady: false,
  routeRequest: 0,
  loadingDismissal: null,
  userName: "",
  userId: ""
};

const fallback = {
  news: [
    { id: "n1", title: "เปิดตัวคลังความรู้ EARTH", description: "พื้นที่เรียนรู้ที่เชื่อมโยงองค์ความรู้ กิจกรรม และผลงานไว้ในระบบเดียว", content: "EARTH พัฒนาขึ้นเพื่อให้การจัดเก็บและค้นคืนความรู้ส่วนบุคคลเป็นระบบมากขึ้น เชื่อมโยงบันทึกการเรียนรู้ โครงการ และผลงานเข้าด้วยกัน เพื่อสนับสนุนการเรียนรู้ตลอดชีวิต", author: "EARTH Editorial", date: "2026-12-01", coverImage: "" },
    { id: "n2", title: "แนวทางเตรียมข้อเสนอโครงการวิจัย", description: "ชวนวางโจทย์ กำหนดขอบเขต และวางแผนแหล่งอ้างอิงอย่างเป็นระบบ", content: "เริ่มจากคำถามที่ชัดเจน สำรวจงานที่เกี่ยวข้อง กำหนดวิธีดำเนินงานและผลลัพธ์ที่คาดหวัง พร้อมจัดการแหล่งอ้างอิงอย่างโปร่งใส", author: "Research Desk", date: "2026-11-18", coverImage: "" },
    { id: "n3", title: "บันทึกการเรียนรู้ให้ค้นพบได้", description: "หลักการจัดทำบันทึกที่อ่านง่าย ตรวจสอบได้ และต่อยอดได้ในอนาคต", content: "บันทึกที่ดีควรมีบริบท วันที่ แหล่งที่มา และข้อสรุปของผู้เรียน ช่วยให้ทบทวนความเข้าใจและเชื่อมโยงความรู้ข้ามหัวข้อได้", author: "Knowledge Center", date: "2026-11-05", coverImage: "" },
    { id: "n4", title: "เปิดพื้นที่แลกเปลี่ยนองค์ความรู้", description: "รวบรวมแนวคิดและประสบการณ์เพื่อการเรียนรู้ร่วมกัน", content: "พื้นที่แลกเปลี่ยนของ EARTH สนับสนุนการแบ่งปันประสบการณ์และทรัพยากรการเรียนรู้อย่างเคารพแหล่งที่มา", author: "EARTH Editorial", date: "2026-10-22", coverImage: "" }
  ],
  activities: [
    { id: "a1", title: "AI for Beginners Workshop", description: "เรียนรู้หลักการปัญญาประดิษฐ์และทดลองสร้างต้นแบบอย่างรับผิดชอบ", category: "Workshop", date: "2026-11-28", location: "ศูนย์นวัตกรรม", coverImage: "" },
    { id: "a2", title: "Community Coding Challenge", description: "ร่วมออกแบบเครื่องมือดิจิทัลที่ตอบโจทย์ชุมชน", category: "Competition", date: "2026-10-19", location: "หอประชุมวิชาการ", coverImage: "" },
    { id: "a3", title: "Digital Volunteer Day", description: "สร้างสื่อการเรียนรู้ดิจิทัลและแบ่งปันให้โรงเรียนในชุมชน", category: "Volunteer", date: "2026-09-14", location: "โรงเรียนชุมชน", coverImage: "" },
    { id: "a4", title: "Research Poster Forum", description: "นำเสนอแนวคิดและแลกเปลี่ยนข้อเสนอแนะกับเพื่อนนักวิจัย", category: "Research", date: "2026-08-03", location: "ห้องประชุม 2", coverImage: "" }
  ],
  projects: [
    { id: "p1", title: "EARTH Knowledge Platform", description: "ระบบศูนย์กลางความรู้และผลงานส่วนบุคคลที่จัดหมวดหมู่และค้นคืนได้", status: "Developing", progress: 68, technology: ["HTML", "Apps Script", "Sheets"], githubUrl: "", demoUrl: "", coverImage: "" },
    { id: "p2", title: "Learning Journey Dashboard", description: "แดชบอร์ดบันทึกพัฒนาการ ทักษะ และประสบการณ์การเรียนรู้", status: "Testing", progress: 82, technology: ["JavaScript", "Data Visualization"], githubUrl: "", demoUrl: "", coverImage: "" },
    { id: "p3", title: "Academic Archive Index", description: "ต้นแบบดัชนีเอกสารและ metadata สำหรับคลังความรู้ระยะยาว", status: "Planning", progress: 24, technology: ["Apps Script", "Google Sheets"], githubUrl: "", demoUrl: "", coverImage: "" },
    { id: "p4", title: "Open Learning Resource Map", description: "แผนที่เชื่อมโยงแหล่งเรียนรู้และหัวข้อที่เกี่ยวข้อง", status: "Planning", progress: 16, technology: ["Information Design", "Web"], githubUrl: "", demoUrl: "", coverImage: "" }
  ],
  achievements: [
    { id: "h1", title: "EARTH Platform Prototype", description: "ต้นแบบระบบจัดการองค์ความรู้และผลงานส่วนบุคคล", sourceType: "Project", date: "2026-10-30", tags: ["Digital Archive", "Web"], image: "" },
    { id: "h2", title: "Community Innovation Challenge", description: "ผลงานแนวคิดดิจิทัลเพื่อการเรียนรู้และชุมชน", sourceType: "Competition", date: "2026-08-22", tags: ["Innovation", "Teamwork"], image: "" },
    { id: "h3", title: "AI Foundations Certificate", description: "ผ่านหลักสูตรพื้นฐานปัญญาประดิษฐ์และจริยธรรมดิจิทัล", sourceType: "Education", date: "2026-07-10", tags: ["Artificial Intelligence", "Ethics"], image: "" },
    { id: "h4", title: "Research Communication Poster", description: "สรุปประเด็นการศึกษาในรูปแบบโปสเตอร์วิชาการ", sourceType: "Research", date: "2026-05-16", tags: ["Research", "Communication"], image: "" }
  ],
  knowledge: [
    { id: "k1", title: "แนวทางออกแบบระบบเว็บเชิงสถาบัน", category: "Guides", content: "หลักการจัดโครงสร้างข้อมูล การนำทาง และส่วนติดต่อผู้ใช้ที่เข้าถึงได้", fileUrl: "", tags: ["Architecture", "UX"], createdAt: "2026-11-20" },
    { id: "k2", title: "บันทึกการเชื่อมต่อ Google Apps Script", category: "Technical Notes", content: "ภาพรวมการออกแบบ API และการเชื่อมต่อข้อมูลจาก Google Sheets", fileUrl: "", tags: ["Apps Script", "Data"], createdAt: "2026-10-15" },
    { id: "k3", title: "กรอบการจัดการคลังความรู้ดิจิทัล", category: "Research", content: "แนวทางจัดหมวดหมู่และเชื่อมโยงทรัพยากรเพื่อการค้นคืนในระยะยาว", fileUrl: "", tags: ["Knowledge Management", "Research"], createdAt: "2026-09-30" },
    { id: "k4", title: "บันทึกการเรียนรู้ด้านการออกแบบข้อมูล", category: "Learning Journal", content: "ข้อสังเกตจากการวางโครงสร้างข้อมูลให้อ่านง่ายและตรวจสอบย้อนกลับได้", fileUrl: "", tags: ["Data Design", "Reflection"], createdAt: "2026-08-12" }
  ],
  about: { fullName: "Earth", title: "Personal Knowledge Institution", biography: "พื้นที่รวบรวมองค์ความรู้ กิจกรรม โครงการ ผลงาน และเอกสารเพื่อการศึกษาและการพัฒนาตนเองอย่างต่อเนื่อง", education: ["นักศึกษา / ผู้เรียนตลอดชีวิต", "สาขาที่สนใจ: เทคโนโลยีสารสนเทศ"], skills: ["Web Development", "System Analysis", "Data Organization", "JavaScript", "Google Workspace"], interests: ["Artificial Intelligence", "Digital Archiving", "Software Development"], vision: "สร้างศูนย์กลางความรู้ที่เติบโตและใช้งานได้ตลอดชีวิต", mission: "รวบรวม เชื่อมโยง และนำเสนอความรู้และผลงานอย่างเป็นระบบ", goals: ["ต่อยอดโครงการดิจิทัล", "สร้างคลังองค์ความรู้ระยะยาว", "พัฒนาทักษะวิชาชีพ"], email: "earth@example.com" }
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
}
const IMAGE_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='800' height='450' fill='%23edf5ee'/%3E%3Ccircle cx='400' cy='225' r='70' fill='%2366bb6a' opacity='.35'/%3E%3C/svg%3E";
const iconPaths = {
  "arrow-up-right": '<path d="M7 17 17 7M7 7h10v10"></path>',
  "arrow-right": '<path d="M4 12h15m-6-6 6 6-6 6"></path>',
  "chevron-left": '<path d="m15 18-6-6 6-6"></path>',
  "chevron-right": '<path d="m9 18 6-6-6-6"></path>',
  close: '<path d="m6 6 12 12M18 6 6 18"></path>',
  logout: '<path d="M10 17l5-5-5-5m5 5H3"></path><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"></path>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"></path>',
  pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"></path>',
  play: '<path d="m8 5 11 7-11 7z"></path>',
  pencil: '<path d="m15 5 4 4M4 20l4-.8L19 8l-3-3L5 16z"></path>'
};
const coverThemes = {
  news: { label: "RESEARCH JOURNAL", bg: "#173d2b", accent: "#d0b56d", motif: '<path d="M110 135h205M110 157h138M110 179h174" stroke="#f4f3e8" stroke-opacity=".5" stroke-width="2"/><circle cx="347" cy="142" r="44" fill="none" stroke="#d0b56d" stroke-width="2"/><path d="M347 116v52m-26-26h52" stroke="#d0b56d" stroke-width="2"/>' },
  activities: { label: "CAMPUS LIFE", bg: "#255742", accent: "#e1c47c", motif: '<path d="M146 173c-25-38 14-71 49-58 5 38-18 60-49 58Zm0 0c18-23 29-34 47-48" fill="none" stroke="#e1c47c" stroke-width="3"/><path d="M205 187c-14-35 17-57 46-47 4 30-15 48-40 48Zm4 0c14-18 24-29 41-39" fill="none" stroke="#f4f3e8" stroke-opacity=".7" stroke-width="2"/><circle cx="346" cy="137" r="32" fill="none" stroke="#e1c47c" stroke-opacity=".7" stroke-width="2"/>' },
  projects: { label: "INNOVATION LAB", bg: "#1d4738", accent: "#cdb16c", motif: '<path d="M126 120h82v64h-82zM208 152h60M268 152h72m-112-32v64m42-32v42" fill="none" stroke="#dce8dd" stroke-opacity=".65" stroke-width="2"/><circle cx="126" cy="120" r="5" fill="#cdb16c"/><circle cx="208" cy="152" r="5" fill="#cdb16c"/><circle cx="268" cy="152" r="5" fill="#cdb16c"/><circle cx="340" cy="152" r="5" fill="#cdb16c"/>' },
  achievements: { label: "ACADEMIC RECORD", bg: "#294b3b", accent: "#d6bb79", motif: '<circle cx="238" cy="147" r="53" fill="none" stroke="#d6bb79" stroke-width="2"/><circle cx="238" cy="147" r="42" fill="none" stroke="#d6bb79" stroke-opacity=".55" stroke-width="1"/><path d="m238 115 10 20 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3z" fill="#d6bb79" fill-opacity=".72"/>' },
  knowledge: { label: "KNOWLEDGE ARCHIVE", bg: "#214638", accent: "#d0b56d", motif: '<path d="M155 112h78c16 0 26 9 26 25v62c-7-10-17-14-29-14h-75zm104 25h75v62h-75c-12 0-22 4-29 14v-62c0-7 3-12 8-15" fill="none" stroke="#ead9ac" stroke-width="2"/><path d="M171 133h48m-48 18h42m85-18h37m-37 18h31" stroke="#eef3e9" stroke-opacity=".7" stroke-width="2"/>' }
};

function svgIcon(name, className = "") {
  return `<svg class="ui-icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ""}</svg>`;
}

function editorialCover(category = "news") {
  const theme = coverThemes[category] || coverThemes.news;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${theme.bg}"/><stop offset="1" stop-color="#10291f"/></linearGradient><pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" fill="none" stroke="#fff" stroke-opacity=".045"/></pattern></defs><rect width="480" height="300" fill="url(#g)"/><rect width="480" height="300" fill="url(#p)"/><path d="M0 245 480 70v230H0z" fill="#fff" fill-opacity=".025"/><g>${theme.motif}</g><path d="M42 226h396" stroke="${theme.accent}" stroke-opacity=".7"/><text x="42" y="252" fill="#f3f0e5" font-family="Arial,sans-serif" font-size="10" letter-spacing="2">${theme.label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function editorialImage(item, category) {
  const source = item?.coverImage || item?.CoverImage || item?.image || item?.Image;
  return source ? imageOrPlaceholder(item) : editorialCover(category);
}

function safeExternalUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

function googleDriveFileId(value) {
  const source = String(value || "").trim();
  if (/^[A-Za-z0-9_-]{20,}$/.test(source)) return source;

  let url;
  try {
    url = new URL(source);
  } catch {
    return "";
  }
  if (!["drive.google.com", "docs.google.com", "drive.usercontent.google.com"].includes(url.hostname)) return "";

  const pathId = url.pathname.match(/\/(?:file\/d|d)\/([^/]+)/)?.[1];
  return pathId || url.searchParams.get("id") || "";
}

function imageOrPlaceholder(item) {
  const source = item?.coverImage || item?.CoverImage || item?.image || item?.Image;
  if (!source) return IMAGE_PLACEHOLDER;

  const value = String(source).trim();
  const formulaUrl = value.match(/^=IMAGE\(\s*["']([^"']+)["']/i)?.[1];
  const url = formulaUrl || value;
  const driveFileId = googleDriveFileId(url);
  return driveFileId
    ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveFileId)}&sz=w1200`
    : url;
}

document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.coverType) return;

  const thumbnailId = image.src.match(/^https:\/\/drive\.google\.com\/thumbnail\?[^#]*[?&]id=([^&#]+)/i)?.[1];
  if (thumbnailId && image.dataset.driveFallback !== "tried") {
    image.dataset.driveFallback = "tried";
    image.src = `https://drive.google.com/uc?export=view&id=${encodeURIComponent(thumbnailId)}`;
    return;
  }

  if (image.dataset.imageFallback === "shown") return;
  image.dataset.imageFallback = "shown";
  console.warn("EARTH image failed to load:", image.currentSrc);
  image.src = editorialCover(image.dataset.coverType);
}, true);

function fmtDate(value) {
  if (!value) return "";
  const d = new Date(value);
  return isNaN(d) ? value : d.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
}
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 3000);
}
async function api(action, moduleName = "", extra = {}) {
  const url = new URL(API_URL);
  url.searchParams.set("action", action);
  if (moduleName) url.searchParams.set("module", moduleName);
  Object.entries(extra).forEach(([k, v]) => url.searchParams.set(k, v));
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data && data.status === "error") throw new Error(data.message || "API error");
    return Array.isArray(data) ? data : (data.data || data.result || data);
  } catch (error) {
    console.warn("EARTH API unavailable, using fallback:", error.message);
    return null;
  }
}
async function getModule(name) {
  if (state.cache[name]) return state.cache[name];
  if (state.pending[name]) return state.pending[name];

  state.pending[name] = (async () => {
    const data = await api(name, name);
    const result = normalizeSheetData(name, data);
    state.cache[name] = result;
    delete state.pending[name];
    return result;
  })();
  return state.pending[name];
}
async function preloadMainData() {
  if (state.preloading) return state.preloading;
  const modules = ["news", "activities", "projects", "achievements"];
  let completed = 0;
  setLoadingProgress(4);
  state.preloading = Promise.all(modules.map(async name => {
    const data = await getModule(name);
    completed++;
    setLoadingProgress(4 + Math.round(completed / modules.length * 96));
    return data;
  }));
  await state.preloading;
  return state.preloading;
}
function setLoadingProgress(value) {
  const progress = Math.max(0, Math.min(100, value));
  const bar = document.getElementById("loadingProgress");
  const label = document.getElementById("loadingPercent");
  if (bar) bar.style.width = progress + "%";
  if (label) label.textContent = progress + "%";
}
async function dismissLoadingOverlay() {
  if (state.loadingDismissal) return state.loadingDismissal;
  const overlay = document.getElementById("loadingOverlay");
  if (!overlay || overlay.classList.contains("is-hidden")) return;
  setLoadingProgress(100);
  overlay.classList.remove("is-loading");
  overlay.classList.add("is-hidden");
  state.loadingDismissal = new Promise(resolve => {
    const finish = () => {
      clearTimeout(timer);
      overlay.removeEventListener("transitionend", onTransitionEnd);
      resolve();
    };
    const onTransitionEnd = event => {
      if (event.target === overlay && event.propertyName === "transform") finish();
    };
    const timer = setTimeout(finish, 950);
    overlay.addEventListener("transitionend", onTransitionEnd);
  }).then(() => overlay.remove());
  return state.loadingDismissal;
}
function normalizeSheetData(name, data) {
  if (!Array.isArray(data) || data.length === 0) return fallback[name] || [];

  if (!Array.isArray(data[0])) return data;

  const headers = data[0].map(header => String(header || "").trim());
  return data.slice(1).filter(row => row.some(value => String(value || "").trim())).map(row => {
    const item = {};
    headers.forEach((header, index) => { item[header] = row[index] ?? "" });

    if (name === "news") {
      item.description = item.content || item.description || "";
      item.coverImage = item.image || item.coverImage || "";
      item.date = item.createdAt || item.date || "";
      item.id = item.newsId || item.id || "";
    }
    if (name === "activities") {
      item.id = item.activityId || item.id || "";
    }
    if (name === "projects") {
      item.id = item.projectId || item.id || "";
      item.progress = Number(item.progress || 0);
      item.technology = typeof item.technology === "string"
        ? item.technology.split(/[,;|]/).map(v => v.trim()).filter(Boolean)
        : (Array.isArray(item.technology) ? item.technology : []);
    }
    if (name === "achievements") {
      item.id = item.achievementId || item.id || "";
      item.image = item.image || "";
      item.tags = typeof item.tags === "string"
        ? item.tags.split(/[,;|]/).map(v => v.trim()).filter(Boolean)
        : (Array.isArray(item.tags) ? item.tags : []);
    }
    if (name === "knowledge") {
      item.id = item.knowledgeId || item.id || "";
      item.category = item.category || item.Category || "";
      item.tags = typeof item.tags === "string"
        ? item.tags.split(/[,;|]/).map(v => v.trim()).filter(Boolean)
        : (Array.isArray(item.tags) ? item.tags : []);
      item.description = item.content || item.description || "";
    }
    return item;
  });
}

function roleCan(role, moduleName) {
  if (moduleName === "admin") return role === "admin";
  if (["projects", "achievements", "knowledge", "about", "suggestions"].includes(moduleName)) return ["member", "teacher", "admin"].includes(role);
  if (moduleName === "academic") return ["teacher", "admin"].includes(role);
  return true;
}
function getNav() {
  const base = [["home", "หน้าแรก"], ["news", "ข่าวสาร"], ["activities", "กิจกรรม"]];
  if (["member", "teacher", "admin"].includes(state.role)) base.push(["projects", "โครงการ"], ["achievements", "ผลงาน"], ["knowledge", "Knowledge Center"], ["about", "เกี่ยวกับ Earth"], ["suggestions", "ข้อเสนอแนะ"]);
  if (state.role === "teacher" || state.role === "admin") base.push(["academic", "เอกสารวิชาการ"]);
  if (state.role === "admin") base.push(["admin", "Admin"]);
  return base;
}
function renderHeader() {
  const hash = (location.hash.slice(1) || "home").split("/")[0];
  document.getElementById("mainNav").innerHTML = getNav().map(([route, label]) => `<a href="#${route}" class="${hash === route ? "active" : ""}">${label}</a>`).join("");
  const auth = document.getElementById("authActions");
  if (state.role === "guest" && !state.userId) auth.innerHTML = `<button class="btn btn-primary" data-open-request>ขอสิทธิ์เข้าถึง</button><button class="btn btn-outline" data-open-login>เข้าสู่ระบบ</button>`;
  else auth.innerHTML = `<button class="btn btn-soft" data-open-profile title="${escapeHtml(state.role)}">${escapeHtml(state.userName || state.role)}</button><button class="icon-btn" data-logout title="ออกจากระบบ" aria-label="ออกจากระบบ">${svgIcon("logout")}</button>`;
}

function cardTags(tags) {
  const values = Array.isArray(tags) ? tags.filter(Boolean) : [];
  return values.length ? `<div class="card-tags">${values.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : "";
}

function cardNews(item) {
  return `<article class="card"><div class="card-cover-wrap"><img class="card-cover" data-cover-type="news" src="${escapeHtml(editorialImage(item, "news"))}" alt="" loading="lazy" decoding="async"><span class="cover-index">NEWS / ${escapeHtml(String(item.id || "EARTH"))}</span></div><div class="card-body"><div class="card-meta">${fmtDate(item.date)}<span>·</span>ข่าวสาร</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><div class="card-footer"><a class="text-link" href="#news/${encodeURIComponent(item.id)}">อ่านต่อ ${svgIcon("arrow-up-right")}</a></div></div></article>`;
}
function cardActivity(item) {
  return `<article class="card"><div class="card-cover-wrap"><img class="card-cover" data-cover-type="activities" src="${escapeHtml(editorialImage(item, "activities"))}" alt="" loading="lazy" decoding="async"><span class="cover-index">FIELD / ${escapeHtml(String(item.id || "EARTH"))}</span></div><div class="card-body"><div class="card-meta">${escapeHtml(item.category || "Activity")}<span>·</span>${fmtDate(item.date)}${item.location ? `<span>·</span>${escapeHtml(item.location)}` : ""}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div></article>`;
}
function cardProject(item) {
  const progress = Math.max(0, Math.min(100, Number(item.progress) || 0));
  const links = [["githubUrl", "GitHub"], ["demoUrl", "Demo"]].map(([key, label]) => {
    const url = safeExternalUrl(item[key]);
    return url ? `<a class="text-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ${svgIcon("arrow-up-right")}</a>` : "";
  }).filter(Boolean).join("");
  return `<article class="card"><div class="card-cover-wrap"><img class="card-cover" data-cover-type="projects" src="${escapeHtml(editorialImage(item, "projects"))}" alt="" loading="lazy" decoding="async"><span class="cover-index">PROJECT / ${escapeHtml(String(item.id || "EARTH"))}</span></div><div class="card-body"><div class="card-meta">${escapeHtml(item.status || "Planning")}<span>·</span><span class="mono">${progress}%</span></div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><div class="progress" aria-label="ความคืบหน้า ${progress}%"><span class="js-progress" data-progress="${progress}"></span></div>${cardTags(item.technology)}${links ? `<div class="card-footer card-project-links">${links}</div>` : ""}</div></article>`;
}
function cardAchievement(item) {
  return `<article class="card"><div class="card-cover-wrap"><img class="card-cover" data-cover-type="achievements" src="${escapeHtml(editorialImage(item, "achievements"))}" alt="" loading="lazy" decoding="async"><span class="cover-index">RECORD / ${escapeHtml(String(item.id || "EARTH"))}</span></div><div class="card-body"><div class="card-meta">${escapeHtml(item.sourceType || "Achievement")}<span>·</span>${fmtDate(item.date)}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>${cardTags(item.tags)}</div></article>`;
}
function cardKnowledge(item) {
  const fileUrl = safeExternalUrl(item.fileUrl);
  return `<article class="card knowledge-card"><div class="knowledge-card-mark" aria-hidden="true">${svgIcon("arrow-up-right")}</div><div class="card-body"><div class="card-meta">${escapeHtml(item.category || "Document")}<span>·</span>${fmtDate(item.createdAt || item.date)}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.content || item.description || "")}</p>${cardTags(item.tags)}<div class="card-footer">${fileUrl ? `<a class="text-link" href="${escapeHtml(fileUrl)}" target="_blank" rel="noopener noreferrer">เปิดเอกสาร ${svgIcon("arrow-up-right")}</a>` : `<span class="card-kicker">EARTH KNOWLEDGE ARCHIVE</span>`}</div></div></article>`;
}
function sectionHead(title, subtitle, link, label) {
  return `<div class="section-head"><div class="section-heading"><span class="section-kicker">EARTH / FIELD NOTES</span><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div>${link ? `<a class="text-link section-link" href="#${link}">${label || "ดูทั้งหมด"} ${svgIcon("arrow-up-right")}</a>` : ""}</div>`;
}

function animateCounter(element) {
  if (element.dataset.animated === "true") return;
  element.dataset.animated = "true";
  const target = Number(element.dataset.count) || 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = String(target);
    return;
  }
  const started = performance.now();
  const tick = now => {
    const progress = Math.min(1, (now - started) / 1000);
    element.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function animateMetrics(section) {
  section.querySelectorAll(".js-counter").forEach(animateCounter);
  section.querySelectorAll(".js-progress").forEach(bar => {
    if (bar.dataset.animated === "true") return;
    bar.dataset.animated = "true";
    const target = Math.max(0, Math.min(100, Number(bar.dataset.progress) || 0));
    requestAnimationFrame(() => { bar.style.width = target + "%"; });
  });
}

const cardTiltFrames = new WeakMap();
let pageMotionObserver;

function setupCardTilt(scope = document) {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  scope.querySelectorAll(".card, .hero-showcase-card").forEach(card => {
    if (card.dataset.tiltReady === "true") return;
    card.dataset.tiltReady = "true";
    card.addEventListener("pointermove", event => {
      if (event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      const frame = cardTiltFrames.get(card);
      if (frame) cancelAnimationFrame(frame);
      cardTiltFrames.set(card, requestAnimationFrame(() => {
        card.style.setProperty("--rx", `${((.5 - y) * 12).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x - .5) * 12).toFixed(2)}deg`);
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        card.classList.add("is-tilting");
      }));
    });
    card.addEventListener("pointerleave", () => {
      const frame = cardTiltFrames.get(card);
      if (frame) cancelAnimationFrame(frame);
      cardTiltFrames.set(card, requestAnimationFrame(() => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "50%");
        card.classList.remove("is-tilting");
      }));
    });
  });
}

let featuredShowcaseTimer = null;

function initFeaturedShowcase(items) {
  const showcase = document.getElementById("heroShowcase");
  const slide = document.getElementById("showcaseSlide");
  const dots = document.getElementById("showcaseDots");
  const counter = document.getElementById("showcaseCounter");
  if (!showcase || !slide || !dots || !counter) return;

  if (featuredShowcaseTimer) clearInterval(featuredShowcaseTimer);
  const featuredItems = items.filter(entry => entry.item && entry.item.title);
  if (!featuredItems.length) {
    slide.innerHTML = `<div class="showcase-empty"><img src="${editorialCover("news")}" alt=""><p>กำลังรวบรวมเรื่องเด่นจาก EARTH</p></div>`;
    return;
  }

  let activeIndex = 0;
  const render = index => {
    activeIndex = (index + featuredItems.length) % featuredItems.length;
    const feature = featuredItems[activeIndex];
    const item = feature.item;
    slide.innerHTML = `<a class="hero-showcase-card" href="${escapeHtml(feature.href)}" data-cover-type="${escapeHtml(feature.type)}" aria-label="${escapeHtml(item.title)}"><div class="showcase-image"><img src="${escapeHtml(editorialImage(item, feature.type))}" alt="" loading="eager" decoding="async" data-cover-type="${escapeHtml(feature.type)}"><span class="showcase-type">${escapeHtml(feature.label)}</span><span class="showcase-edition">EARTH / ${String(activeIndex + 1).padStart(2, "0")}</span></div><div class="showcase-card-content"><div class="card-meta">${fmtDate(item.date || item.createdAt)}<span>·</span>FEATURED</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description || item.content || "")}</p><span class="showcase-readmore">Explore ${svgIcon("arrow-up-right")}</span></div></a>`;
    counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(featuredItems.length).padStart(2, "0")}`;
    dots.querySelectorAll("button").forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === activeIndex);
      dot.setAttribute("aria-current", dotIndex === activeIndex ? "true" : "false");
    });
    setupCardTilt(slide);
  };

  dots.innerHTML = featuredItems.map((_, index) => `<button type="button" class="showcase-dot${index === 0 ? " active" : ""}" data-slide-index="${index}" aria-label="แสดงเนื้อหาลำดับที่ ${index + 1}" aria-current="${index === 0 ? "true" : "false"}"></button>`).join("");
  document.getElementById("showcasePrev").addEventListener("click", () => render(activeIndex - 1));
  document.getElementById("showcaseNext").addEventListener("click", () => render(activeIndex + 1));
  dots.addEventListener("click", event => {
    const target = event.target.closest("[data-slide-index]");
    if (target) render(Number(target.dataset.slideIndex));
  });

  const pause = () => {
    if (featuredShowcaseTimer) clearInterval(featuredShowcaseTimer);
    featuredShowcaseTimer = null;
  };
  const resume = () => {
    pause();
    if (featuredItems.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      featuredShowcaseTimer = setInterval(() => render(activeIndex + 1), 6200);
    }
  };
  const showcaseWrap = showcase.closest(".hero-showcase-wrap");
  showcaseWrap.addEventListener("pointerenter", pause);
  showcaseWrap.addEventListener("pointerleave", resume);
  showcaseWrap.addEventListener("focusin", pause);
  showcaseWrap.addEventListener("focusout", event => {
    if (!showcaseWrap.contains(event.relatedTarget)) resume();
  });
  render(0);
  resume();
}

function setupPageMotion() {
  const sections = [...document.querySelectorAll("#main [data-reveal], #main .grid > .card, #main .profile-layout > *")];
  sections.forEach((section, index) => {
    section.classList.add("motion-reveal");
    section.style.setProperty("--stagger-delay", `${(index % 8) * 70}ms`);
  });
  setupCardTilt(document.getElementById("main"));
  if (!("IntersectionObserver" in window)) {
    sections.forEach(section => { section.classList.add("is-revealed"); animateMetrics(section); });
    document.querySelectorAll("#main .js-counter").forEach(animateCounter);
    document.querySelectorAll("#main .js-progress").forEach(bar => {
      bar.style.width = Math.max(0, Math.min(100, Number(bar.dataset.progress) || 0)) + "%";
    });
    return;
  }
  if (pageMotionObserver) pageMotionObserver.disconnect();
  pageMotionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      animateMetrics(entry.target);
      pageMotionObserver.unobserve(entry.target);
    });
  }, { threshold: .1, rootMargin: "0px 0px -24px 0px" });
  sections.forEach(section => pageMotionObserver.observe(section));
  document.querySelectorAll("#main .js-progress").forEach(bar => {
    if (bar.dataset.animated === "true") return;
    bar.dataset.animated = "true";
    const target = Math.max(0, Math.min(100, Number(bar.dataset.progress) || 0));
    requestAnimationFrame(() => { bar.style.width = target + "%"; });
  });
}

async function homePage() {
  const [news, activities, projects, achievements] = await Promise.all([getModule("news"), getModule("activities"), getModule("projects"), getModule("achievements")]);
  const featuredItems = [
    ...news.map(item => ({ item, type: "news", label: "News & Research", href: `#news/${encodeURIComponent(item.id)}` })),
    ...activities.map(item => ({ item, type: "activities", label: "Campus Life", href: "#activities" })),
    ...(roleCan(state.role, "projects") ? projects.map(item => ({ item, type: "projects", label: "Innovation & Projects", href: "#projects" })) : [])
  ].slice(0, 9);
  document.getElementById("main").innerHTML = `
    <section class="hero">
      <div class="hero-ambient" aria-hidden="true"></div>
      <div class="container">
        <div class="hero-layout">
          <div class="hero-content">
            <div class="eyebrow">Personal Knowledge Institution</div>
            <h1>EARTH<span class="hero-period">.</span></h1>
            <h2>พื้นที่รวมองค์ความรู้ ผลงาน และกิจกรรม</h2>
            <p>ศูนย์ข้อมูลส่วนบุคคลที่จัดเก็บและเชื่อมโยงการเรียนรู้ โครงการ กิจกรรม และผลงานไว้ในระบบเดียวอย่างเป็นระเบียบ</p>
            <div class="hero-actions">${["member", "teacher", "admin"].includes(state.role) ? `<a class="btn btn-primary" href="#knowledge">เข้าสู่ Knowledge Center ${svgIcon("arrow-up-right")}</a>` : `<button class="btn btn-primary" data-open-request>ขอสิทธิ์เข้าถึง ${svgIcon("arrow-up-right")}</button>`}<a class="btn btn-outline" href="#activities">ดูกิจกรรมล่าสุด</a></div>
            <nav class="portal-grid" aria-label="ทางลัดไปยังหมวดข้อมูล">
              <a class="portal-link" href="#news"><span class="portal-number">01</span><span class="portal-name">News & Stories</span><span class="portal-thai">ข่าวสารและประกาศ</span>${svgIcon("arrow-up-right")}</a>
              <a class="portal-link" href="#activities"><span class="portal-number">02</span><span class="portal-name">Campus Life</span><span class="portal-thai">กิจกรรมและประสบการณ์</span>${svgIcon("arrow-up-right")}</a>
              <a class="portal-link" href="#projects"><span class="portal-number">03</span><span class="portal-name">Projects</span><span class="portal-thai">โครงการและนวัตกรรม</span>${svgIcon("arrow-up-right")}</a>
              <a class="portal-link" href="#knowledge"><span class="portal-number">04</span><span class="portal-name">Knowledge Center</span><span class="portal-thai">คลังองค์ความรู้</span>${svgIcon("arrow-up-right")}</a>
            </nav>
          </div>
          <aside class="hero-showcase-wrap" aria-label="เนื้อหาแนะนำจาก EARTH">
            <div class="showcase-heading"><span>FEATURED / EARTH ARCHIVE</span><span class="mono" id="showcaseCounter">01 / 01</span></div>
            <div class="hero-showcase" id="heroShowcase" role="region" aria-roledescription="carousel" aria-label="เนื้อหาแนะนำ">
              <div class="showcase-slide" id="showcaseSlide"></div>
            </div>
            <div class="showcase-controls">
              <div class="showcase-dots" id="showcaseDots" role="group" aria-label="เลือกเนื้อหาแนะนำ"></div>
              <div class="showcase-buttons">
                <button class="icon-btn showcase-control" id="showcasePrev" type="button" aria-label="เนื้อหาก่อนหน้า">${svgIcon("chevron-left")}</button>
                <button class="icon-btn showcase-control" id="showcaseNext" type="button" aria-label="เนื้อหาถัดไป">${svgIcon("chevron-right")}</button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
    <section class="marquee-strip" aria-label="หัวข้อความรู้หลัก">
      <div class="marquee-track" aria-hidden="true"><div class="marquee-group"><span>RESEARCH</span><span>INNOVATION</span><span>ACTIVITIES</span><span>PROJECTS</span><span>KNOWLEDGE</span></div><div class="marquee-group"><span>RESEARCH</span><span>INNOVATION</span><span>ACTIVITIES</span><span>PROJECTS</span><span>KNOWLEDGE</span></div></div>
    </section>
    <section class="section" data-reveal><div class="container">${sectionHead("ข่าวสารและประกาศ", "อัปเดตข้อมูลข่าวสารล่าสุด", "news", "ข่าวทั้งหมด")}<div class="grid grid-3">${news.slice(0, 3).map(cardNews).join("")}</div></div></section>
    <section class="section" data-reveal style="background:#fff"><div class="container">${sectionHead("กิจกรรมล่าสุด", "บันทึกการเข้าร่วมและประสบการณ์", "activities", "กิจกรรมทั้งหมด")}<div class="grid grid-3">${activities.slice(0, 3).map(cardActivity).join("")}</div></div></section>
    ${["member", "teacher", "admin"].includes(state.role) ? `
    <section class="section" data-reveal><div class="container">${sectionHead("โครงการกำลังดำเนินการ", "ติดตามสถานะและความคืบหน้า", "projects", "ดูโครงการทั้งหมด")}<div class="grid grid-3">${projects.filter(p => p.status !== "Completed").slice(0, 3).map(cardProject).join("")}</div></div></section>
    <section class="section" data-reveal style="background:#fff"><div class="container">${sectionHead("ผลงานล่าสุด", "ผลงานที่สร้างและสรุปผลสำเร็จ", "achievements", "ผลงานทั้งหมด")}<div class="grid grid-3">${achievements.slice(0, 3).map(cardAchievement).join("")}</div></div></section>` : ""}
    <section class="section" data-reveal><div class="container">${sectionHead("ภาพรวมระบบ", "ข้อมูลจากฐานข้อมูล EARTH")}<div class="stats-grid"><div class="stat"><div class="stat-value js-counter" data-count="${activities.length}">0</div><div class="stat-label">กิจกรรม</div></div><div class="stat"><div class="stat-value js-counter" data-count="${projects.length}">0</div><div class="stat-label">โครงการ</div></div><div class="stat"><div class="stat-value js-counter" data-count="${achievements.length}">0</div><div class="stat-label">ผลงาน</div></div><div class="stat"><div class="stat-value ${["member", "teacher", "admin"].includes(state.role) ? "js-counter" : ""}" ${["member", "teacher", "admin"].includes(state.role) ? 'data-count="89"' : ""}>${["member", "teacher", "admin"].includes(state.role) ? "0" : "-"}</div><div class="stat-label">สมาชิก</div></div></div></div></section>`;
  initFeaturedShowcase(featuredItems);
}

async function listPage(moduleName) {
  if (!roleCan(state.role, moduleName)) { document.getElementById("main").innerHTML = `<div class="container page"><div class="empty"><h2>จำกัดการเข้าถึง</h2><p>กรุณาขอสิทธิ์หรือเข้าสู่ระบบเพื่อดูข้อมูลส่วนนี้</p><button class="btn btn-primary" data-open-login>เข้าสู่ระบบ</button></div></div>`; return; }
  const data = await getModule(moduleName);
  const labels = { news: ["ข่าวสารและประกาศ", "ติดตามประกาศและอัปเดตข้อมูล"], activities: ["กิจกรรม", "กิจกรรมที่ Earth เข้าร่วม"], projects: ["โครงการ", "โครงการที่กำลังวางแผนหรือพัฒนา"], achievements: ["ผลงาน", "ผลงานที่ทำสำเร็จแล้ว"], knowledge: ["Knowledge Center", "คลังความรู้และเอกสารระยะยาว"] };
  const [title, subtitle] = labels[moduleName];
  document.getElementById("main").innerHTML = `<div class="container page"><div class="page-hero"><h1>${title}</h1><p>${subtitle}</p></div><div class="toolbar"><div class="search-field"><input id="pageSearch" placeholder="ค้นหาในหมวดนี้"><button class="icon-btn" id="clearSearch" aria-label="ล้างคำค้นหา">${svgIcon("close")}</button></div><select id="pageFilter"><option value="">ทุกหมวด</option>${[...new Set(data.map(x => x.category || x.status || x.sourceType || x.category).filter(Boolean))].map(v => `<option>${escapeHtml(v)}</option>`).join("")}</select></div><div class="grid grid-3" id="listGrid">${data.map(x => moduleName === "news" ? cardNews(x) : moduleName === "activities" ? cardActivity(x) : moduleName === "projects" ? cardProject(x) : moduleName === "achievements" ? cardAchievement(x) : cardKnowledge(x)).join("")}</div></div>`;
  const render = () => {
    const q = document.getElementById("pageSearch").value.trim().toLowerCase();
    const f = document.getElementById("pageFilter").value;
    const filtered = data.filter(x => { const text = JSON.stringify(x).toLowerCase(); return (!q || text.includes(q)) && (!f || [x.category, x.status, x.sourceType].includes(f)); });
    document.getElementById("listGrid").innerHTML = filtered.length ? filtered.map(x => moduleName === "news" ? cardNews(x) : moduleName === "activities" ? cardActivity(x) : moduleName === "projects" ? cardProject(x) : moduleName === "achievements" ? cardAchievement(x) : cardKnowledge(x)).join("") : `<div class="empty" style="grid-column:1/-1">ไม่พบข้อมูลที่ค้นหา</div>`;
    setupPageMotion();
  };
  document.getElementById("pageSearch").addEventListener("input", render);
  document.getElementById("pageFilter").addEventListener("change", render);
  document.getElementById("clearSearch").addEventListener("click", () => { document.getElementById("pageSearch").value = ""; render(); });
}

function aboutPage() {
  if (!roleCan(state.role, "about")) { listPage("about"); return; }
  const a = fallback.about;
  document.getElementById("main").innerHTML = `<div class="container page"><div class="page-hero"><h1>เกี่ยวกับ Earth</h1><p>ประวัติ การศึกษา ทักษะ และเป้าหมาย</p></div><div class="profile-layout"><aside class="card profile-card"><div class="card-body"><div class="avatar" style="display:grid;place-items:center;font-size:52px;color:var(--primary)">E</div><h2>${escapeHtml(a.fullName)}</h2><div class="card-kicker">${escapeHtml(a.title)}</div><dl><div><dt>อีเมล</dt><dd>${escapeHtml(a.email)}</dd></div></dl></div></aside><section class="card"><div class="card-body"><div class="info-block"><h3>ประวัติ</h3><p>${escapeHtml(a.biography)}</p></div><div class="info-block"><h3>การศึกษาและประสบการณ์</h3>${a.education.map(v => `<p>• ${escapeHtml(v)}</p>`).join("")}</div><div class="info-block"><h3>ทักษะ</h3><div class="tag-list">${a.skills.map(v => `<span class="tag">${escapeHtml(v)}</span>`).join("")}</div></div><div class="info-block"><h3>ความสนใจ</h3><div class="tag-list">${a.interests.map(v => `<span class="tag">${escapeHtml(v)}</span>`).join("")}</div></div><div class="grid grid-3"><div class="info-block"><h3>Vision</h3><p>${escapeHtml(a.vision)}</p></div><div class="info-block"><h3>Mission</h3><p>${escapeHtml(a.mission)}</p></div><div class="info-block"><h3>Goals</h3>${a.goals.map(v => `<p>• ${escapeHtml(v)}</p>`).join("")}</div></div></div></section></div></div>`;
}

function suggestionsPage() {
  if (!roleCan(state.role, "suggestions")) { listPage("suggestions"); return; }
  const saved = JSON.parse(localStorage.getItem("earth_suggestions") || "[]");
  document.getElementById("main").innerHTML = `<div class="container page"><div class="page-hero"><h1>ข้อเสนอแนะ</h1><p>ส่งความคิดเห็นหรือคำแนะนำถึงเจ้าของระบบ</p></div><form class="suggestion-form" id="suggestionForm"><input name="title" placeholder="หัวข้อ" required><textarea name="message" placeholder="รายละเอียดข้อเสนอแนะ" required></textarea><button class="btn btn-primary" type="submit">ส่งข้อเสนอแนะ</button></form><div class="card suggestion-list"><div class="card-body">${saved.length ? saved.map(s => `<div class="suggestion-item"><div><strong>${escapeHtml(s.title)}</strong><p>${escapeHtml(s.message)}</p></div><span class="badge">${escapeHtml(s.status)}</span></div>`).join("") : '<div class="empty">ยังไม่มีประวัติข้อเสนอแนะ</div>'}</div></div></div>`;
  document.getElementById("suggestionForm").addEventListener("submit", e => {
    e.preventDefault(); const fd = new FormData(e.target);
    saved.unshift({ title: fd.get("title"), message: fd.get("message"), status: "Submitted" });
    localStorage.setItem("earth_suggestions", JSON.stringify(saved));
    toast("ส่งข้อเสนอแนะเรียบร้อย"); suggestionsPage();
  });
}

async function academicPage() {
  if (!roleCan(state.role, "academic")) { listPage("academic"); return; }
  const knowledge = await getModule("knowledge");
  document.getElementById("main").innerHTML = `<div class="container page"><div class="page-hero"><h1>เอกสารวิชาการ</h1><p>เอกสารเฉพาะสำหรับอาจารย์และผู้ดูแลระบบ</p></div><div class="grid grid-3">${knowledge.map(cardKnowledge).join("")}</div></div>`;
}

async function adminPage() {
  if (state.role !== "admin") { document.getElementById("main").innerHTML = `<div class="container page"><div class="empty"><h2>เฉพาะผู้ดูแลระบบ</h2></div></div>`; return; }
  document.getElementById("main").innerHTML = `<div class="admin-layout"><aside class="admin-sidebar"><button class="active" data-admin-module="overview">ภาพรวม</button><button data-admin-module="news">ข่าวสาร</button><button data-admin-module="activities">กิจกรรม</button><button data-admin-module="projects">โครงการ</button><button data-admin-module="achievements">ผลงาน</button><button data-admin-module="knowledge">Knowledge</button><button data-admin-module="suggestions">ข้อเสนอแนะ</button><button data-admin-module="users">ผู้ใช้งาน</button><button data-admin-module="files">ไฟล์</button><button data-admin-module="settings">ตั้งค่า</button><button data-admin-module="logs">Logs</button></aside><section class="admin-main" id="adminMain"></section></div>`;
  await renderAdmin("overview");
  document.querySelectorAll("[data-admin-module]").forEach(btn => btn.addEventListener("click", async () => {
    document.querySelectorAll("[data-admin-module]").forEach(x => x.classList.remove("active")); btn.classList.add("active"); await renderAdmin(btn.dataset.adminModule); setupPageMotion();
  }));
}
async function renderAdmin(moduleName) {
  const main = document.getElementById("adminMain");
  if (moduleName === "overview") {
    const [activities, projects, achievements] = await Promise.all([getModule("activities"), getModule("projects"), getModule("achievements")]);
    main.innerHTML = `<div class="admin-head"><div><h1 style="margin:0">Admin Dashboard</h1><p style="color:var(--muted)">ภาพรวมระบบ EARTH</p></div></div><div class="stats-grid" data-reveal><div class="stat"><div class="stat-value js-counter" data-count="${activities.length}">0</div><div class="stat-label">กิจกรรม</div></div><div class="stat"><div class="stat-value js-counter" data-count="${projects.length}">0</div><div class="stat-label">โครงการ</div></div><div class="stat"><div class="stat-value js-counter" data-count="${achievements.length}">0</div><div class="stat-label">ผลงาน</div></div><div class="stat"><div class="stat-value js-counter" data-count="89">0</div><div class="stat-label">สมาชิก</div></div></div>`;
    return;
  }
  const source = moduleName === "users"
    ? [{ id: "u1", name: "Earth User", email: "member@earth.local", role: "Member", status: "Approved" }, { id: "u2", name: "Academic Staff", email: "teacher@earth.local", role: "Teacher", status: "Approved" }]
    : state.cache[moduleName] || fallback[moduleName] || fallback.news;
  main.innerHTML = `<div class="admin-head"><h1 style="margin:0;text-transform:capitalize">${moduleName}</h1><button class="btn btn-primary" id="adminAdd">+ เพิ่มรายการ</button></div><div class="table-wrap"><table><thead><tr>${Object.keys(source[0] || { title: "ไม่มีข้อมูล" }).slice(0, 5).map(k => `<th>${escapeHtml(k)}</th>`).join("")}<th>จัดการ</th></tr></thead><tbody>${source.slice(0, 12).map(row => `<tr>${Object.entries(row).slice(0, 5).map(([, v]) => `<td>${escapeHtml(Array.isArray(v) ? v.join(", ") : String(v).slice(0, 60))}</td>`).join("")}<td><button class="icon-btn" title="แก้ไข" aria-label="แก้ไข">${svgIcon("pencil")}</button></td></tr>`).join("")}</tbody></table></div>`;
  document.getElementById("adminAdd").addEventListener("click", () => toast("ฟอร์มเพิ่มรายการจะเชื่อมต่อกับ Google Sheets"));
}

async function showNewsDetail(newsId) {
  const news = await getModule("news");
  const item = news.find(entry => String(entry.id) === newsId || encodeURIComponent(String(entry.id)) === newsId);
  if (!item) {
    toast("ไม่พบข่าวที่ต้องการ");
    location.hash = "news";
    return;
  }

  const content = document.getElementById("newsDetailContent");
  content.innerHTML = `<img class="detail-cover" src="${escapeHtml(editorialImage(item, "news"))}" data-cover-type="news" alt="" loading="eager"><div class="detail-byline">${fmtDate(item.date)}${item.author ? ` · ${escapeHtml(item.author)}` : ""}</div><h1 id="newsDetailTitle">${escapeHtml(item.title)}</h1><p>${escapeHtml(item.content || item.description || "")}</p>`;
  document.getElementById("newsDetailModal").classList.add("open");
}

async function router() {
  const request = ++state.routeRequest;
  const firstLoad = !state.siteReady;
  if (firstLoad) {
    await preloadMainData();
    if (request !== state.routeRequest) return;
    state.siteReady = true;
  } else {
    const main = document.getElementById("main");
    main.classList.add("page-transition-out");
    await new Promise(resolve => setTimeout(resolve, 180));
    if (request !== state.routeRequest) return;
  }

  const [route, routeId] = (location.hash.slice(1) || "home").split("/");
  if (route !== "home" && featuredShowcaseTimer) {
    clearInterval(featuredShowcaseTimer);
    featuredShowcaseTimer = null;
  }
  const detailModal = document.getElementById("newsDetailModal");
  if (route !== "news" || !routeId) detailModal.classList.remove("open");
  document.getElementById("footer").style.display = route === "admin" ? "none" : "block";
  renderHeader();
  window.scrollTo({ top: 0, behavior: "instant" });
  if (route === "home") await homePage();
  else if (route === "news") {
    await listPage("news");
    if (routeId && request === state.routeRequest) await showNewsDetail(routeId);
  }
  else if (["activities", "projects", "achievements", "knowledge"].includes(route)) await listPage(route);
  else if (route === "about") aboutPage();
  else if (route === "suggestions") suggestionsPage();
  else if (route === "academic") academicPage();
  else if (route === "admin") adminPage();
  else await homePage();
  if (request !== state.routeRequest) return;
  setupPageMotion();
  await dismissLoadingOverlay();
  requestAnimationFrame(() => document.getElementById("main").classList.remove("page-transition-out"));
}

async function globalSearch(query) {
  const container = document.getElementById("searchResults");
  if (!query.trim()) { container.innerHTML = `<div class="empty">พิมพ์คำค้นหาเพื่อเริ่มค้นหา</div>`; return; }
  const names = ["news", "activities", "projects", "achievements", "knowledge"].filter(n => roleCan(state.role, n === "knowledge" ? n : n));
  const lists = await Promise.all(names.map(getModule));
  const groups = ["ข่าวสาร", "กิจกรรม", "โครงการ", "ผลงาน", "Knowledge"];
  container.innerHTML = groups.map((label, i) => {
    const found = (lists[i] || []).filter(x => JSON.stringify(x).toLowerCase().includes(query.toLowerCase()));
    return found.length ? `<div class="result-group"><h3>${label}</h3>${found.slice(0, 8).map(x => `<a class="result-item" href="#${names[i]}"><strong>${escapeHtml(x.title)}</strong><div class="card-kicker">${escapeHtml(x.description || x.content || x.category || "")}</div></a>`).join("")}</div>` : "";
  }).join("") || `<div class="empty">ไม่พบผลลัพธ์สำหรับ “${escapeHtml(query)}”</div>`;
}

document.addEventListener("click", e => {
  const close = e.target.closest("[data-close-modal]");
  if (close) {
    const modal = close.closest(".modal");
    modal.classList.remove("open");
    if (modal.id === "newsDetailModal" && location.hash.startsWith("#news/")) location.hash = "news";
  }
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("open");
    if (e.target.id === "newsDetailModal" && location.hash.startsWith("#news/")) location.hash = "news";
  }
  if (e.target.closest("#mainNav a")) {
    document.getElementById("mainNav").classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
  }
  if (e.target.closest(".result-item")) document.getElementById("searchModal").classList.remove("open");
  if (e.target.closest("[data-open-login]")) document.getElementById("loginModal").classList.add("open");
  if (e.target.closest("[data-open-request]")) document.getElementById("requestModal").classList.add("open");
  if (e.target.closest("[data-open-profile]")) location.hash = "about";
  if (e.target.closest("[data-logout]")) {
    state.role = "guest";
    state.userName = "";
    state.userId = "";
    state.cache = {};
    renderHeader();
    if (location.hash === "#home" || !location.hash) router();
    else location.hash = "home";
    toast("ออกจากระบบแล้ว");
  }
});
document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  const errorElement = document.getElementById("loginError");
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  errorElement.hidden = true;
  submitButton.disabled = true;
  submitButton.textContent = "กำลังตรวจสอบ...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: new URLSearchParams({ action: "login", username, password }),
      cache: "no-store"
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const result = await response.json();
    if (result.status !== "success") {
      errorElement.textContent = result.message || "Invalid credentials";
      errorElement.hidden = false;
      return;
    }

    const role = String(result.role || "").trim().toLowerCase();
    if (!result.userId || !result.fullName || !["guest", "member", "teacher", "admin"].includes(role)) {
      throw new Error("Invalid authentication response");
    }

    state.role = role;
    state.userName = result.fullName;
    state.userId = result.userId;
    document.getElementById("loginModal").classList.remove("open");
    form.reset();
    renderHeader();
    if (state.role === "admin") location.hash = "admin";
    else if (location.hash === "#home" || !location.hash) await router();
    else location.hash = "home";
    toast("เข้าสู่ระบบสำเร็จ");
  } catch (error) {
    console.error("EARTH login failed:", error);
    errorElement.textContent = "ไม่สามารถเชื่อมต่อระบบเข้าสู่ระบบได้ กรุณาลองอีกครั้ง";
    errorElement.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "เข้าสู่ระบบ";
  }
});
document.getElementById("requestForm").addEventListener("submit", async e => {
  e.preventDefault(); const fd = new FormData(e.target);
  await api("requestAccess", "users", { fullName: fd.get("fullName"), email: fd.get("email"), reason: fd.get("reason") });
  document.getElementById("requestModal").classList.remove("open"); e.target.reset(); toast("ส่งคำขอเข้าถึงเรียบร้อย รอ Admin ตรวจสอบ");
});
document.getElementById("searchBtn").addEventListener("click", () => {
  document.getElementById("searchModal").classList.add("open");
  document.getElementById("globalSearch").focus();
});
document.getElementById("menuBtn").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("menuBtn").setAttribute("aria-expanded", String(isOpen));
});
document.getElementById("globalSearch").addEventListener("input", e => globalSearch(e.target.value));
document.addEventListener("keydown", event => {
  const target = event.target;
  const isTyping = target instanceof HTMLElement
    && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

  if (event.key === "Escape") {
    const openModal = document.querySelector(".modal.open");
    if (openModal) {
      openModal.classList.remove("open");
      if (openModal.id === "newsDetailModal" && location.hash.startsWith("#news/")) location.hash = "news";
    }
    const nav = document.getElementById("mainNav");
    nav.classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    return;
  }

  const searchShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
  const slashShortcut = event.key === "/" && !isTyping && !event.ctrlKey && !event.metaKey && !event.altKey;
  if (searchShortcut || slashShortcut) {
    event.preventDefault();
    document.getElementById("searchModal").classList.add("open");
    document.getElementById("globalSearch").focus();
  }
});
let scrollUpdatePending = false;
window.addEventListener("scroll", () => {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  requestAnimationFrame(() => {
    document.querySelector(".header").classList.toggle("is-compact", window.scrollY > 24);
    const progress = document.querySelector("#scrollProgress span");
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = `scaleX(${Math.min(1, window.scrollY / maxScroll)})`;
    const hero = document.querySelector(".hero");
    if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hero.style.setProperty("--hero-parallax", `${Math.min(window.scrollY * .08, 52)}px`);
    }
    scrollUpdatePending = false;
  });
}, { passive: true });
window.addEventListener("hashchange", router);
router();
