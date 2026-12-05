import type { StaticImageData } from "next/image";

import { legalCopy } from "@/lib/legal";

/**
 * Screenshots are imported rather than referenced by path so Next reads their
 * real intrinsic size at build time and generates a blur placeholder. Without
 * that, a lazily loaded shot shows an empty frame until it decodes.
 */
import mangmicroShot from "@/public/projects/mangmicro.webp";
import mangquizShot from "@/public/projects/mangquiz.webp";
import mangragShot from "@/public/projects/mangrag.webp";
import nusagateShot from "@/public/projects/nusagate.webp";
import ramblingsShot from "@/public/projects/akem-ramblings.webp";
import portraitShot from "@/public/rafi.jpg";

/**
 * Every visible string and asset path on the site lives here, in two
 * dictionaries (English default, Indonesian). Components read the active
 * language through useLang() from components/lang-provider.
 *
 * Sources of truth:
 *   - CV (Rafi Ikhsanul Hakim, resumeCV-1.pdf) for work history and education
 *   - github.com/RafiAkem for repos, avatar and blog link
 *   - The live products themselves for project copy and screenshots
 */

export type HeadlineSegment = { text: string; italic?: boolean };

export type Lang = "en" | "id";

/** Everything shared between languages: identity, links, images. */
export const profile = {
  name: "Rafi Ikhsanul Hakim",
  shortName: "Rafi",
  handle: "RafiAkem",
  email: "contact@rafiakem.tech",
  blog: "https://ramblings.rafiakem.tech",
  github: "https://github.com/RafiAkem",
  linkedin: "https://www.linkedin.com/in/rafi-ikhsanul-hakim/",
  /** Avatar pulled from the GitHub profile, so it stays a real photo. */
  portrait: portraitShot,
  /** Absolute-path form, for metadata and JSON-LD where a URL is required. */
  portraitPath: "/rafi.jpg",
  cvUrl: {
    en: "/cv-rafi-ikhsanul-hakim-en.pdf",
    id: "/cv-rafi-ikhsanul-hakim.pdf",
  },
};

export const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Blog", href: profile.blog },
] as const;

/**
 * Stack row. Slugs resolve against the Simple Icons CDN and are rendered as
 * CSS masks, so one element per logo picks up the current text color.
 */
export const stack = [
  { slug: "typescript", name: "TypeScript" },
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "react", name: "React" },
  { slug: "tailwindcss", name: "Tailwind CSS" },
  { slug: "laravel", name: "Laravel" },
  { slug: "postgresql", name: "PostgreSQL" },
  { slug: "supabase", name: "Supabase" },
  { slug: "drizzle", name: "Drizzle ORM" },
  { slug: "googlegemini", name: "Google Gemini" },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  tags: readonly string[];
  /** Optional legal registration shown as a badge on the card. */
  copyright?: string;
  year: string;
  /** Screenshot of the running product, captured from the live site. */
  image: StaticImageData;
  imageAlt: string;
  /** Live deployment. Every selected project has one. */
  live: string;
};

export type ExperienceItem = {
  role: string;
  org: string;
  /** Month range, omitted when the work has no clean start and end. */
  period?: string;
  detail: string;
};

export type ExperienceGroup = {
  year: string;
  items: readonly ExperienceItem[];
};

export const en = {
  langName: "English",
  metaDescription:
    "Fullstack engineer in Bandung. Building web apps and AI-powered systems with Next.js, TypeScript, and Laravel. Former intern at PT Telkom Indonesia.",
  role: "Fullstack Engineer",
  city: "Bandung, West Java",
  portraitAlt: "Portrait of Rafi Ikhsanul Hakim",
  headlineLines: [
    [{ text: "Building web apps" }],
    [{ text: "and " }, { text: "AI-powered systems.", italic: true }],
  ],
  /** Hero standfirst. Leads with credentials, because that is what a reader
   *  scanning a portfolio for thirty seconds is actually looking for. */
  subheadline:
    "Informatics graduate from Universitas Pasundan with fullstack internship experience at PT Telkom Indonesia. Open to new roles and projects.",
  nav: [
    { label: "About", href: "#tentang" },
    { label: "Projects", href: "#proyek" },
    { label: "Experience", href: "#pengalaman" },
    { label: "Contact", href: "#kontak" },
  ],
  navAria: "Main",
  mobileNavAria: "Mobile menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  contactMe: "Contact me",
  skipLink: "Skip to content",
  hero: {
    viewProjects: "View projects",
    downloadCv: "Download CV",
    viewSite: "View site",
    openSite: "Open site",
  },
  plate: "Plate",
  projectsHeading: "Selected projects",
  stackAria: "Technologies I use day to day",
  about: {
    heading: "About me",
    paragraphs: [
      "I build web apps end to end and ship them alone: interface, API, schema, deployment. Client work since 2024 taught me to start from whoever has to use the thing. MangMicro and MangQuiz came first, from one observation: lecture material is long, and the time to absorb it is short. The past year went into products built on language models that people pay for: MangRAG puts an answer bot on a business's own documents on monthly plans, while NusaGate meters and bills model traffic per request.",
      "I work both ends of the stack and don't treat one as the interesting half: React and Next.js on the client, Laravel, PostgreSQL, pgvector, and retrieval pipelines on the server. Performance, readability, and keyboard accessibility are things I won't trade away, and on the server that same instinct shows up as answers that cite their source instead of guessing.",
      "The work I want more of is LLM engineering rather than AI as a feature: retrieval that holds up against real questions, evaluation before shipping, and a cost per request low enough to charge for. MangRAG and NusaGate are already that; what I'm after next is harder versions of the same problem.",
    ],
    focus: [
      "Next.js App Router",
      "TypeScript",
      "Laravel & Inertia",
      "Postgres & pgvector",
      "Gemini API",
    ],
  },
  projectsIntro:
    "Five shipped products, all publicly accessible. Two are about learning, one about writing, one for teams building chatbots for their clients, and one a commercial AI gateway. I did the entire process myself, from interface design to deployment.",
  projects: [
    {
      slug: "mangmicro",
      title: "MangMicro",
      kind: "AI microlearning",
      summary:
        "Turns one lecture document into six study formats: summary, quiz, slides, mind map, audio, and narrated video. Designed to lower students' cognitive load, not add another app.",
      tags: ["Next.js", "AI pipeline", "PostgreSQL"],
      copyright: "Registered copyright · No. 001404869 (DJKI)",
      year: "2026",
      image: mangmicroShot,
      imageAlt: "MangMicro landing page with title and product preview",
      live: "https://mangmicro.web.id",
    },
    {
      slug: "mangquiz",
      title: "MangQuiz",
      kind: "AI trivia platform",
      summary:
        "A competitive trivia platform with ranked matchmaking and a question bank generated by Gemini. Built as an IBM x Hacktiv8 capstone and placed Top 50 out of 2,000 participants.",
      tags: ["Vite", "Express", "PostgreSQL", "Gemini"],
      year: "2026",
      image: mangquizShot,
      imageAlt: "MangQuiz landing page with large wordmark and start button",
      live: "https://mangquiz.app",
    },
    {
      slug: "akem-ramblings",
      title: "Akem's Ramblings",
      kind: "Personal blog",
      summary:
        "A personal blog built as an exercise in typography and motion: a print-book layout, animated header, and page transitions.",
      tags: ["Next.js 15", "GSAP", "Literata"],
      year: "2026",
      image: ramblingsShot,
      imageAlt: "Akem's Ramblings landing page with title and latest posts",
      live: "https://ramblings.rafiakem.tech",
    },
    {
      slug: "mangrag",
      title: "MangRAG",
      kind: "RAG SaaS",
      summary:
        "An answer bot for a business's own site that replies only from its own documents. On my 35-question test set it cites the right source with precision 0.94, up from 0.20, at the same accuracy, and tells visitors when a page tried to instruct it. Behind it is a Python pipeline on my own server: the model pulls exact quotes first, then code, not the model, checks every quote and number against the source.",
      tags: ["Next.js", "Python", "pgvector", "RAG eval"],
      year: "2026",
      image: mangragShot,
      imageAlt: "MangRAG landing page with a serif headline and the live demo chatbot of a sample store",
      live: "https://mangrag.vercel.app",
    },
    {
      slug: "nusagate",
      title: "NusaGate",
      kind: "AI Gateway",
      summary:
        "A commercial AI gateway priced in rupiah: one drop-in endpoint fronting ten models from DeepSeek, GLM, and Google at 55-77% below the vendors' own token rates. QRIS top-ups from Rp 10k settle on Midtrans webhooks, balance is deducted atomically per request, prepaid Coding Plans hand back more API credit than they cost, and a drained balance returns 402 instead of 500. Measured on 30 Sep 2026: 81 accounts, 30 active, 36,500+ requests, Rp 536k collected, and a 1-billion-token subsidised pool claimed 6,900 times and exhausted within a day.",
      tags: ["Next.js", "Postgres", "Midtrans", "Payments"],
      year: "2026",
      image: nusagateShot,
      imageAlt: "NusaGate landing page with 3D brand mark",
      live: "https://nusagate.rafiakem.tech",
    },
  ],
  experience: {
    heading: "Experience",
    groups: [
      {
        year: "2025",
        items: [
          {
            role: "Fullstack Engineer Intern",
            org: "PT Telkom Indonesia (Persero) Tbk",
            period: "Jul - Sep 2025",
            detail:
              "Contributed to TGCast, Telkom's internal employee system. Built backend services with Laravel 12 without a separate API layer, plus Inertia.js interfaces with React 19 and Radix UI. Automated routine processes with Laravel Jobs & Scheduler, and shipped releases through a GitLab CI/CD pipeline to OpenShift.",
          },
        ],
      },
      {
        year: "2024",
        items: [
          {
            role: "Freelance Web Developer",
            org: "Client projects",
            period: "2024 - Present",
            detail:
              "Public websites with Next.js and operation panels with Laravel for EasyIzin and other startups and small businesses. Built to be usable without technical knowledge, from scoping with founders to deployment.",
          },
        ],
      },
    ],
    education: {
      label: "Education",
      school: "Universitas Pasundan",
      degree: "B.Sc. Informatics Engineering",
      period: "2022 - 2026",
      note: "GPA 3.66 / 4.00",
    },
    organization: {
      label: "Organization",
      school: "Google Developer Student Club",
      degree: "Member, Universitas Pasundan",
      period: "Sep 2023 - 2025",
      note: "Technical projects and training with a campus community",
    },
  },
  codeLog: {
    heading: "Code notes",
    githubProfile: "GitHub profile",
    scope:
      "The numbers below are read directly from GitHub and only cover public repositories. Most client work and running products live in private repositories, so what you see here is a working rhythm, not the full output.",
    activityHeading: "12 months of activity",
  },
  contact: {
    heading: "Let's connect",
    body: "I'm open to fullstack, frontend, and AI engineering roles, internships or full-time, as well as client projects. Send a message through the form, or reach me directly at the email below.",
    emailLabel: "Email",
    locationLabel: "Location",
  },
  form: {
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Full name",
    emailPlaceholder: "you@company.com",
    messagePlaceholder:
      "Tell me about the role or project you're offering, and when you'd like to start.",
    emailHelp: "Replies will be sent to this address.",
    errors: {
      name: "Please enter your full name.",
      email: "That email address isn't valid.",
      message: "Please write a message of at least 10 characters.",
    },
    successTitle: "Message sent",
    successBody:
      "Thank you. I usually reply within one to two business days.",
    writeAnother: "Write another message",
    failure:
      "Your message failed to send. Please try again, or reach me by email.",
    submit: "Send message",
    sending: "Sending",
  },
  contribution: {
    contributions: "contributions",
    activeDays: "active days",
    to: "to",
    dailyPeak: "Daily peak {n} contributions · busiest month {m}",
    caption: "GitHub contributions per month, {start} to {end}",
    month: "Month",
    contribution: "Contributions",
  },
  notFound: {
    title: "Page not found",
    body: "The address may be wrong, or the page has moved.",
    backHome: "Back to home",
  },
  legal: legalCopy.en,
};

export const id: typeof en = {
  langName: "Bahasa Indonesia",
  metaDescription:
    "Fullstack engineer di Bandung. Membangun aplikasi web dan sistem berbasis AI dengan Next.js, TypeScript, dan Laravel. Eks-intern di PT Telkom Indonesia.",
  role: "Fullstack Engineer",
  city: "Bandung, Jawa Barat",
  portraitAlt: "Potret Rafi Ikhsanul Hakim",
  headlineLines: [
    [{ text: "Membangun aplikasi web" }],
    [{ text: "dan sistem " }, { text: "berbasis AI.", italic: true }],
  ],
  subheadline:
    "Lulusan Teknik Informatika Universitas Pasundan dengan pengalaman internship fullstack di PT Telkom Indonesia. Terbuka untuk peran dan proyek baru.",
  nav: [
    { label: "Tentang", href: "#tentang" },
    { label: "Proyek", href: "#proyek" },
    { label: "Pengalaman", href: "#pengalaman" },
    { label: "Kontak", href: "#kontak" },
  ],
  navAria: "Utama",
  mobileNavAria: "Menu seluler",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
  contactMe: "Hubungi saya",
  skipLink: "Lompat ke konten",
  hero: {
    viewProjects: "Lihat proyek",
    downloadCv: "Unduh CV",
    viewSite: "Lihat situs",
    openSite: "Buka situs",
  },
  plate: "Plat",
  projectsHeading: "Proyek pilihan",
  stackAria: "Teknologi yang sehari-hari saya pakai",
  about: {
    heading: "Tentang saya",
    paragraphs: [
      "Saya membangun aplikasi web secara end-to-end dan mengirimkannya sendiri: antarmuka, API, skema basis data, deployment. Pekerjaan klien sejak 2024 mengajari saya untuk mulai dari orang yang harus memakainya. MangMicro dan MangQuiz datang lebih dulu, dari satu pengamatan: materi kuliah panjang, sementara waktu untuk menyerapnya pendek. Setahun terakhir habis untuk produk berbasis model bahasa yang orang bayar: MangRAG memasang bot penjawab di atas dokumen milik sebuah bisnis dengan paket bulanan, sementara NusaGate menagih dan mengukur trafik model per request.",
      "Saya bekerja di kedua ujung stack dan tidak menganggap salah satunya lebih menarik: React dan Next.js di sisi klien, Laravel, PostgreSQL, pgvector, dan pipeline retrieval di sisi server. Performa, keterbacaan, dan aksesibilitas keyboard adalah hal yang tidak saya tukar, dan di sisi server naluri yang sama muncul sebagai jawaban yang menyebut sumbernya, bukan menebak.",
      "Pekerjaan yang ingin saya perbanyak adalah rekayasa LLM, bukan AI sebagai fitur tempelan: retrieval yang tetap akurat untuk pertanyaan nyata, evaluasi sebelum rilis, dan biaya per request yang cukup rendah untuk dijual. MangRAG dan NusaGate sudah seperti itu; yang saya cari berikutnya adalah versi yang lebih sulit dari masalah yang sama.",
    ],
    focus: [
      "Next.js App Router",
      "TypeScript",
      "Laravel & Inertia",
      "Postgres & pgvector",
      "Gemini API",
    ],
  },
  projectsIntro:
    "Lima produk yang sudah dirilis dan dapat diakses publik. Dua berkaitan dengan cara belajar, satu dengan cara menulis, satu untuk tim yang membangun chatbot bagi kliennya, dan satu lagi gateway AI komersial. Seluruh prosesnya saya kerjakan sendiri, dari desain antarmuka hingga deployment.",
  projects: [
    {
      slug: "mangmicro",
      title: "MangMicro",
      kind: "Microlearning berbasis AI",
      summary:
        "Mengubah satu dokumen kuliah menjadi enam format belajar: ringkasan, kuis, slide, mind map, audio, dan video bernarasi. Dirancang untuk menurunkan beban kognitif mahasiswa, bukan menambah satu aplikasi lagi.",
      tags: ["Next.js", "AI pipeline", "PostgreSQL"],
      copyright: "Hak Cipta Terdaftar · No. 001404869 (DJKI)",
      year: "2026",
      image: mangmicroShot,
      imageAlt: "Halaman depan MangMicro dengan judul dan pratinjau produk",
      live: "https://mangmicro.web.id",
    },
    {
      slug: "mangquiz",
      title: "MangQuiz",
      kind: "Platform trivia AI",
      summary:
        "Platform trivia kompetitif dengan ranked matchmaking dan bank soal yang dihasilkan Gemini. Dibangun sebagai capstone IBM x Hacktiv8 dan masuk Top 50 dari 2.000 peserta.",
      tags: ["Vite", "Express", "PostgreSQL", "Gemini"],
      year: "2026",
      image: mangquizShot,
      imageAlt: "Halaman depan MangQuiz dengan wordmark besar dan tombol mulai",
      live: "https://mangquiz.app",
    },
    {
      slug: "akem-ramblings",
      title: "Akem's Ramblings",
      kind: "Blog personal",
      summary:
        "Blog pribadi yang dibangun sebagai latihan tipografi dan motion: layout menyerupai buku cetak, header beranimasi, dan transisi antarhalaman.",
      tags: ["Next.js 15", "GSAP", "Literata"],
      year: "2026",
      image: ramblingsShot,
      imageAlt: "Halaman depan Akem's Ramblings dengan judul dan tulisan terbaru",
      live: "https://ramblings.rafiakem.tech",
    },
    {
      slug: "mangrag",
      title: "MangRAG",
      kind: "RAG SaaS",
      summary:
        "Bot penjawab untuk website bisnis yang hanya menjawab dari dokumennya sendiri. Di 35 pertanyaan uji buatan saya, presisi sitasinya 0,94, naik dari 0,20, dengan akurasi yang sama, dan bot memberi tahu pengunjung kalau ada halaman yang mencoba memberi perintah. Di baliknya ada pipeline Python di server saya: model mengambil kutipan persis dulu, lalu kode, bukan model, mencocokkan setiap kutipan dan angka dengan sumbernya.",
      tags: ["Next.js", "Python", "pgvector", "RAG eval"],
      year: "2026",
      image: mangragShot,
      imageAlt: "Halaman depan MangRAG dengan judul serif dan demo chatbot langsung dari toko contoh",
      live: "https://mangrag.vercel.app",
    },
    {
      slug: "nusagate",
      title: "NusaGate",
      kind: "AI Gateway",
      summary:
        "Gateway AI komersial dengan harga rupiah: satu endpoint drop-in untuk sepuluh model DeepSeek, GLM, dan Google, 55-77% lebih murah dari harga token resmi vendornya. Topup QRIS mulai Rp10rb masuk otomatis lewat webhook Midtrans, saldo dipotong atomik per request, Coding Plan prabayar mengembalikan kredit API lebih besar dari harganya, dan saldo yang habis dijawab 402 bukan 500. Terukur per 30 Sep 2026: 81 akun, 30 aktif, 36.500+ request, Rp536rb terkumpul, dan pool kredit subsidi 1 miliar token diklaim 6.900 kali lalu habis dalam sehari.",
      tags: ["Next.js", "Postgres", "Midtrans", "Pembayaran"],
      year: "2026",
      image: nusagateShot,
      imageAlt: "Halaman depan NusaGate dengan brand mark 3D",
      live: "https://nusagate.rafiakem.tech",
    },
  ],
  experience: {
    heading: "Pengalaman",
    groups: [
      {
        year: "2025",
        items: [
          {
            role: "Fullstack Engineer Intern",
            org: "PT Telkom Indonesia (Persero) Tbk",
            period: "Jul - Sep 2025",
            detail:
              "Berkontribusi pada pengembangan TGCast, sistem internal karyawan Telkom. Membangun layanan backend dengan Laravel 12 tanpa layer API terpisah, serta antarmuka Inertia.js dengan React 19 dan Radix UI. Proses rutin diotomatiskan lewat Laravel Job & Scheduler, dan rilis dijalankan melalui pipeline GitLab CI/CD ke OpenShift.",
          },
        ],
      },
      {
        year: "2024",
        items: [
          {
            role: "Freelance Web Developer",
            org: "Proyek klien",
            period: "2024 - Sekarang",
            detail:
              "Situs publik dengan Next.js dan panel operasional dengan Laravel untuk EasyIzin serta startup dan usaha kecil lainnya. Semua dirancang agar dapat digunakan tanpa pengetahuan teknis, dari diskusi lingkup bersama pendiri hingga deployment.",
          },
        ],
      },
    ],
    education: {
      label: "Pendidikan",
      school: "Universitas Pasundan",
      degree: "S1 Teknik Informatika",
      period: "2022 - 2026",
      note: "IPK 3.66 / 4.00",
    },
    organization: {
      label: "Organisasi",
      school: "Google Developer Student Club",
      degree: "Member, Universitas Pasundan",
      period: "Sep 2023 - 2025",
      note: "Proyek dan pelatihan teknis bersama komunitas kampus",
    },
  },
  codeLog: {
    heading: "Catatan kode",
    githubProfile: "Profil GitHub",
    scope:
      "Angka di bawah dibaca langsung dari GitHub dan hanya mencakup repositori publik. Sebagian besar pekerjaan klien dan produk yang sedang berjalan tersimpan di repositori privat, jadi yang tergambar di sini adalah ritme kerja, bukan seluruh keluaran.",
    activityHeading: "Aktivitas 12 bulan",
  },
  contact: {
    heading: "Mari terhubung",
    body: "Saya terbuka untuk peran fullstack, frontend, maupun rekayasa AI, magang atau penuh waktu, serta proyek klien. Silakan kirim pesan melalui formulir di samping, atau langsung ke alamat email di bawah.",
    emailLabel: "Email",
    locationLabel: "Domisili",
  },
  form: {
    name: "Nama",
    email: "Email",
    message: "Pesan",
    namePlaceholder: "Nama lengkap",
    emailPlaceholder: "nama@perusahaan.com",
    messagePlaceholder:
      "Ceritakan peran atau proyek yang Anda tawarkan, dan perkiraan waktu mulainya.",
    emailHelp: "Balasan akan dikirim ke alamat ini.",
    errors: {
      name: "Mohon isi nama lengkap Anda.",
      email: "Format alamat email belum valid.",
      message: "Mohon tulis pesan minimal 10 karakter.",
    },
    successTitle: "Pesan terkirim",
    successBody:
      "Terima kasih. Saya biasanya membalas dalam satu hingga dua hari kerja.",
    writeAnother: "Tulis pesan lain",
    failure:
      "Pesan gagal terkirim. Silakan coba lagi, atau hubungi saya lewat email.",
    submit: "Kirim pesan",
    sending: "Mengirim",
  },
  contribution: {
    contributions: "kontribusi",
    activeDays: "hari aktif",
    to: "hingga",
    dailyPeak: "Puncak harian {n} kontribusi · bulan tersibuk {m}",
    caption: "Kontribusi GitHub per bulan, {start} sampai {end}",
    month: "Bulan",
    contribution: "Kontribusi",
  },
  notFound: {
    title: "Halaman tidak ditemukan",
    body: "Alamat yang Anda tuju mungkin keliru, atau halamannya sudah dipindahkan.",
    backHome: "Kembali ke beranda",
  },
  legal: legalCopy.id,
};

export const dictionaries: Record<Lang, typeof en> = { en, id };
export const defaultLang: Lang = "en";
