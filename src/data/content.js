// Semua isi web ada di file ini. Ubah teks, link, dan proyek di sini saja.
const B = import.meta.env.BASE_URL;

export const profile = {
  name: 'Mohamad Fahri Akbar',
  role: 'Android & Web Developer',
  tagline: 'Mahasiswa Teknik Informatika semester 7 yang membangun aplikasi Android native, web multi-peran dengan deployment Docker, dan game 2D.',
  summary: [
    'Mahasiswa S1 Teknik Informatika Universitas Pamulang semester 7 dengan pengalaman membangun aplikasi Android native (Java, Firebase), aplikasi web (Laravel), REST API, dan game 2D.',
    'Terbiasa mengerjakan sistem multi-peran seperti pasien, dokter, petugas, dan admin, merancang basis data, serta men-deploy aplikasi web dengan Docker. Mencari kesempatan magang atau posisi entry-level di bidang pengembangan perangkat lunak.',
  ],
  email: 'mfahriakbar15@gmail.com',
  phone: '089604067142',
  city: 'Depok, Jawa Barat',
  github: 'https://github.com/Fahri1535',
  linkedin: 'https://www.linkedin.com/in/mohamad-fahri-akbar-4a7503455/',
  cvFile: `${B}CV-Mohamad-Fahri-Akbar.pdf`,
  photo: `${B}images/foto-profil.jpg`,
};

export const stats = [
  { value: 2, label: 'Aplikasi Android native' },
  { value: 2, label: 'Aplikasi web multi-peran' },
  { value: 5, label: 'Peran pengguna terbanyak dalam satu aplikasi' },
];

export const projects = [
  {
    no: 'A-001',
    title: 'Giliranku',
    subtitle: 'Aplikasi antrian poliklinik & IGD (Android)',
    stack: ['Java', 'XML', 'Firebase'],
    points: [
      '5 peran pengguna: pasien, petugas, dokter, perawat, dan admin.',
      'Tiket antrian, jadwal dokter, rujukan, rawat inap, serta modul IGD dengan triase dan pengelolaan bed.',
    ],
    image: `${B}images/giliranku-1.jpg`,
    images: [
      `${B}images/giliranku-1.jpg`,
      `${B}images/giliranku-2.jpg`,
      `${B}images/giliranku-3.jpg`,
    ],
    github: 'https://github.com/Fahri1535/giliran',
    demo: '',
  },
  {
    no: 'A-002',
    title: 'TaskSquad',
    subtitle: 'Manajemen tugas kelompok (Android)',
    stack: ['Java', 'Firebase', 'WorkManager'],
    points: [
      'Grup dengan kode undangan, penugasan, deadline, dan 3 status tugas.',
      'Bukti progres lewat kamera, reminder yang tetap jalan setelah reboot, dan sinkronisasi real-time.',
    ],
    image: `${B}images/tasksquad.jpg`,
    github: 'https://github.com/Fahri1535/TaskSquad-App',
    demo: '',
  },
  {
    no: 'A-003',
    title: 'Klinik',
    subtitle: 'Sistem informasi klinik (Web)',
    stack: ['Laravel 12', 'PostgreSQL', 'Docker'],
    points: [
      'RBAC dengan Spatie Permission untuk 3 peran: admin, dokter, pasien.',
      'Docker multi-stage (Vite, PHP-FPM, Nginx), di-deploy ke Render dengan database PostgreSQL.',
    ],
    image: `${B}images/klinik-1.jpg`,
    images: [
      `${B}images/klinik-1.jpg`,
      `${B}images/klinik-2.jpg`,
      `${B}images/klinik-3.jpg`,
    ],
    github: 'https://github.com/Fahri1535/klinik',
    demo: 'https://klinik-8i2y.onrender.com',
  },
  {
    no: 'A-004',
    title: 'Absensi QR Code',
    subtitle: 'Sistem presensi karyawan (Web)',
    stack: ['Laravel 12', 'MySQL', 'Docker'],
    points: [
      '3 peran: karyawan, operator, dan HRD, dengan presensi lewat scan QR Code.',
      'Laporan bisa diekspor ke Excel, pengajuan izin dengan persetujuan HRD, dan pengaturan jadwal kerja.',
    ],
    image: `${B}images/absensi-1.jpg`,
    images: [
      `${B}images/absensi-1.jpg`,
      `${B}images/absensi-2.jpg`,
      `${B}images/absensi-3.jpg`,
    ],
    github: 'https://github.com/Fahri1535/Absensi-QR-Code',
    demo: 'https://absensi-qr-code.onrender.com',
  },
  {
    no: 'A-005',
    title: 'Sensor Forest Runner',
    subtitle: 'Game 2D lari melewati rintangan (Mobile)',
    stack: ['Game 2D', 'Sensor Perangkat'],
    points: [
      'Kontrol ganda: sensor perangkat atau tombol, bisa dipilih lewat menu pengaturan.',
      'Animasi karakter (lompat, roll, memukul kelelawar), item buff acak, rage mode, dan dua tema musik berbeda untuk menu dan gameplay.',
    ],
    image: `${B}images/sensor-forest-runner-1.jpg`,
    images: [
      `${B}images/sensor-forest-runner-1.jpg`,
      `${B}images/sensor-forest-runner-2.jpg`,
      `${B}images/sensor-forest-runner-3.jpg`,
    ],
    github: 'https://github.com/Fahri1535/SensorForestRunner',
    demo: '',
  },
  {
    no: 'A-006',
    title: 'E-Siska',
    subtitle: 'REST API sistem informasi sekolah (Web, proyek kelompok PKM)',
    stack: ['Node.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    points: [
      'Proyek kelompok dalam program PKM untuk SDN Ciater 02: REST API dengan 4 peran (admin, guru, wali kelas, siswa) mencakup data master, jadwal, absensi, nilai, dan rapor.',
      'Autentikasi JWT, enkripsi password (bcrypt), akses berbasis peran, rate limiting, dan pengujian otomatis dengan Jest.',
    ],
    image: `${B}images/e-siska-1.jpg`,
    github: 'https://github.com/AmrEmirate/E-Siska-API',
    demo: '',
  },
];

// level: Basic, Intermediate, Upper Intermediate, Advanced
export const levels = ['Basic', 'Intermediate', 'Upper Intermediate', 'Advanced'];
export const skills = [
  { group: 'Android', items: [
    { name: 'Java', level: 'Intermediate' },
    { name: 'XML', level: 'Intermediate' },
    { name: 'Firebase Auth & Firestore', level: 'Intermediate' },
    { name: 'WorkManager', level: 'Intermediate' },
    { name: 'Glide', level: 'Intermediate' },
  ]},
  { group: 'Web', items: [
    { name: 'Laravel 12', level: 'Intermediate' },
    { name: 'PHP', level: 'Intermediate' },
    { name: 'RBAC (Spatie Permission)', level: 'Intermediate' },
    { name: 'JavaScript, HTML & CSS', level: 'Basic' },
    { name: 'Tailwind CSS & Vite', level: 'Basic' },
    { name: 'Spring Boot', level: 'Basic' },
    { name: 'JSP/Servlet', level: 'Basic' },
  ]},
  { group: 'Database', items: [
    { name: 'MySQL', level: 'Intermediate' },
    { name: 'PostgreSQL', level: 'Intermediate' },
    { name: 'Cloud Firestore', level: 'Intermediate' },
  ]},
  { group: 'Tools & Deployment', items: [
    { name: 'Git/GitHub', level: 'Intermediate' },
    { name: 'Android Studio', level: 'Intermediate' },
    { name: 'Docker', level: 'Intermediate' },
    { name: 'Render', level: 'Basic' },
  ]},
  { group: 'Dokumentasi', items: [
    { name: 'Use Case & ERD (draw.io)', level: 'Intermediate' },
    { name: 'Laporan akademik', level: 'Intermediate' },
  ]},
];

export const education = {
  school: 'Universitas Pamulang',
  major: 'S1 Teknik Informatika',
  status: 'Semester 7',
  gpa: '', // contoh: '3,72/4,00' (kosongkan bila tidak ingin ditampilkan)
  course: 'Mobile Programming (proyek akhir: TaskSquad)',
  highschool: 'SMAN 1 Tajurhalang',
  thesis: 'Sistem seleksi penerima beasiswa PIP/KIP dengan metode SAW dan WASPAS (dalam pengerjaan).',
};

// Sertifikat seminar & kegiatan (terbaru di atas). Berkas: public/images/sertifikat/*.jpg (tampilan) dan public/sertifikat/*.pdf (asli).
export const certificates = [
  {
    title: 'Preparing Future Talent for the Artificial Intelligence Era',
    type: 'Seminar Nasional', date: '25 Nov 2026',
    org: 'Program Studi Teknik Informatika S-1, Universitas Pamulang',
    note: 'Tema besar "Ready for What\'s Next". Narasumber: Prof. Yudho Giri Sucahyo (Universitas Indonesia) dan David Alfa Sunarna (Founder Web Ekspor). Hybrid, Auditorium Darsono dan live streaming YouTube.',
    image: `${B}images/sertifikat/ready-for-whats-next.jpg`, pdf: `${B}sertifikat/ready-for-whats-next.pdf`,
  },
  {
    title: 'Digital Transformation: From Connectivity to Sustainability, Telkomsel Jaga Bumi for a Better Future',
    type: 'Seminar', date: 'Nov 2025',
    org: 'Telkomsel x Universitas Pamulang',
    note: 'Narasumber: Khairil Irfan Partomuan D. (General Manager Mobile Consumer Business, Telkomsel Region Jakarta & Banten). No. 1124/EVENT/UNPAM/XI/2025.',
    image: `${B}images/sertifikat/telkomsel-jaga-bumi.jpg`, pdf: `${B}sertifikat/telkomsel-jaga-bumi.pdf`,
  },
  {
    title: "Artificial Intelligence as Smart Solution for Indonesia's Future",
    type: 'Seminar', date: '5 Des 2024',
    org: 'Program Studi Teknik Informatika, Universitas Pamulang',
    note: 'Narasumber: Ir. Onno Widodo Purbo, M.Eng., Ph.D. (Pakar IT Indonesia) dan Dr. Kahfi Heryandi Suradiradja, S.Si., M.Kom. Hybrid, Auditorium Darsono dan live streaming YouTube.',
    image: `${B}images/sertifikat/ai-smart-solution.jpg`, pdf: `${B}sertifikat/ai-smart-solution.pdf`,
  },
  {
    title: 'The Implementation of Artificial Intelligence in System Engineering and Technology in Industrial Revolution 5.0',
    type: 'Seminar', date: '19 Okt 2023',
    org: 'Program Studi Teknik Informatika, Universitas Pamulang',
    note: 'Keynote speaker: Prof. Dr. Ir. Hammam Riza, M.Sc, IPU. Hybrid, Auditorium Gedung Viktor dan live streaming YouTube.',
    image: `${B}images/sertifikat/ai-system-engineering.jpg`, pdf: `${B}sertifikat/ai-system-engineering.pdf`,
  },
  {
    title: 'PKKMB 2023/2024 Ganjil: Kita UNPAM Karena Kita Bersaudara yang Berkarakter',
    type: 'PKKMB', date: '31 Agu - 9 Sep 2023',
    org: 'Universitas Pamulang',
    note: 'Pengenalan kehidupan kampus bagi mahasiswa baru, diikuti secara luring dan daring (Kampus Utama, Kampus Viktor, dan LMS Universitas Pamulang).',
    image: `${B}images/sertifikat/pkkmb-2023.jpg`, pdf: `${B}sertifikat/pkkmb-2023.pdf`,
  },
];
