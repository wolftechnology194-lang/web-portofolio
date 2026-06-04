document.addEventListener('DOMContentLoaded', () => {

// ═══════════════════════════════════════════════════════════
// 1. ICON LIST (for icon picker)
// ═══════════════════════════════════════════════════════════
const FA_ICONS = [
  { n:'home',            c:'fa-solid fa-house' },
  { n:'user',            c:'fa-solid fa-user' },
  { n:'users',           c:'fa-solid fa-users' },
  { n:'star',            c:'fa-solid fa-star' },
  { n:'heart',           c:'fa-solid fa-heart' },
  { n:'check',           c:'fa-solid fa-check' },
  { n:'close xmark',     c:'fa-solid fa-xmark' },
  { n:'plus',            c:'fa-solid fa-plus' },
  { n:'search',          c:'fa-solid fa-magnifying-glass' },
  { n:'gear settings',   c:'fa-solid fa-gear' },
  { n:'info',            c:'fa-solid fa-circle-info' },
  { n:'bell',            c:'fa-solid fa-bell' },
  { n:'bookmark',        c:'fa-solid fa-bookmark' },
  { n:'calendar',        c:'fa-solid fa-calendar' },
  { n:'clock',           c:'fa-solid fa-clock' },
  { n:'download',        c:'fa-solid fa-download' },
  { n:'upload',          c:'fa-solid fa-upload' },
  { n:'pen edit',        c:'fa-solid fa-pen' },
  { n:'trash delete',    c:'fa-solid fa-trash' },
  { n:'eye view',        c:'fa-solid fa-eye' },
  { n:'lock',            c:'fa-solid fa-lock' },
  { n:'key',             c:'fa-solid fa-key' },
  { n:'shield',          c:'fa-solid fa-shield' },
  { n:'shield halved',   c:'fa-solid fa-shield-halved' },
  { n:'flag',            c:'fa-solid fa-flag' },
  { n:'award',           c:'fa-solid fa-award' },
  { n:'medal',           c:'fa-solid fa-medal' },
  { n:'trophy',          c:'fa-solid fa-trophy' },
  { n:'crown',           c:'fa-solid fa-crown' },
  { n:'fire',            c:'fa-solid fa-fire' },
  { n:'bolt lightning',  c:'fa-solid fa-bolt' },
  { n:'wand sparkles',   c:'fa-solid fa-wand-sparkles' },
  { n:'gem diamond',     c:'fa-solid fa-gem' },
  { n:'code',            c:'fa-solid fa-code' },
  { n:'globe world',     c:'fa-solid fa-globe' },
  { n:'laptop',          c:'fa-solid fa-laptop' },
  { n:'mobile phone',    c:'fa-solid fa-mobile-screen-button' },
  { n:'tablet',          c:'fa-solid fa-tablet-screen-button' },
  { n:'server',          c:'fa-solid fa-server' },
  { n:'database',        c:'fa-solid fa-database' },
  { n:'wifi',            c:'fa-solid fa-wifi' },
  { n:'microchip',       c:'fa-solid fa-microchip' },
  { n:'robot',           c:'fa-solid fa-robot' },
  { n:'print',           c:'fa-solid fa-print' },
  { n:'camera',          c:'fa-solid fa-camera-retro' },
  { n:'helicopter drone',c:'fa-solid fa-helicopter' },
  { n:'satellite',       c:'fa-solid fa-satellite' },
  { n:'graduation cap',  c:'fa-solid fa-graduation-cap' },
  { n:'book',            c:'fa-solid fa-book' },
  { n:'pen nib',         c:'fa-solid fa-pen-nib' },
  { n:'pencil',          c:'fa-solid fa-pencil' },
  { n:'chalkboard',      c:'fa-solid fa-chalkboard-user' },
  { n:'school',          c:'fa-solid fa-school' },
  { n:'certificate',     c:'fa-solid fa-certificate' },
  { n:'atom science',    c:'fa-solid fa-atom' },
  { n:'lightbulb idea',  c:'fa-solid fa-lightbulb' },
  { n:'sitemap org',     c:'fa-solid fa-sitemap' },
  { n:'users gear',      c:'fa-solid fa-users-gear' },
  { n:'building',        c:'fa-solid fa-building' },
  { n:'handshake',       c:'fa-solid fa-handshake' },
  { n:'chart line',      c:'fa-solid fa-chart-line' },
  { n:'bullseye target', c:'fa-solid fa-bullseye' },
  { n:'compass',         c:'fa-solid fa-compass' },
  { n:'briefcase',       c:'fa-solid fa-briefcase' },
  { n:'people group',    c:'fa-solid fa-people-group' },
  { n:'mountain',        c:'fa-solid fa-mountain' },
  { n:'campground',      c:'fa-solid fa-campground' },
  { n:'map',             c:'fa-solid fa-map' },
  { n:'motorcycle',      c:'fa-solid fa-motorcycle' },
  { n:'bicycle',         c:'fa-solid fa-bicycle' },
  { n:'car',             c:'fa-solid fa-car' },
  { n:'plane',           c:'fa-solid fa-plane' },
  { n:'ship',            c:'fa-solid fa-ship' },
  { n:'tree',            c:'fa-solid fa-tree' },
  { n:'leaf',            c:'fa-solid fa-leaf' },
  { n:'sun',             c:'fa-solid fa-sun' },
  { n:'moon',            c:'fa-solid fa-moon' },
  { n:'water',           c:'fa-solid fa-water' },
  { n:'palette art',     c:'fa-solid fa-palette' },
  { n:'paintbrush',      c:'fa-solid fa-paintbrush' },
  { n:'music note',      c:'fa-solid fa-music' },
  { n:'film movie',      c:'fa-solid fa-film' },
  { n:'video',           c:'fa-solid fa-video' },
  { n:'microphone',      c:'fa-solid fa-microphone' },
  { n:'guitar',          c:'fa-solid fa-guitar' },
  { n:'quote right',     c:'fa-solid fa-quote-right' },
  { n:'images gallery',  c:'fa-solid fa-images' },
  { n:'image photo',     c:'fa-solid fa-image' },
  { n:'envelope email',  c:'fa-solid fa-envelope' },
  { n:'phone',           c:'fa-solid fa-phone' },
  { n:'comment',         c:'fa-solid fa-comment' },
  { n:'paper plane',     c:'fa-solid fa-paper-plane' },
  { n:'share nodes',     c:'fa-solid fa-share-nodes' },
  { n:'link',            c:'fa-solid fa-link' },
  { n:'at email',        c:'fa-solid fa-at' },
  { n:'hashtag',         c:'fa-solid fa-hashtag' },
  { n:'newspaper',       c:'fa-solid fa-newspaper' },
  { n:'whatsapp',        c:'fa-brands fa-whatsapp' },
  { n:'instagram',       c:'fa-brands fa-instagram' },
  { n:'facebook',        c:'fa-brands fa-facebook' },
  { n:'twitter x',       c:'fa-brands fa-x-twitter' },
  { n:'tiktok',          c:'fa-brands fa-tiktok' },
  { n:'youtube',         c:'fa-brands fa-youtube' },
  { n:'linkedin',        c:'fa-brands fa-linkedin' },
  { n:'github',          c:'fa-brands fa-github' },
  { n:'mosque',          c:'fa-solid fa-mosque' },
  { n:'praying hands',   c:'fa-solid fa-hands-praying' },
  { n:'location pin',    c:'fa-solid fa-location-dot' },
  { n:'ruler height',    c:'fa-solid fa-ruler-vertical' },
  { n:'birthday cake',   c:'fa-solid fa-cake-candles' },
  { n:'gender',          c:'fa-solid fa-venus-mars' },
  { n:'arrow right',     c:'fa-solid fa-arrow-right' },
  { n:'check circle',    c:'fa-solid fa-circle-check' },
  { n:'box',             c:'fa-solid fa-box' },
  { n:'tag',             c:'fa-solid fa-tag' },
  { n:'external link',   c:'fa-solid fa-arrow-up-right-from-square' },
];

// ═══════════════════════════════════════════════════════════
// 2. ADMIN SECTIONS CONFIG
// ═══════════════════════════════════════════════════════════
const ADMIN_SECTIONS = [
  { id:'dashboard',     label:'Dashboard',       icon:'fa-gauge',       fields:null },
  { id:'hero',          label:'Hero',             icon:'fa-house',       fields:[
    { t:'image',    l:'Foto Profil',         img:'hero-avatar' },
    { t:'text',     l:'Badge Text',          id:'hero-badge' },
    { t:'text',     l:'Nama Lengkap',        id:'hero-name' },
    { t:'text',     l:'Subtitle / Gelar',    id:'hero-title' },
    { t:'textarea', l:'Kutipan (Quote)',      id:'hero-quote' },
    { t:'text',     l:'Tombol Primer',        id:'btn-hero-1' },
    { t:'text',     l:'Tombol Sekunder',      id:'btn-hero-2' },
    { t:'link',     l:'Link Unduh CV',        lk:'hero-cv' },
  ]},
  { id:'about',         label:'Tentang Saya',     icon:'fa-user',        fields:[
    { t:'div',  l:'Paragraf' },
    { t:'textarea', l:'Paragraf 1',          id:'about-p1' },
    { t:'textarea', l:'Paragraf 2',          id:'about-p2' },
    { t:'div',  l:'Statistik' },
    { t:'text', l:'Angka 1',                 id:'stat-num-1' },
    { t:'text', l:'Label 1',                 id:'stat-lbl-1' },
    { t:'text', l:'Angka 2',                 id:'stat-num-2' },
    { t:'text', l:'Label 2',                 id:'stat-lbl-2' },
    { t:'text', l:'Angka 3',                 id:'stat-num-3' },
    { t:'text', l:'Label 3',                 id:'stat-lbl-3' },
    { t:'text', l:'Angka 4',                 id:'stat-num-4' },
    { t:'text', l:'Label 4',                 id:'stat-lbl-4' },
    { t:'div',  l:'Informasi Pribadi' },
    { t:'text', l:'Tanggal Lahir',           id:'info-lahir' },
    { t:'text', l:'Jenis Kelamin',           id:'info-gender' },
    { t:'text', l:'Agama',                   id:'info-agama' },
    { t:'text', l:'Tinggi Badan',            id:'info-tinggi' },
    { t:'text', l:'Alamat',                  id:'info-alamat' },
    { t:'text', l:'Email',                   id:'info-email' },
    { t:'text', l:'WhatsApp',                id:'info-wa' },
    { t:'div',  l:'Visi & Misi' },
    { t:'icon', l:'Icon Visi',               ei:'vm-icon-1' },
    { t:'text', l:'Judul Visi',              id:'vm-title-1' },
    { t:'textarea', l:'Deskripsi Visi',      id:'vm-desc-1' },
    { t:'icon', l:'Icon Misi',               ei:'vm-icon-2' },
    { t:'text', l:'Judul Misi',              id:'vm-title-2' },
    { t:'textarea', l:'Deskripsi Misi',      id:'vm-desc-2' },
  ]},
  { id:'skills',        label:'Keahlian',         icon:'fa-star',        fields:[
    { t:'div',  l:'Skill 1' },
    { t:'icon', l:'Icon Skill 1',            ei:'skill-icon-1' },
    { t:'text', l:'Nama Skill 1',            id:'skill-name-1' },
    { t:'text', l:'Level / Tag',             id:'skill-tag-1' },
    { t:'div',  l:'Skill 2' },
    { t:'icon', l:'Icon Skill 2',            ei:'skill-icon-2' },
    { t:'text', l:'Nama Skill 2',            id:'skill-name-2' },
    { t:'text', l:'Level / Tag',             id:'skill-tag-2' },
    { t:'div',  l:'Skill 3' },
    { t:'icon', l:'Icon Skill 3',            ei:'skill-icon-3' },
    { t:'text', l:'Nama Skill 3',            id:'skill-name-3' },
    { t:'text', l:'Level / Tag',             id:'skill-tag-3' },
    { t:'div',  l:'Skill 4' },
    { t:'icon', l:'Icon Skill 4',            ei:'skill-icon-4' },
    { t:'text', l:'Nama Skill 4',            id:'skill-name-4' },
    { t:'text', l:'Level / Tag',             id:'skill-tag-4' },
    { t:'div',  l:'Hobi' },
    { t:'icon', l:'Icon Hobi 1',             ei:'hobi-icon-1' },
    { t:'text', l:'Nama Hobi 1',             id:'hobi-1' },
    { t:'icon', l:'Icon Hobi 2',             ei:'hobi-icon-2' },
    { t:'text', l:'Nama Hobi 2',             id:'hobi-2' },
    { t:'icon', l:'Icon Hobi 3',             ei:'hobi-icon-3' },
    { t:'text', l:'Nama Hobi 3',             id:'hobi-3' },
    { t:'icon', l:'Icon Hobi 4',             ei:'hobi-icon-4' },
    { t:'text', l:'Nama Hobi 4',             id:'hobi-4' },
  ]},
  { id:'portfolio',     label:'Karya / Proyek',   icon:'fa-briefcase',   fields:[
    { t:'div',      l:'Proyek 1' },
    { t:'image',    l:'Gambar Proyek 1',     img:'port-img-1' },
    { t:'text',     l:'Judul Proyek 1',      id:'port-title-1' },
    { t:'textarea', l:'Deskripsi',           id:'port-desc-1' },
    { t:'div',      l:'Proyek 2' },
    { t:'image',    l:'Gambar Proyek 2',     img:'port-img-2' },
    { t:'text',     l:'Judul Proyek 2',      id:'port-title-2' },
    { t:'textarea', l:'Deskripsi',           id:'port-desc-2' },
    { t:'div',      l:'Proyek 3' },
    { t:'image',    l:'Gambar Proyek 3',     img:'port-img-3' },
    { t:'text',     l:'Judul Proyek 3',      id:'port-title-3' },
    { t:'textarea', l:'Deskripsi',           id:'port-desc-3' },
  ]},
  { id:'services',      label:'Layanan',           icon:'fa-handshake',   fields:[
    { t:'div',      l:'Layanan 1' },
    { t:'icon',     l:'Icon Layanan 1',      ei:'svc-icon-1' },
    { t:'text',     l:'Nama Layanan 1',      id:'biz-name-1' },
    { t:'textarea', l:'Deskripsi Layanan 1', id:'biz-desc-1' },
    { t:'div',      l:'Layanan 2' },
    { t:'icon',     l:'Icon Layanan 2',      ei:'svc-icon-2' },
    { t:'text',     l:'Nama Layanan 2',      id:'biz-name-2' },
    { t:'textarea', l:'Deskripsi Layanan 2', id:'biz-desc-2' },
  ]},
  { id:'education',     label:'Pendidikan',        icon:'fa-graduation-cap', fields:[
    { t:'div',  l:'Pendidikan 1' },
    { t:'text', l:'Tahun',                   id:'edu-year-1' },
    { t:'text', l:'Nama Institusi',          id:'edu-school-1' },
    { t:'text', l:'Detail',                  id:'edu-detail-1' },
    { t:'div',  l:'Pendidikan 2' },
    { t:'text', l:'Tahun',                   id:'edu-year-2' },
    { t:'text', l:'Nama Institusi',          id:'edu-school-2' },
    { t:'text', l:'Detail',                  id:'edu-detail-2' },
    { t:'div',  l:'Pendidikan 3' },
    { t:'text', l:'Tahun',                   id:'edu-year-3' },
    { t:'text', l:'Nama Institusi',          id:'edu-school-3' },
    { t:'text', l:'Detail',                  id:'edu-detail-3' },
    { t:'div',  l:'Pendidikan 4' },
    { t:'text', l:'Tahun',                   id:'edu-year-4' },
    { t:'text', l:'Nama Institusi',          id:'edu-school-4' },
    { t:'text', l:'Detail',                  id:'edu-detail-4' },
  ]},
  { id:'experience',    label:'Pengalaman',         icon:'fa-building',    fields:[
    { t:'div',  l:'Organisasi / Kerja 1' },
    { t:'icon', l:'Icon',                    ei:'org-icon-1' },
    { t:'text', l:'Periode',                 id:'org-period-1' },
    { t:'text', l:'Jabatan',                 id:'org-role-1' },
    { t:'text', l:'Organisasi / Tempat',     id:'org-place-1' },
    { t:'div',  l:'Organisasi / Kerja 2' },
    { t:'icon', l:'Icon',                    ei:'org-icon-2' },
    { t:'text', l:'Periode',                 id:'org-period-2' },
    { t:'text', l:'Jabatan',                 id:'org-role-2' },
    { t:'text', l:'Organisasi / Tempat',     id:'org-place-2' },
    { t:'div',  l:'Organisasi / Kerja 3' },
    { t:'icon', l:'Icon',                    ei:'org-icon-3' },
    { t:'text', l:'Periode',                 id:'org-period-3' },
    { t:'text', l:'Jabatan',                 id:'org-role-3' },
    { t:'text', l:'Organisasi / Tempat',     id:'org-place-3' },
    { t:'div',  l:'Organisasi / Kerja 4' },
    { t:'icon', l:'Icon',                    ei:'org-icon-4' },
    { t:'text', l:'Periode',                 id:'org-period-4' },
    { t:'text', l:'Jabatan',                 id:'org-role-4' },
    { t:'text', l:'Organisasi / Tempat',     id:'org-place-4' },
    { t:'div',  l:'Organisasi / Kerja 5' },
    { t:'icon', l:'Icon',                    ei:'org-icon-5' },
    { t:'text', l:'Periode',                 id:'org-period-5' },
    { t:'text', l:'Jabatan',                 id:'org-role-5' },
    { t:'text', l:'Organisasi / Tempat',     id:'org-place-5' },
    { t:'div',  l:'Organisasi / Kerja 6' },
    { t:'icon', l:'Icon',                    ei:'org-icon-6' },
    { t:'text', l:'Periode',                 id:'org-period-6' },
    { t:'text', l:'Jabatan',                 id:'org-role-6' },
    { t:'text', l:'Organisasi / Tempat',     id:'org-place-6' },
  ]},
  { id:'achievements',  label:'Prestasi',           icon:'fa-trophy',      fields:[
    { t:'div',  l:'Prestasi 1' },
    { t:'icon', l:'Icon Prestasi 1',         ei:'ach-icon-1' },
    { t:'text', l:'Judul',                   id:'ach-title-1' },
    { t:'text', l:'Sub-judul / Keterangan',  id:'ach-sub-1' },
    { t:'div',  l:'Prestasi 2' },
    { t:'icon', l:'Icon Prestasi 2',         ei:'ach-icon-2' },
    { t:'text', l:'Judul',                   id:'ach-title-2' },
    { t:'text', l:'Sub-judul / Keterangan',  id:'ach-sub-2' },
    { t:'div',  l:'Prestasi 3' },
    { t:'icon', l:'Icon Prestasi 3',         ei:'ach-icon-3' },
    { t:'text', l:'Judul',                   id:'ach-title-3' },
    { t:'text', l:'Sub-judul / Keterangan',  id:'ach-sub-3' },
    { t:'div',  l:'Prestasi 4' },
    { t:'icon', l:'Icon Prestasi 4',         ei:'ach-icon-4' },
    { t:'text', l:'Judul',                   id:'ach-title-4' },
    { t:'text', l:'Sub-judul / Keterangan',  id:'ach-sub-4' },
    { t:'div',  l:'Prestasi 5' },
    { t:'icon', l:'Icon Prestasi 5',         ei:'ach-icon-5' },
    { t:'text', l:'Judul',                   id:'ach-title-5' },
    { t:'text', l:'Sub-judul / Keterangan',  id:'ach-sub-5' },
  ]},
  { id:'blog',          label:'Blog',                icon:'fa-newspaper',   fields:[
    { t:'div',      l:'Artikel 1' },
    { t:'image',    l:'Gambar Artikel 1',    img:'blog-img-1' },
    { t:'text',     l:'Meta (Kategori • Tanggal)', id:'blog-meta-1' },
    { t:'text',     l:'Judul Artikel 1',     id:'blog-title-1' },
    { t:'textarea', l:'Deskripsi',           id:'blog-desc-1' },
    { t:'div',      l:'Artikel 2' },
    { t:'image',    l:'Gambar Artikel 2',    img:'blog-img-2' },
    { t:'text',     l:'Meta (Kategori • Tanggal)', id:'blog-meta-2' },
    { t:'text',     l:'Judul Artikel 2',     id:'blog-title-2' },
    { t:'textarea', l:'Deskripsi',           id:'blog-desc-2' },
  ]},
  { id:'testimonials',  label:'Testimoni',           icon:'fa-quote-right', fields:[
    { t:'div',      l:'Testimoni 1' },
    { t:'image',    l:'Foto Profil 1',       img:'testi-ava-1' },
    { t:'text',     l:'Nama',                id:'testi-name-1' },
    { t:'text',     l:'Peran / Jabatan',     id:'testi-role-1' },
    { t:'textarea', l:'Teks Testimoni',      id:'testi-txt-1' },
    { t:'div',      l:'Testimoni 2' },
    { t:'image',    l:'Foto Profil 2',       img:'testi-ava-2' },
    { t:'text',     l:'Nama',                id:'testi-name-2' },
    { t:'text',     l:'Peran / Jabatan',     id:'testi-role-2' },
    { t:'textarea', l:'Teks Testimoni',      id:'testi-txt-2' },
  ]},
  { id:'gallery',       label:'Galeri',              icon:'fa-images',      fields:[
    { t:'image', l:'Gambar Galeri 1',        img:'gal-img-1' },
    { t:'image', l:'Gambar Galeri 2',        img:'gal-img-2' },
    { t:'image', l:'Gambar Galeri 3',        img:'gal-img-3' },
    { t:'image', l:'Gambar Galeri 4',        img:'gal-img-4' },
  ]},
  { id:'contact',       label:'Kontak',              icon:'fa-envelope',    fields:[
    { t:'textarea', l:'Deskripsi Kontak',    id:'contact-desc' },
    { t:'text',     l:'Tampilkan Email',     id:'link-email-text' },
    { t:'text',     l:'Tampilkan WhatsApp',  id:'link-wa-text' },
    { t:'text',     l:'TikTok Username',     id:'link-tiktok-text' },
    { t:'text',     l:'WhatsApp Bisnis',     id:'link-wab-text' },
    { t:'div',      l:'Call-to-Action Box' },
    { t:'text',     l:'Judul CTA',           id:'cta-title' },
    { t:'textarea', l:'Deskripsi CTA',       id:'cta-desc' },
    { t:'div',      l:'Footer' },
    { t:'text',     l:'Teks Footer',         id:'footer-text' },
  ]},
  { id:'settings',      label:'Pengaturan',          icon:'fa-gear',        fields:null },
];

// ═══════════════════════════════════════════════════════════
// 3. LOAD SAVED DATA (Local + Cloudflare)
// ═══════════════════════════════════════════════════════════
// GANTI URL DI BAWAH INI DENGAN URL CLOUDFLARE WORKER ANDA JIKA SUDAH DEPLOY
// Contoh: const CLOUDFLARE_API_URL = 'https://portfolio-api.username.workers.dev';
const CLOUDFLARE_API_URL = '';

async function loadData() {
    let savedData = {};
    
    // 1. Coba ambil dari Cloudflare dulu jika URL sudah diset
    if (CLOUDFLARE_API_URL) {
        try {
            const res = await fetch(`${CLOUDFLARE_API_URL}/data`);
            if (res.ok) {
                savedData = await res.json();
                // Update local storage sebagai backup
                localStorage.setItem('portfolioData_v2', JSON.stringify(savedData));
            }
        } catch (e) {
            console.warn('Gagal mengambil data dari Cloudflare, menggunakan backup lokal');
        }
    }
    
    // 2. Jika gagal/kosong, ambil dari local storage
    if (Object.keys(savedData).length === 0) {
        savedData = JSON.parse(localStorage.getItem('portfolioData_v2')) || {};
    }

    Object.keys(savedData).forEach(id => {
        const val = savedData[id];
        if (!val && val !== 0) return; // Skip empty/null/undefined to preserve defaults
        if (id.startsWith('img_')) {
            const el = document.querySelector(`[data-edit-img="${id.substring(4)}"]`);
            if (el) el.src = val;
        } else if (id.startsWith('link_')) {
            const el = document.querySelector(`[data-edit-link="${id.substring(5)}"]`);
            if (el) el.href = val;
        } else if (id.startsWith('icon_')) {
            const el = document.querySelector(`[data-edit-icon="${id.substring(5)}"]`);
            if (el) el.className = val;
        } else {
            const el = document.querySelector(`[data-edit-id="${id}"]`);
            if (el) el.innerHTML = val;
        }
    });
}

// Panggil fungsi load saat halaman dimuat
loadData();

// ═══════════════════════════════════════════════════════════
// 4. DYNAMIC LINKS (from saved phone/email data)
// ═══════════════════════════════════════════════════════════
function updateDynamicLinks() {
    const emailText = document.querySelector('[data-edit-id="link-email-text"]')?.textContent;
    if (emailText) {
        const el = document.getElementById('link-email');
        if (el) el.href = `mailto:${emailText.trim()}`;
    }
    const waText = document.querySelector('[data-edit-id="link-wa-text"]')?.textContent;
    if (waText) {
        const clean = waText.replace(/[^0-9]/g, '');
        const url = `https://wa.me/62${clean.substring(1)}`;
        const wa = document.getElementById('link-wa');
        const btnWa = document.getElementById('btn-wa');
        if (wa) wa.href = url;
        if (btnWa) btnWa.href = url;
    }
    const tiktokText = document.querySelector('[data-edit-id="link-tiktok-text"]')?.textContent;
    if (tiktokText) {
        const el = document.getElementById('link-tiktok');
        if (el) el.href = `https://tiktok.com/@${tiktokText.trim().replace(/^@/, '')}`;
    }
    const wabText = document.querySelector('[data-edit-id="link-wab-text"]')?.textContent;
    if (wabText) {
        const clean = wabText.replace(/[^0-9]/g, '');
        if (clean.length > 5) {
            const el = document.getElementById('link-wab');
            if (el) el.href = `https://wa.me/62${clean.substring(1)}`;
        }
    }
}
updateDynamicLinks();

// ═══════════════════════════════════════════════════════════
// 5. MODAL LOGIC
// ═══════════════════════════════════════════════════════════
window.openModal = id => {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
};
window.closeModal = suf => {
    document.getElementById('modal-' + suf).classList.remove('active');
    document.body.style.overflow = '';
};
window.closeModalOnOutside = (e, suf) => {
    if (e.target.classList.contains('modal-overlay')) window.closeModal(suf);
};

// ═══════════════════════════════════════════════════════════
// 6. TOAST
// ═══════════════════════════════════════════════════════════
const toast = document.getElementById('toast');
function showToast(msg, color) {
    toast.textContent = msg;
    toast.style.background = color || 'var(--gold)';
    toast.style.color = color ? '#fff' : '#0A0C12';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ═══════════════════════════════════════════════════════════
// 7. ADMIN ACCESS — CLICK LOGO 5x
// ═══════════════════════════════════════════════════════════
const adminTriggerBtn = document.getElementById('adminTriggerBtn');
const brandLogo       = document.getElementById('brandLogo');
let logoClicks = 0, logoTimer;

function unlockAdmin() {
    sessionStorage.setItem('adminAccess', 'granted');
    if (adminTriggerBtn) adminTriggerBtn.classList.add('visible');
}
if (sessionStorage.getItem('adminAccess') === 'granted') unlockAdmin();

brandLogo?.addEventListener('click', e => {
    if (sessionStorage.getItem('adminAccess') === 'granted') return;
    e.preventDefault();
    logoClicks++;
    clearTimeout(logoTimer);
    if (logoClicks >= 5) {
        const storedPwd = localStorage.getItem('adminPassword') || 'zidan123';
        const pwd = prompt('Akses Admin Tersembunyi.\nMasukkan Password:');
        if (pwd === storedPwd) {
            unlockAdmin();
            showToast('✅ Akses Admin Dibuka!');
            openAdminPanel();
        } else if (pwd !== null) {
            showToast('❌ Password Salah!', '#e53935');
        }
        logoClicks = 0;
    } else {
        logoTimer = setTimeout(() => logoClicks = 0, 2500);
    }
});

// ═══════════════════════════════════════════════════════════
// 8. ADMIN PANEL
// ═══════════════════════════════════════════════════════════
const adminPanel    = document.getElementById('adminPanel');
const adminBackdrop = document.getElementById('adminBackdrop');
const adminClose    = document.getElementById('adminClose');
const adminContent  = document.getElementById('adminContent');
const adminSectionTitle = document.getElementById('adminSectionTitle');
const adminSectionDesc  = document.getElementById('adminSectionDesc');
let currentAdminSection = 'dashboard';

function openAdminPanel() {
    adminPanel.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderAdminNav();
    renderAdminSection(currentAdminSection);
}
function closeAdminPanel() {
    adminPanel.classList.remove('open');
    document.body.style.overflow = '';
}

adminTriggerBtn?.addEventListener('click', openAdminPanel);
adminClose?.addEventListener('click', closeAdminPanel);
adminBackdrop?.addEventListener('click', closeAdminPanel);

// ── Nav ──
function renderAdminNav() {
    const nav = document.getElementById('adminNav');
    if (!nav) return;
    const groups = [
        { lbl:'Konten',    ids:['dashboard','hero','about','skills','portfolio','services'] },
        { lbl:'Info',      ids:['education','experience','achievements'] },
        { lbl:'Media',     ids:['blog','testimonials','gallery'] },
        { lbl:'Lain-lain', ids:['contact','settings'] },
    ];
    nav.innerHTML = groups.map(g => `
        <div class="admin-nav-label">${g.lbl}</div>
        ${g.ids.map(id => {
            const s = ADMIN_SECTIONS.find(x => x.id === id);
            if (!s) return '';
            return `<button class="admin-nav-btn ${currentAdminSection === id ? 'active' : ''}" onclick="adminGoTo('${id}')">
                <i class="fa-solid ${s.icon}"></i><span>${s.label}</span>
            </button>`;
        }).join('')}
    `).join('');
}

window.adminGoTo = id => {
    currentAdminSection = id;
    renderAdminNav();
    renderAdminSection(id);
};

// ── Render Section ──
function renderAdminSection(id) {
    const s = ADMIN_SECTIONS.find(x => x.id === id);
    if (!s) return;
    adminSectionTitle.textContent = s.label;

    if (id === 'dashboard') {
        adminSectionDesc.textContent = 'Kelola semua konten portofolio Anda';
        adminContent.innerHTML = buildDashboard();
        return;
    }
    if (id === 'settings') {
        adminSectionDesc.textContent = 'Pengaturan & keamanan admin panel';
        adminContent.innerHTML = buildSettings();
        return;
    }

    adminSectionDesc.textContent = `Edit konten bagian ${s.label}`;
    adminContent.innerHTML = buildFields(s.fields);
    attachFieldListeners();
}

// ── Dashboard ──
function buildDashboard() {
    const texts  = document.querySelectorAll('[data-edit-id]').length;
    const imgs   = document.querySelectorAll('[data-edit-img]').length;
    const icons  = document.querySelectorAll('[data-edit-icon]').length;
    const saved  = localStorage.getItem('portfolioSavedAt') || '—';

    return `
    <div class="admin-dashboard-grid">
        <div class="admin-stat-card"><div class="admin-stat-icon"><i class="fa-solid fa-pen"></i></div>
            <div class="admin-stat-value">${texts}</div><div class="admin-stat-label">Teks Editable</div></div>
        <div class="admin-stat-card"><div class="admin-stat-icon"><i class="fa-solid fa-image"></i></div>
            <div class="admin-stat-value">${imgs}</div><div class="admin-stat-label">Gambar</div></div>
        <div class="admin-stat-card"><div class="admin-stat-icon"><i class="fa-solid fa-icons"></i></div>
            <div class="admin-stat-value">${icons}</div><div class="admin-stat-label">Icon</div></div>
        <div class="admin-stat-card"><div class="admin-stat-icon"><i class="fa-solid fa-floppy-disk"></i></div>
            <div class="admin-stat-value" style="font-size:11px;color:var(--gold);margin-top:2px">${saved}</div>
            <div class="admin-stat-label">Terakhir Disimpan</div></div>
    </div>
    <div class="admin-field-group-title"><i class="fa-solid fa-bolt"></i> Akses Cepat</div>
    <div class="admin-quick-grid">
        ${ADMIN_SECTIONS.filter(s => s.id !== 'dashboard').map(s => `
        <button class="admin-quick-btn" onclick="adminGoTo('${s.id}')">
            <div class="admin-quick-icon"><i class="fa-solid ${s.icon}"></i></div>
            <div><div class="admin-quick-name">${s.label}</div>
            <div class="admin-quick-sub">Edit konten ini</div></div>
        </button>`).join('')}
    </div>`;
}

// ── Settings ──
function buildSettings() {
    return `
    <div class="admin-field-group-title"><i class="fa-solid fa-lock"></i> Ganti Password Admin</div>
    <div class="admin-field">
        <div class="admin-field-label">Password Lama</div>
        <input type="password" class="admin-field-input" id="oldPwdInput" placeholder="Masukkan password lama">
    </div>
    <div class="admin-field">
        <div class="admin-field-label">Password Baru</div>
        <input type="password" class="admin-field-input" id="newPwdInput" placeholder="Password baru (min. 6 karakter)">
    </div>
    <div class="admin-field">
        <div class="admin-field-label">Konfirmasi Password Baru</div>
        <input type="password" class="admin-field-input" id="cfmPwdInput" placeholder="Ulangi password baru">
    </div>
    <button class="admin-btn-save-all" onclick="changeAdminPwd()" style="width:auto;padding:10px 22px;margin-bottom:2rem">
        <i class="fa-solid fa-key"></i><span>Ubah Password</span>
    </button>

    <div class="admin-field-group-title"><i class="fa-solid fa-database"></i> Backup & Restore</div>
    <div class="admin-settings-btn-row">
        <button class="admin-settings-action-btn" onclick="doExport()">
            <i class="fa-solid fa-download"></i> Export JSON</button>
        <button class="admin-settings-action-btn" onclick="document.getElementById('importFileInput').click()">
            <i class="fa-solid fa-upload"></i> Import JSON</button>
        <button class="admin-settings-action-btn danger" onclick="doReset()">
            <i class="fa-solid fa-rotate-left"></i> Reset Semua</button>
    </div>

    <div class="admin-field-group-title" style="margin-top:2rem"><i class="fa-solid fa-circle-info"></i> Panduan Admin</div>
    <div class="admin-settings-info">
        <p>🔐 Akses Admin: Klik logo navbar 5x lalu masukkan password<br>
           ✏️ Edit teks: Ketik di kolom input, perubahan langsung terlihat<br>
           🖼️ Ganti foto: Klik "Upload Foto" untuk pilih dari komputer<br>
           🎨 Ganti icon: Klik "Pilih Icon" untuk icon picker visual<br>
           💾 Klik "Simpan Semua" agar perubahan tersimpan permanen<br>
           📤 Export JSON sebelum reset sebagai cadangan data</p>
    </div>`;
}

// ── Build Fields HTML ──
function buildFields(fields) {
    let html = '<div class="admin-fields-wrapper">';
    fields.forEach(f => {
        if (f.t === 'div') {
            html += `</div><div class="admin-field-group-title"><i class="fa-solid fa-chevron-right"></i> ${f.l}</div><div class="admin-fields-wrapper">`;
            return;
        }
        
        let fieldClass = (f.t === 'textarea' || f.t === 'image' || f.t === 'icon') ? 'admin-field full-width' : 'admin-field';

        if (f.t === 'text' || f.t === 'textarea') {
            const el  = document.querySelector(`[data-edit-id="${f.id}"]`);
            // Escape special HTML chars to prevent breaking inputs
            const val = el ? (el.innerHTML || '').replace(/&/g, '&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;') : '';
            if (f.t === 'textarea') {
                html += `<div class="${fieldClass}">
                    <div class="admin-field-label">${f.l}</div>
                    <textarea class="admin-field-input admin-field-textarea" data-edit-id="${f.id}">${val}</textarea>
                </div>`;
            } else {
                html += `<div class="${fieldClass}">
                    <div class="admin-field-label">${f.l}</div>
                    <input type="text" class="admin-field-input" data-edit-id="${f.id}" value="${val}">
                </div>`;
            }
        }
        else if (f.t === 'link') {
            const el  = document.querySelector(`[data-edit-link="${f.lk}"]`);
            const val = el ? (el.getAttribute('href') || '').replace(/"/g,'&quot;') : '';
            html += `<div class="${fieldClass}">
                <div class="admin-field-label">${f.l}</div>
                <input type="text" class="admin-field-input" data-edit-link="${f.lk}" value="${val === '#' ? '' : val}" placeholder="https://...">
            </div>`;
        }
        else if (f.t === 'image') {
            const el  = document.querySelector(`[data-edit-img="${f.img}"]`);
            const src = el ? el.src : '';
            html += `<div class="${fieldClass}">
                <div class="admin-field-label">${f.l}</div>
                <div class="admin-image-field">
                    <img class="admin-image-preview" id="aprev_${f.img}" src="${src}" alt="preview">
                    <div class="admin-image-controls">
                        <button class="admin-btn-upload" onclick="triggerUpload('${f.img}')">
                            <i class="fa-solid fa-upload"></i> Upload dari Komputer
                        </button>
                        <input type="text" class="admin-field-input" data-edit-img="${f.img}"
                            placeholder="...atau tempel URL gambar di sini"
                            value="${src.startsWith('data:') ? '' : src}">
                    </div>
                </div>
            </div>`;
        }
        else if (f.t === 'icon') {
            const el  = document.querySelector(`[data-edit-icon="${f.ei}"]`);
            const cls = el ? el.className : 'fa-solid fa-question';
            html += `<div class="${fieldClass}">
                <div class="admin-field-label">${f.l}</div>
                <div class="admin-icon-field">
                    <div class="admin-icon-preview" id="iprev_${f.ei}">
                        <i class="${cls}"></i>
                    </div>
                    <button class="admin-btn-pick" onclick="openIconPicker('${f.ei}')">
                        <i class="fa-solid fa-icons"></i> Pilih Icon
                    </button>
                    <span class="admin-icon-cls" id="icls_${f.ei}">${cls}</span>
                </div>
            </div>`;
        }
    });
    html += '</div>';
    
    // Clean up empty wrappers
    return html.replace('<div class="admin-fields-wrapper"></div>', '');
}

// ── Attach Live-Preview Listeners ──
function attachFieldListeners() {
    // Text / Textarea live update
    adminContent.querySelectorAll('[data-edit-id]').forEach(inp => {
        const targetId = inp.dataset.editId;
        inp.addEventListener('input', () => {
            const pageEl = document.querySelector(`[data-edit-id="${targetId}"]`);
            if (pageEl) pageEl.innerHTML = inp.value;
        });
    });
    // Link live update
    adminContent.querySelectorAll('[data-edit-link]').forEach(inp => {
        const lkId = inp.dataset.editLink;
        inp.addEventListener('input', () => {
            const pageEl = document.querySelector(`[data-edit-link="${lkId}"]`);
            if (pageEl) pageEl.href = inp.value;
        });
    });
    // Image URL live update
    adminContent.querySelectorAll('[data-edit-img]').forEach(inp => {
        const imgId = inp.dataset.editImg;
        inp.addEventListener('input', () => {
            const val = inp.value.trim();
            if (val) {
                const pageEl = document.querySelector(`[data-edit-img="${imgId}"]`);
                if (pageEl) pageEl.src = val;
                const prevEl = document.getElementById('aprev_' + imgId);
                if (prevEl) prevEl.src = val;
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════
// 9. IMAGE UPLOAD
// ═══════════════════════════════════════════════════════════
let currentUploadTarget = null;
const imageFileInput = document.getElementById('imageFileInput');

window.triggerUpload = imgId => {
    currentUploadTarget = imgId;
    imageFileInput.value = '';
    imageFileInput.click();
};

imageFileInput?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !currentUploadTarget) return;
    compressImage(file, 900, 700, 0.82, dataUrl => {
        const pageEl = document.querySelector(`[data-edit-img="${currentUploadTarget}"]`);
        if (pageEl) pageEl.src = dataUrl;
        const prevEl = document.getElementById('aprev_' + currentUploadTarget);
        if (prevEl) prevEl.src = dataUrl;
        // Also clear the URL input to avoid confusion
        const urlInp = adminContent.querySelector(`[data-edit-img="${currentUploadTarget}"]`);
        if (urlInp && urlInp.tagName === 'INPUT') urlInp.value = '';
        showToast('✅ Foto berhasil diunggah!');
    });
});

function compressImage(file, maxW, maxH, q, cb) {
    const reader = new FileReader();
    reader.onload = e => {
        const img = new Image();
        img.onload = () => {
            let w = img.width, h = img.height;
            if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
            if (h > maxH) { w = Math.round(w * maxH / h); h = maxH; }
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            // Gunakan webp agar transparansi PNG tidak berubah jadi hitam (JPEG tidak mendukung transparansi)
            const mimeType = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
            cb(c.toDataURL(mimeType, q));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// ═══════════════════════════════════════════════════════════
// 10. ICON PICKER
// ═══════════════════════════════════════════════════════════
const iconPickerModal   = document.getElementById('iconPickerModal');
const iconPickerGrid    = document.getElementById('iconPickerGrid');
const iconPickerSearch  = document.getElementById('iconPickerSearch');
const iconPickerPreview = document.getElementById('iconPickerPreview');
const iconPickerName    = document.getElementById('iconPickerName');
const iconPickerConfirm = document.getElementById('iconPickerConfirm');
const iconPickerClose   = document.getElementById('iconPickerClose');

let pickerTarget    = null; // edit-icon ID
let pickerSelected  = null; // { n, c }

window.openIconPicker = eiId => {
    pickerTarget = eiId;
    pickerSelected = null;
    renderIconGrid('');
    iconPickerSearch.value = '';
    iconPickerPreview.innerHTML = '<i class="fa-solid fa-question"></i>';
    if (iconPickerName) iconPickerName.textContent = 'Belum dipilih';
    iconPickerModal.classList.add('open');
};

iconPickerClose?.addEventListener('click', () => iconPickerModal.classList.remove('open'));
iconPickerModal?.addEventListener('click', e => {
    if (e.target === iconPickerModal) iconPickerModal.classList.remove('open');
});

iconPickerSearch?.addEventListener('input', e => renderIconGrid(e.target.value.toLowerCase()));

function renderIconGrid(q) {
    const filtered = q ? FA_ICONS.filter(i => i.n.includes(q)) : FA_ICONS;
    iconPickerGrid.innerHTML = filtered.map(i => `
        <div class="ip-item ${pickerSelected?.c === i.c ? 'selected' : ''}" onclick="selectIcon('${i.c}','${i.n}')">
            <i class="${i.c}"></i><span>${i.n}</span>
        </div>
    `).join('') || '<div style="color:var(--muted);font-size:13px;padding:1rem;grid-column:1/-1">Tidak ada hasil</div>';
}

window.selectIcon = (cls, name) => {
    pickerSelected = { c: cls, n: name };
    renderIconGrid(iconPickerSearch.value.toLowerCase());
    iconPickerPreview.innerHTML = `<i class="${cls}"></i>`;
    if (iconPickerName) iconPickerName.textContent = name;
};

iconPickerConfirm?.addEventListener('click', () => {
    if (!pickerSelected || !pickerTarget) {
        showToast('⚠️ Pilih icon terlebih dahulu!', '#f5a623');
        return;
    }
    // Update page element
    const pageEl = document.querySelector(`[data-edit-icon="${pickerTarget}"]`);
    if (pageEl) pageEl.className = pickerSelected.c;
    // Update admin preview
    const prevEl = document.getElementById('iprev_' + pickerTarget);
    if (prevEl) prevEl.innerHTML = `<i class="${pickerSelected.c}"></i>`;
    const clsEl = document.getElementById('icls_' + pickerTarget);
    if (clsEl) clsEl.textContent = pickerSelected.c;

    iconPickerModal.classList.remove('open');
    showToast('✅ Icon berhasil diubah!');
});

// ═══════════════════════════════════════════════════════════
// 11. SAVE ALL
// ═══════════════════════════════════════════════════════════
document.getElementById('adminSaveAll')?.addEventListener('click', saveAll);

async function saveAll() {
    const btnSave = document.getElementById('adminSaveAll');
    if (btnSave) {
        btnSave.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Menyimpan...';
        btnSave.style.pointerEvents = 'none';
    }

    const data = {};
    // Text
    document.querySelectorAll('[data-edit-id]').forEach(el => {
        data[el.getAttribute('data-edit-id')] = el.innerHTML;
    });
    // Images
    document.querySelectorAll('[data-edit-img]').forEach(img => {
        data['img_' + img.getAttribute('data-edit-img')] = img.getAttribute('src');
    });
    // Links
    document.querySelectorAll('[data-edit-link]').forEach(lk => {
        data['link_' + lk.getAttribute('data-edit-link')] = lk.getAttribute('href');
    });
    // Icons
    document.querySelectorAll('[data-edit-icon]').forEach(ic => {
        data['icon_' + ic.getAttribute('data-edit-icon')] = ic.className;
    });

    try {
        const payload = JSON.stringify(data);
        
        // Simpan ke lokal dulu sebagai backup
        localStorage.setItem('portfolioData_v2', payload);
        localStorage.setItem('portfolioSavedAt', new Date().toLocaleString('id-ID'));
        
        let msg = '✅ Semua perubahan berhasil disimpan (Lokal)!';

        // Jika URL Cloudflare diset, kirim data ke API
        if (CLOUDFLARE_API_URL) {
            const res = await fetch(`${CLOUDFLARE_API_URL}/data`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: payload
            });
            
            if (res.ok) {
                msg = '☁️ Semua perubahan berhasil disimpan ke Cloudflare!';
            } else {
                throw new Error('Gagal upload ke Cloud');
            }
        }

        updateDynamicLinks();
        showToast(msg);
    } catch (err) {
        console.error(err);
        showToast('❌ Penyimpanan Cloud gagal, tapi data tersimpan di Lokal.', '#e53935');
    } finally {
        if (btnSave) {
            btnSave.innerHTML = '<i class="fa-solid fa-save"></i> Simpan Perubahan';
            btnSave.style.pointerEvents = 'auto';
        }
    }
}

// ═══════════════════════════════════════════════════════════
// 12. RESET
// ═══════════════════════════════════════════════════════════
function doReset() {
    if (confirm('Apakah Anda yakin ingin mereset SEMUA konten ke default aslinya?\n\nSemua perubahan yang belum di-export akan hilang!')) {
        localStorage.removeItem('portfolioData_v2');
        localStorage.removeItem('portfolioSavedAt');
        location.reload();
    }
}
document.getElementById('adminReset')?.addEventListener('click', doReset);

// ═══════════════════════════════════════════════════════════
// 13. EXPORT / IMPORT
// ═══════════════════════════════════════════════════════════
function doExport() {
    const data = localStorage.getItem('portfolioData_v2') || '{}';
    const blob = new Blob([data], { type: 'application/json' });
    const a    = document.createElement('a');
    a.href     = URL.createObjectURL(blob);
    a.download = `portofolio-backup-${Date.now()}.json`;
    a.click();
    showToast('✅ Data berhasil di-export!');
}
document.getElementById('adminExport')?.addEventListener('click', doExport);
window.doExport = doExport;

const importFileInput = document.getElementById('importFileInput');
document.getElementById('adminImport')?.addEventListener('click', () => {
    importFileInput.value = '';
    importFileInput.click();
});
importFileInput?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        try {
            const data = JSON.parse(ev.target.result);
            if (confirm('Import akan mengganti semua konten saat ini. Lanjutkan?')) {
                localStorage.setItem('portfolioData_v2', JSON.stringify(data));
                showToast('✅ Data berhasil di-import! Memuat ulang...');
                setTimeout(() => location.reload(), 1200);
            }
        } catch {
            showToast('❌ File JSON tidak valid!', '#e53935');
        }
    };
    reader.readAsText(file);
});

// ═══════════════════════════════════════════════════════════
// 14. CHANGE PASSWORD
// ═══════════════════════════════════════════════════════════
window.changeAdminPwd = () => {
    const stored  = localStorage.getItem('adminPassword') || 'zidan123';
    const oldVal  = document.getElementById('oldPwdInput')?.value;
    const newVal  = document.getElementById('newPwdInput')?.value;
    const cfmVal  = document.getElementById('cfmPwdInput')?.value;
    if (oldVal !== stored) { showToast('❌ Password lama salah!', '#e53935'); return; }
    if (newVal.length < 6) { showToast('⚠️ Password baru minimal 6 karakter!', '#f5a623'); return; }
    if (newVal !== cfmVal) { showToast('⚠️ Konfirmasi password tidak cocok!', '#f5a623'); return; }
    localStorage.setItem('adminPassword', newVal);
    showToast('✅ Password berhasil diubah!');
    document.getElementById('oldPwdInput').value = '';
    document.getElementById('newPwdInput').value = '';
    document.getElementById('cfmPwdInput').value = '';
};

// ═══════════════════════════════════════════════════════════
// 15. NAV & MOBILE MENU
// ═══════════════════════════════════════════════════════════
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

// ═══════════════════════════════════════════════════════════
// 16. INTERSECTION OBSERVER (animations)
// ═══════════════════════════════════════════════════════════
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            const bar = e.target.querySelector('.progress-fill');
            if (bar) {
                const pct = e.target.dataset.progress || 0;
                setTimeout(() => bar.style.width = pct + '%', 100);
            }
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .tl-item, .org-card, .ach-item, .skill-card, .port-card, .biz-card, .blog-card, .testi-card, .gallery-item').forEach(el => observer.observe(el));

// Staggered animation delays
[
    ['.biz-card', 0.12],
    ['.blog-card', 0.1],
    ['.testi-card', 0.15],
    ['.gallery-item', 0.08],
    ['.port-card', 0.1],
    ['.org-card', 0.08],
    ['.ach-item', 0.08],
    ['.tl-item', 0.12],
].forEach(([sel, delay]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
        el.style.transitionDelay = (i * delay) + 's';
    });
});

// ═══════════════════════════════════════════════════════════
// 17. PARTICLES
// ═══════════════════════════════════════════════════════════
const canvas = document.getElementById('particles-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    const resize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 0.1;
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
            ctx.fillStyle = `rgba(201,168,76,${this.alpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 50; i++) particles.push(new Particle());

    (function loop() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(loop);
    })();
}

// ═══════════════════════════════════════════════════════════
// 18. TESTIMONIAL WHATSAPP SENDER
// ═══════════════════════════════════════════════════════════
window.sendReviewWhatsApp = () => {
    const name = document.getElementById('reviewName').value.trim();
    const role = document.getElementById('reviewRole').value.trim();
    const text = document.getElementById('reviewText').value.trim();

    if (!name || !text) {
        showToast('⚠️ Nama dan Isi Ulasan wajib diisi!', '#f5a623');
        return;
    }

    const message = `Halo Kak Zidan, saya ingin memberikan ulasan/testimoni untuk portofolio Anda:\n\n*Nama:* ${name}\n*Profesi/Jabatan:* ${role || '-'}\n*Ulasan:*\n"${text}"\n\nTerima kasih!`;
    const encodedMessage = encodeURIComponent(message);
    
    // Admin WhatsApp Number (matching the one in contact section)
    const waNumber = '6282131465210';
    
    window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank');
    
    // Reset and close
    document.getElementById('reviewName').value = '';
    document.getElementById('reviewRole').value = '';
    document.getElementById('reviewText').value = '';
    closeModal('review');
};

}); // end DOMContentLoaded
