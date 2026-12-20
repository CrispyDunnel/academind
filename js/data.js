// Semua isi web yang sering berubah ada di file ini.
// Link atau kontak yang masih kosong otomatis disembunyikan.
const SITE = {
  videoId: '6QXMBvzv3Vk',
  gameUrl: '',
  podcastUrl: '',
  contacts: [
    { label: 'YouTube', text: 'Kanal pembuat video', url: 'https://www.youtube.com/@16_kadekayuranifibriyana55' },
    { label: 'Email', text: '', url: '' }, // contoh url: 'mailto:nama@email.com'
    { label: 'Instagram', text: '', url: '' }
  ]
};

const MODULES = [
  { title: 'Mengenal kecanduan media sosial',
    goal: 'Memahami tanda-tanda, pemicu psikologis, serta dampaknya terhadap kualitas tidur dan fokus belajar.',
    points: [
      ['Tanda kecanduan', 'Sulit lepas dari HP saat bangun tidur, gelisah jika tidak mengecek notifikasi (FOMO atau fear of missing out), dan scroll tanpa tujuan hingga lupa waktu.'],
      ['Dampak akademik', 'Rentang konsentrasi menurun, tugas sering ditunda (procrastination), dan kualitas tidur terganggu akibat paparan cahaya biru dari layar.']
    ] },
  { title: 'Strategi manajemen stres akademik',
    goal: 'Mengelola beban kuliah agar terhindar dari kelelahan mental (burnout).',
    points: [
      ['Teknik Pomodoro', 'Belajar fokus selama 25 menit, lalu istirahat 5 menit untuk menjaga energi otak.'],
      ['Skala prioritas', 'Memilah tugas berdasarkan tingkat urgensi dan kepentingan agar tidak kewalahan.'],
      ['Pengaturan ekspektasi', 'Menerima batas kemampuan diri dan tidak menuntut kesempurnaan berlebihan.']
    ] },
  { title: 'Membangun digital hygiene harian',
    goal: 'Menciptakan batasan sehat dalam penggunaan gawai sehari-hari.',
    points: [
      ['Jangan Ganggu', 'Aktifkan mode Do Not Disturb saat jam belajar atau kuliah.'],
      ['Screen Time', 'Gunakan fitur ini untuk membatasi durasi aplikasi media sosial harian.'],
      ['Jeda sebelum tidur', 'Berhenti menatap layar 30–60 menit sebelum tidur.']
    ] },
  { title: 'Kesejahteraan mental dan self-care',
    goal: 'Menjaga stabilitas emosi dan kesehatan mental mahasiswa.',
    points: [
      ['Journaling', 'Menulis perasaan dan pikiran untuk mengurai kecemasan.'],
      ['Box breathing 4-4-4', 'Tarik napas 4 detik, tahan 4 detik, hembuskan 4 detik. Panduannya ada di bagian Media Digital.'],
      ['Mencari bantuan', 'Menyadari kapan waktu yang tepat untuk bercerita kepada teman, keluarga, dosen wali, atau konselor profesional.']
    ] }
];

// Urutan pilihan: skor 12,5 / 9 / 5 / 2. Posisinya diacak saat dimainkan.
const POINTS = [12.5, 9, 5, 2];
const CATEGORY_MODULE = {
  'Kecanduan media sosial': 0,
  'Konsentrasi belajar': 2,
  'Manajemen waktu': 2,
  'Stres akademik': 1,
  'Kesehatan digital': 2
};
const GAME = [
  { cat: 'Kecanduan media sosial', q: 'Apa hal pertama yang biasanya kamu lakukan begitu bangun tidur di pagi hari?', a: [
    'Minum air, merapikan tempat tidur, dan baru membuka HP setelah beraktivitas.',
    'Mengecek pesan penting saja selama 2–3 menit lalu bangun.',
    'Langsung membuka media sosial (TikTok/Instagram) selama 15–30 menit.',
    'Scroll media sosial lebih dari 30 menit hingga menunda aktivitas pagi.'] },
  { cat: 'Konsentrasi belajar', q: 'Saat sedang mengerjakan tugas kuliah atau belajar, bagaimana perlakuanmu terhadap notifikasi HP?', a: [
    'Mengaktifkan mode Jangan Ganggu (Do Not Disturb) dan menjauhkan HP.',
    'Menaruh HP dalam mode senyap dan hanya mengeceknya saat jam istirahat.',
    'Tetap menyalakan notifikasi sehingga sering berhenti belajar untuk membalas.',
    'Belajar sambil membuka media sosial atau video di layar lain terus-menerus.'] },
  { cat: 'Manajemen waktu', q: 'Seberapa sering kamu lupa waktu saat membuka media sosial hingga mengganggu jadwal tidur atau tugas?', a: [
    'Hampir tidak pernah, saya menggunakan batas waktu layar (screen time).',
    'Kadang-kadang, tetapi saya cepat menyadarinya dan segera berhenti.',
    'Cukup sering, terutama di malam hari sebelum tidur.',
    'Sangat sering hingga sering begadang dan menunda tugas.'] },
  { cat: 'Stres akademik', q: 'Bagaimana caramu merespons ketika merasa kewalahan dengan tumpukan tugas atau tekanan kuliah?', a: [
    'Membuat daftar prioritas, istirahat cukup, dan menggunakan teknik seperti Pomodoro.',
    'Bercerita dengan teman/keluarga lalu perlahan mengerjakan satu per satu.',
    'Menghindari tugas sementara dengan menonton hiburan berjam-jam.',
    'Panik, merasa cemas berlebihan, dan kesulitan memulai tugas sama sekali.'] },
  { cat: 'Kesehatan digital', q: 'Apakah kamu merasakan perbandingan sosial (merasa kurang atau insecure) setelah melihat kehidupan orang lain di media sosial?', a: [
    'Tidak, saya sadar media sosial hanya menampilkan sisi terbaik seseorang.',
    'Sesekali terlintas, tapi saya segera mengalihkan fokus ke tujuan pribadi.',
    'Cukup sering merasa tertinggal dan cemas (FOMO) melihat pencapaian orang lain.',
    'Sangat sering hingga menurunkan rasa percaya diri dan semangat belajar.'] },
  { cat: 'Manajemen waktu', q: 'Apa yang kamu lakukan jika memiliki waktu luang 30 menit di antara jadwal kuliah?', a: [
    'Istirahat mata, peregangan ringan, mengobrol langsung, atau membaca ringan.',
    'Makan camilan atau mendengarkan musik santai tanpa menatap layar terus.',
    'Membuka media sosial tanpa tujuan jelas sampai jam masuk tiba.',
    'Bermain game atau scroll media sosial hingga telat masuk kelas berikutnya.'] },
  { cat: 'Kesehatan digital', q: 'Berapa lama sebelum tidur kamu biasanya berhenti menatap layar HP atau laptop?', a: [
    'Sekitar 30–60 menit sebelum tidur agar kualitas tidur tetap terjaga.',
    'Sekitar 15 menit sebelum tidur dan mengaktifkan filter cahaya biru.',
    'Menaruh HP tepat ketika mata sudah sangat mengantuk.',
    'Tertidur sambil memutar video/media sosial di dekat bantal.'] },
  { cat: 'Kecanduan media sosial', q: 'Jika kamu harus tidak membuka media sosial selama satu hari penuh (digital detox), bagaimana perasaanmu?', a: [
    'Merasa tenang, nyaman, dan lebih banyak waktu untuk hal produktif.',
    'Sedikit bosan di awal, namun tetap bisa menikmati aktivitas lain.',
    'Merasa gelisah dan terus-menerus ingin membuka HP karena takut ketinggalan info.',
    'Merasa sangat tidak nyaman, cemas, dan sulit bertahan beberapa jam saja.'] }
];
const LEVELS = [
  { min: 80, name: 'Sangat sehat dan seimbang', text: 'Kontrol diri sangat baik dan fokusmu terjaga.', mouth: 'M82 112q18 24 36 0', screen: '#8f99f5' },
  { min: 60, name: 'Cukup sehat, perlu konsistensi', text: 'Kamu sadar kesehatan digital, namun kadang masih terdistraksi.', mouth: 'M86 116q14 12 28 0', screen: '#b9bff8' },
  { min: 40, name: 'Waspada distraksi digital', text: 'Kebiasaan digital mulai memengaruhi tidur, waktu, dan stres.', mouth: 'M86 120h28', screen: '#ffd9a0' },
  { min: 0, name: 'Butuh digital detox segera', text: 'Kamu perlu istirahat layar bertahap dan penataan ulang jadwal.', mouth: 'M86 124q14-14 28 0', screen: '#ffb59e' }
];

// key = indeks jawaban benar, dihitung dari 0
const QUIZ = [
  { q: 'Apa yang dimaksud dengan digital wellness?', key: 1, a: [
    'Menggunakan teknologi selama 24 jam penuh untuk produktivitas.',
    'Kondisi keseimbangan antara pemanfaatan teknologi digital dan kesehatan mental.',
    'Menghapus seluruh aplikasi media sosial selamanya.',
    'Mengganti semua buku cetak dengan layar ponsel.'],
    why: 'Kuncinya ada pada keseimbangan, bukan menghindari teknologi sepenuhnya.' },
  { q: 'Istilah psikologis yang menggambarkan rasa cemas dan takut ketinggalan tren atau informasi di media sosial disebut...', key: 2, a: [
    'Burnout', 'Insomnia', 'FOMO (Fear of Missing Out)', 'Multitasking'],
    why: 'FOMO membuat seseorang gelisah jika tidak mengecek notifikasi. Lihat Modul 1.' },
  { q: 'Dalam teknik belajar Pomodoro, bagaimana pembagian waktu yang tepat?', key: 2, a: [
    'Belajar 2 jam penuh tanpa istirahat.',
    'Belajar 10 menit, bermain media sosial 30 menit.',
    'Belajar fokus 25 menit, lalu istirahat 5 menit.',
    'Belajar sambil menonton video secara bersamaan.'],
    why: 'Jeda singkat setelah 25 menit fokus membantu menjaga energi otak. Lihat Modul 2.' },
  { q: 'Mengapa menatap layar HP tepat sebelum tidur dapat merusak kualitas istirahat?', key: 1, a: [
    'Karena membuat baterai HP cepat habis.',
    'Karena paparan cahaya biru (blue light) dan stimulasi informasi membuat otak sulit rileks.',
    'Karena layar HP menurunkan suhu ruangan.',
    'Karena dapat meningkatkan rasa lapar secara tiba-tiba.'],
    why: 'Karena itu, berhentilah menatap layar 30–60 menit sebelum tidur. Lihat Modul 3.' },
  { q: 'Langkah digital hygiene paling efektif saat sedang mengerjakan tugas penting adalah...', key: 2, a: [
    'Membuka semua tab media sosial agar tidak bosan.',
    'Mematikan lampu ruangan sepenuhnya.',
    'Mengaktifkan mode Do Not Disturb (Jangan Ganggu) dan menjauhkan HP dari jangkauan.',
    'Membaca setiap notifikasi yang masuk sesegera mungkin.'],
    why: 'Notifikasi yang mati dan HP yang jauh membuat gangguan belajar berkurang. Lihat Modul 3.' }
];

const SCALE = ['Tidak pernah', 'Kadang-kadang', 'Sering', 'Sangat sering'];
const REFLECTION = [
  { q: 'Saya merasa sulit berhenti scrolling media sosial meskipun sadar masih ada tugas kuliah.', mod: 0 },
  { q: 'Saya merasa cemas atau tertekan ketika memikirkan tenggat waktu (deadline) tugas.', mod: 1 },
  { q: 'Saya merasa kurang percaya diri setelah membandingkan diri dengan kehidupan orang lain di media sosial.', mod: 3 },
  { q: 'Waktu tidur saya berkurang karena terlalu lama menggunakan gawai pada malam hari.', mod: 2 },
  { q: 'Saya kesulitan menjaga fokus belajar selama lebih dari 20 menit tanpa mengecek ponsel.', mod: 2 }
];
