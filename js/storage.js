// ── Storage Keys ──
const STORAGE = {
  projects: 'oy_projects',
  contact: 'oy_contact',
  bio: 'oy_bio',
  adminPw: 'oy_admin_pw',
  adminLogged: 'oy_admin_logged',
  loginAttempts: 'oy_login_attempts',
  loginLockUntil: 'oy_login_lock'
};

// ── Default Data ──
const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    description: 'Modern bir e-ticaret yönetim paneli. React ve Tailwind CSS kullanılarak geliştirildi. Gerçek zamanlı satış istatistikleri, ürün yönetimi ve sipariş takibi özellikleri içerir.',
    tags: ['React', 'JavaScript', 'CSS', 'REST API'],
    category: 'web',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'purple',
    featured: true,
    year: '2024'
  },
  {
    id: 2,
    title: 'Portfolio v1',
    description: 'Kişisel portfolyo sitesinin ilk versiyonu. Vanilla JavaScript ve CSS animasyonları ile yapıldı. Tamamen responsive ve hızlı yüklenen bir yapıya sahip.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'web',
    github: 'https://github.com',
    demo: '',
    color: 'cyan',
    featured: false,
    year: '2023'
  },
  {
    id: 3,
    title: 'Task Manager App',
    description: 'React ile geliştirilmiş, drag & drop destekli görev yönetim uygulaması. LocalStorage ile veri kalıcılığı sağlanmış, dark/light mode özelliği bulunuyor.',
    tags: ['React', 'CSS Modules', 'Drag & Drop'],
    category: 'app',
    github: 'https://github.com',
    demo: 'https://demo.com',
    color: 'pink',
    featured: true,
    year: '2024'
  }
];

const DEFAULT_CONTACT = {
  email: 'omer@example.com',
  github: 'https://github.com/omeryuksel',
  linkedin: 'https://linkedin.com/in/omeryuksel',
  twitter: '',
  phone: '',
  location: 'Eskişehir, Türkiye',
  available: true
};

const DEFAULT_BIO = {
  headline: 'Frontend Developer & UI Enthusiast',
  bio: "Merhaba! Ben Ömer. Eskişehir Teknik Üniversitesi Bilgisayar Programcılığı öğrencisiyim. Kullanıcı deneyimini ön planda tutan, temiz ve performanslı arayüzler geliştirmeye tutkuyla bağlıyım. Modern web teknolojileri ile yaratıcı projeler üretmekten keyif alıyorum.",
  skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Git', 'Figma', 'Responsive Design', 'REST API', 'SASS', 'TypeScript'],
  experience: '2+ Yıl',
  projects_count: '15+'
};

// ── Storage API ──
const Storage = {
  getProjects() {
    const data = localStorage.getItem(STORAGE.projects);
    return data ? JSON.parse(data) : DEFAULT_PROJECTS;
  },
  saveProjects(projects) {
    localStorage.setItem(STORAGE.projects, JSON.stringify(projects));
  },
  getContact() {
    const data = localStorage.getItem(STORAGE.contact);
    return data ? JSON.parse(data) : DEFAULT_CONTACT;
  },
  saveContact(contact) {
    localStorage.setItem(STORAGE.contact, JSON.stringify(contact));
  },
  getBio() {
    const data = localStorage.getItem(STORAGE.bio);
    return data ? JSON.parse(data) : DEFAULT_BIO;
  },
  saveBio(bio) {
    localStorage.setItem(STORAGE.bio, JSON.stringify(bio));
  },
  getAdminPw() {
    // Şifre localStorage'da yoksa varsayılan — ilk girişte değiştir!
    return localStorage.getItem(STORAGE.adminPw) || 'omer2024';
  },
  saveAdminPw(pw) {
    localStorage.setItem(STORAGE.adminPw, pw);
  },
  isAdminLogged() {
    return sessionStorage.getItem(STORAGE.adminLogged) === 'true';
  },
  setAdminLogged(v) {
    if (v) sessionStorage.setItem(STORAGE.adminLogged, 'true');
    else sessionStorage.removeItem(STORAGE.adminLogged);
  },
  // ── Brute-force koruması ──
  getLoginAttempts() {
    return parseInt(sessionStorage.getItem(STORAGE.loginAttempts) || '0');
  },
  incrementLoginAttempts() {
    const n = this.getLoginAttempts() + 1;
    sessionStorage.setItem(STORAGE.loginAttempts, n);
    if (n >= 5) {
      // 15 dakika kilitle
      sessionStorage.setItem(STORAGE.loginLockUntil, Date.now() + 15 * 60 * 1000);
    }
    return n;
  },
  resetLoginAttempts() {
    sessionStorage.removeItem(STORAGE.loginAttempts);
    sessionStorage.removeItem(STORAGE.loginLockUntil);
  },
  isLoginLocked() {
    const lockUntil = parseInt(sessionStorage.getItem(STORAGE.loginLockUntil) || '0');
    return Date.now() < lockUntil;
  },
  getLockRemainingSeconds() {
    const lockUntil = parseInt(sessionStorage.getItem(STORAGE.loginLockUntil) || '0');
    return Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));
  }
};
