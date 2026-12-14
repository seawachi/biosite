export type Locale = "en" | "th";

export type Link = { label: string; href: string };

export type FeatureIcon =
  | "vision"
  | "language"
  | "health"
  | "signal"
  | "multimodal"
  | "search"
  | "scan";

export type Project = {
  /** Folder name in public/media/. */
  slug?: string;
  period: string;
  title: string;
  role: string;
  summary?: string;
  note?: string;
  /** Main parts of the product, shown as a short list above the bullets. */
  features?: { name: string; text: string; icon?: FeatureIcon }[];
  bullets: string[];
  tech?: string;
  links?: Link[];
};

export type SideProject = {
  /** Folder name in public/media/. */
  slug: string;
  period: string;
  title: string;
  summary: string;
  tech: string;
  links: Link[];
};

export type Translation = {
  locale: Locale;
  lang: string;
  dir: "ltr";
  title: string;
  description: string;
  themeLabel: string;
  switchLabel: string;
  switchHref: string;
  switchText: string;
  introText: string;
  scrollLabel: string;
  name: string;
  school: string;
  photoAlt: string;
  about: string;
  seekingLead: string;
  seekingRoles: string;
  resumeLabel: string;
  githubLabel: string;
  emailLabel: string;
  workLabel: string;
  projects: Project[];
  sideLabel: string;
  sideProjects: SideProject[];
  activityLabel: string;
  activityTotal: string;
  honorsLabel: string;
  honors: { period: string; award: string; event: string }[];
  educationLabel: string;
  courseworkLabel: string;
  education: {
    period: string;
    school: string;
    detail: string;
    coursework: string;
  }[];
  skillsLabel: string;
  skills: { label: string; value: string }[];
  contactTitle: string;
  contactText: string;
  emailMe: string;
  navLabel: string;
  menuLabel: string;
  closeLabel: string;
  mediaLabel: string;
  prevLabel: string;
  nextLabel: string;
  playLabel: string;
  pauseLabel: string;
};

const email = "mailto:seawachi.contact@gmail.com";
const github = "https://github.com/seawachi";

export const contact = { email, github, resume: "/resume.pdf" };

const tech = {
  openraan:
    "Next.js · NestJS · Drizzle ORM · PostgreSQL · Cloud Run · Cloudflare · Cloudflare R2 · Stripe · Resend",
  sgcu: "Google Cloud · Cloud SQL · GitHub Actions · Docker · Staging",
  capstone: "CI/CD · Staging · Scrum",
  traffic: "YOLO · PyTorch · SUMO",
  superai: "LangChain · FAISS · BM25 · Reranking · Thai LLMs",
  runjump: "Next.js · TypeScript · Phaser · Supabase",
  flashcard: "React · Tailwind CSS",
  typing: "React · Tailwind CSS",
  keyboard: "Chrome extension · JavaScript",
  stock: "Next.js · TypeScript",
};

const links = {
  openraan: "https://openraan.com",
  sgcu: "https://github.com/isd-sgcu/fdrpkm2026-backend",
  typing: "https://github.com/seawachi/LearnThaiWord",
  keyboard: "https://github.com/seawachi/Thai-English-Keyborad-Coverter",
  stock: "https://github.com/seawachi/my-asset",
};

const skillValues = {
  languages: "TypeScript, JavaScript, Python, C/C++, SQL, HTML/CSS, Lua",
  web: "Next.js, React, NestJS, FastAPI, Tailwind CSS, Drizzle ORM, PostgreSQL, Better Auth, Stripe",
  devops:
    "Docker, GitHub Actions, Google Cloud (Cloud Run, Cloud SQL), Cloudflare, Ubuntu/Linux",
  ai: "PyTorch, Hugging Face, scikit-learn, pandas, YOLO, LangChain",
};

export const translations: Record<Locale, Translation> = {
  en: {
    locale: "en",
    lang: "en",
    dir: "ltr",
    title: "Sea · Wachirawich Boonsin",
    description:
      "Wachirawich (Sea) Boonsin, Computer Engineering student at Chulalongkorn University, looking for DevOps, backend, full-stack and AI internships.",
    themeLabel: "Toggle light and dark theme",
    switchLabel: "Switch language to Thai",
    switchHref: "/th/",
    switchText: "TH",
    introText: "Hello I'm Sea",
    scrollLabel: "About me",
    name: "Wachirawich Boonsin",
    school: "Computer Engineering (CEDT), Chulalongkorn University",
    photoAlt: "Photo of Sea",
    about:
      "First-year CEDT student. I set up automated deployment on Google Cloud for platforms that served 5,000+ users, founded an online store platform, and fine-tuned a YOLO detector for an adaptive traffic-light project.",
    seekingLead: "Looking for internships in",
    seekingRoles: "DevOps, backend, full-stack or AI",
    resumeLabel: "Resume (PDF)",
    githubLabel: "GitHub",
    emailLabel: "Email",
    workLabel: "Work and projects",
    projects: [
      {
        period: "2026 – now",
        title: "Openraan",
        slug: "openraan",
        role: "Founder & full-stack developer",
        summary:
          "An online store builder for Thai sellers. I rebuilt my low-adoption store builder Limt.site (Supabase + VPS) from scratch as Openraan, where each seller manages their own store.",
        features: [
          {
            name: "Payments",
            text: "Stripe, PromptPay and TrueMoney, plus bank-transfer slip checks. Live with Stripe payments enabled.",
          },
          {
            name: "Team",
            text: "Invite staff as admin or member and choose which areas each person can use.",
          },
          {
            name: "Stock",
            text: "Holds items while a customer pays, returns them if the order is cancelled, and logs every change.",
          },
          {
            name: "Parcels",
            text: "Delivery address at checkout, shipping fees, courier and tracking number.",
          },
          {
            name: "Email",
            text: "Receipts, parcel tracking and account emails, sent through Resend.",
          },
          {
            name: "File storage",
            text: "Cloudflare R2, with private files for buyers kept apart from public shop images.",
          },
          {
            name: "Plans and offers",
            text: "Subscription plans, seller wallets, coupons and flash sales.",
          },
        ],
        bullets: [
          "CI runs about 20,900 automated tests (unit, security and end-to-end browser tests) on every pull request. Splitting them into parallel shards cut a run from over an hour to about 9 minutes.",
          "Releases go to Google Cloud Run and Cloudflare only after all tests pass and I approve, then roll out gradually (canary). Scaling down when idle cut hosting cost by about 80%.",
          "Agile sprints; each milestone delivers a full working flow (UI, API, database).",
        ],
        tech: tech.openraan,
        links: [{ label: "Openraan live site", href: links.openraan }],
      },
      {
        period: "2026",
        title: "CU First Date & Rubpuenkaomai 2026",
        slug: "cu-events",
        role: "DevOps in the backend team · ISD, Student Government of Chulalongkorn University",
        bullets: [
          "Set up Cloud Run, Cloud SQL, the repo and OAuth from scratch for two university event platforms used by 5,000+ people.",
          "Built CI/CD pipelines (GitHub Actions) to Google Cloud with separate staging and production environments, which roll back automatically if a release fails.",
        ],
        tech: tech.sgcu,
        links: [{ label: "CU events backend repo", href: links.sgcu }],
      },
      {
        period: "2026 – now",
        title: "CEDT Solution (Capstone)",
        slug: "cedt-solution",
        role: "Team lead & DevOps",
        bullets: [
          "Took over the Capstone platform from an earlier student team (students submit proposals; POs and advisors grade projects) and built its CI/CD: checks on every change, a staging site, and deploys that roll back on failure.",
          "Lead the team while owning DevOps: split tasks and turn meetings into clear requirements.",
        ],
        tech: tech.capstone,
      },
      {
        period: "2026 – now",
        title: "Adaptive Traffic Control",
        slug: "traffic-control",
        role: "CV & simulation developer · Chula Engineering × Sriracha, Chonburi",
        summary:
          "Traffic lights that adjust their timing from camera vehicle counts.",
        note: "Research, tested in simulation",
        bullets: [
          "Trained the vehicle detector (YOLO26s) on 299 hand-labelled Thai traffic images. On 100 day and night images it found 82% of vehicles (original YOLO26s: 40%) and cut count error from 10 to 3 vehicles.",
          "Designed a way to estimate cars in the blind spot between two cameras (each sees only 20 to 50 m), more accurate than the cameras alone, tested in SUMO.",
          "Designed and improved how the lights decide which direction gets green next, tested in SUMO.",
        ],
        tech: tech.traffic,
      },
      {
        period: "2026",
        title: "Super AI Engineer Season 6",
        role: "Level 1 · Thailand's national AI talent program (AIAT)",
        summary:
          "Completed all Level 1 workshops and hackathons, including these projects.",
        features: [
          {
            icon: "vision",
            name: "Computer vision",
            text: "House recognition",
          },
          { icon: "language", name: "NLP", text: "Thai word segmentation" },
          { icon: "health", name: "Machine learning", text: "Heart disease" },
          { icon: "signal", name: "Signal processing", text: "Sleep staging" },
          {
            icon: "multimodal",
            name: "Multimodal",
            text: "Thai image captioning",
          },
          {
            icon: "search",
            name: "Thai RAG",
            text: "Answers questions from documents",
          },
          {
            icon: "scan",
            name: "OCR",
            text: "Turns scanned Thai documents into tables",
          },
        ],
        bullets: [
          "Reached the interview round, one of 303 selected from 10,457 applicants.",
        ],
        tech: tech.superai,
      },
      {
        period: "2026",
        title: "RunJump",
        slug: "runjump",
        role: "Developer · King Chulalongkorn Memorial Hospital",
        bullets: [
          "Built brain-training games for seniors, now in hospital use with 136 accounts and 6,700+ play sessions.",
          "Built an auth system that integrates with partner platforms.",
        ],
        tech: tech.runjump,
      },
      {
        period: "2025",
        title: "BrillianFlashcard",
        slug: "brillianflashcard",
        role: "Product & front-end lead",
        summary:
          "An LLM + RAG study tool that generates flashcards and summaries. Won 1st place and THB 30,000 at CEDT Innovation Summit 2025 (Education Track).",
        bullets: [],
        tech: tech.flashcard,
      },
    ],
    sideLabel: "Side projects",
    sideProjects: [
      {
        period: "2025",
        title: "Thai typing practice",
        slug: "thai-typing",
        summary:
          "Web app to practise typing Thai words, including a listen-and-type mode.",
        tech: tech.typing,
        links: [{ label: "Thai typing practice repo", href: links.typing }],
      },
      {
        period: "2025",
        title: "Thai-English Keyboard Converter",
        slug: "keyboard-converter",
        summary:
          "Chrome extension that fixes text typed with the wrong keyboard language.",
        tech: tech.keyboard,
        links: [{ label: "Keyboard Converter repo", href: links.keyboard }],
      },
      {
        period: "2025",
        title: "Stock portfolio tracker",
        slug: "stock-tracker",
        summary:
          "Works out FIFO cost basis and portfolio performance from a CSV of trades.",
        tech: tech.stock,
        links: [{ label: "Stock tracker repo", href: links.stock }],
      },
    ],
    activityLabel: "GitHub activity",
    activityTotal: "{n} contributions in the last year",
    honorsLabel: "Honors",
    honors: [
      {
        period: "2025",
        award: "1st place, THB 30,000",
        event: "CEDT Innovation Summit, Education Track",
      },
      {
        period: "2025",
        award: "Honorable mention",
        event: "National Software Contest (NSC)",
      },
      {
        period: "2025",
        award: "Honorable mention",
        event: "MRTA Innovation Camp",
      },
      { period: "2025", award: "Finalist", event: "TPA Robot ROBO Rescue" },
    ],
    educationLabel: "Education",
    courseworkLabel: "Coursework",
    education: [
      {
        period: "2026 – now",
        school: "Chulalongkorn University",
        detail: "B.Eng. Computer Engineering and Digital Technology (CEDT)",
        coursework:
          "Data Structures & Algorithms, Discrete Math, Digital Logic",
      },
      {
        period: "Graduated 2026",
        school: "Rayongwittayakom School",
        detail: "Science-Math-Computer (Wit-Com) program · GPAX 3.84/4.00",
        coursework: "IoT, Data Science",
      },
    ],
    skillsLabel: "Skills",
    skills: [
      { label: "Languages", value: skillValues.languages },
      { label: "Web & backend", value: skillValues.web },
      { label: "DevOps & cloud", value: skillValues.devops },
      { label: "AI & ML", value: skillValues.ai },
      {
        label: "Other",
        value:
          "Agile/Scrum, Git/GitHub, Figma, Arduino, Blynk · GDG Chula Sponsor Team · Thai (native), English (B1)",
      },
    ],
    contactTitle: "Let's talk.",
    contactText: "Open to internships in DevOps, backend, full-stack and AI.",
    emailMe: "Email me",
    navLabel: "On this page",
    menuLabel: "Open menu",
    closeLabel: "Close menu",
    mediaLabel: "Pictures and video",
    prevLabel: "Previous slide",
    nextLabel: "Next slide",
    playLabel: "Play video",
    pauseLabel: "Pause video",
  },
  th: {
    locale: "th",
    lang: "th",
    dir: "ltr",
    title: "ซี · วชิรวิชญ์ บุญสินธุ์",
    description:
      "วชิรวิชญ์ (ซี) บุญสินธุ์ นิสิตวิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT) จุฬาลงกรณ์มหาวิทยาลัย กำลังหาที่ฝึกงานด้าน DevOps, backend, full-stack และ AI",
    themeLabel: "สลับธีมสว่างและมืด",
    switchLabel: "เปลี่ยนภาษาเป็นอังกฤษ",
    switchHref: "/",
    switchText: "EN",
    introText: "สวัสดีครับ ผมซี",
    scrollLabel: "เกี่ยวกับผม",
    name: "วชิรวิชญ์ บุญสินธุ์",
    school:
      "สาขาวิชาวิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT) คณะวิศวกรรมศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย",
    photoAlt: "รูปของซี",
    about:
      "นิสิตชั้นปีที่ 1 หลักสูตร CEDT ผมวางระบบ deploy อัตโนมัติบน Google Cloud ให้แพลตฟอร์มที่มีผู้ใช้กว่า 5,000 คน ก่อตั้งแพลตฟอร์มร้านค้าออนไลน์ และ fine-tune โมเดล YOLO สำหรับตรวจจับรถในโปรเจกต์ไฟจราจรแบบปรับเวลาอัตโนมัติ",
    seekingLead: "กำลังหาที่ฝึกงานด้าน",
    seekingRoles: "DevOps, backend, full-stack หรือ AI",
    resumeLabel: "เรซูเม่ (PDF)",
    githubLabel: "GitHub",
    emailLabel: "อีเมล",
    workLabel: "งานและโปรเจกต์",
    projects: [
      {
        period: "2569 – ปัจจุบัน",
        title: "Openraan",
        slug: "openraan",
        role: "ผู้ก่อตั้งและ full-stack developer",
        summary:
          "แพลตฟอร์มสร้างร้านค้าออนไลน์สำหรับผู้ขายชาวไทย ผมเขียนใหม่ทั้งหมดจาก Limt.site (Supabase + VPS) ที่มีคนใช้น้อย ให้ผู้ขายแต่ละรายจัดการร้านของตัวเองได้",
        features: [
          {
            name: "รับชำระเงิน",
            text: "Stripe, PromptPay และ TrueMoney พร้อมตรวจสลิปโอนเงิน เปิดรับเงินจริงผ่าน Stripe แล้ว",
          },
          {
            name: "ทีมงาน",
            text: "เชิญพนักงานเป็นแอดมินหรือสมาชิก และเลือกได้ว่าแต่ละคนใช้ส่วนไหนได้บ้าง",
          },
          {
            name: "สต็อกสินค้า",
            text: "จองสินค้าไว้ระหว่างลูกค้าชำระเงิน คืนสต็อกเมื่อยกเลิก และเก็บประวัติทุกการเปลี่ยนแปลง",
          },
          {
            name: "จัดส่งพัสดุ",
            text: "กรอกที่อยู่ตอนสั่งซื้อ คิดค่าส่ง เลือกขนส่ง และแจ้งเลขพัสดุ",
          },
          {
            name: "ส่งอีเมล",
            text: "ใบเสร็จ เลขพัสดุ และอีเมลบัญชีผู้ใช้ ส่งผ่าน Resend",
          },
          {
            name: "จัดเก็บไฟล์",
            text: "ใช้ Cloudflare R2 แยกไฟล์ส่วนตัวของผู้ซื้อออกจากรูปสาธารณะของร้าน",
          },
          {
            name: "แพ็กเกจและโปรโมชัน",
            text: "แพ็กเกจสมาชิก กระเป๋าเงินผู้ขาย คูปอง และ flash sale",
          },
        ],
        bullets: [
          "CI รันเทสต์อัตโนมัติราว 20,900 ตัว (unit, security และ end-to-end ผ่านเบราว์เซอร์) ทุก pull request การแบ่งเทสต์ให้รันขนานกันลดเวลาจากกว่าหนึ่งชั่วโมงเหลือราว 9 นาที",
          "ปล่อยขึ้น Google Cloud Run และ Cloudflare เมื่อเทสต์ผ่านทั้งหมดและผมอนุมัติแล้วเท่านั้น จากนั้นค่อย ๆ ปล่อยทีละส่วน (canary) การลดเครื่องตอนไม่มีคนใช้ช่วยลดค่าโฮสต์ได้ราว 80%",
          "ทำงานแบบ Agile sprint แต่ละ milestone ส่งมอบ flow ที่ใช้งานได้ครบ (UI, API, ฐานข้อมูล)",
        ],
        tech: tech.openraan,
        links: [{ label: "เว็บ Openraan", href: links.openraan }],
      },
      {
        period: "2569",
        title: "CU First Date & รับเพื่อนก้าวใหม่ 2026",
        slug: "cu-events",
        role: "DevOps ในทีม backend · ฝ่ายพัฒนาระบบสารสนเทศ (ISD) องค์การบริหารสโมสรนิสิตจุฬาลงกรณ์มหาวิทยาลัย (อบจ.)",
        bullets: [
          "วางระบบ Cloud Run, Cloud SQL, repo และ OAuth ตั้งแต่เริ่มต้น ให้แพลตฟอร์มกิจกรรมมหาวิทยาลัย 2 งานที่มีผู้ใช้กว่า 5,000 คน",
          "สร้าง CI/CD (GitHub Actions) ขึ้น Google Cloud แยก staging กับ production และ rollback อัตโนมัติเมื่อปล่อยเวอร์ชันไม่สำเร็จ",
        ],
        tech: tech.sgcu,
        links: [{ label: "repo ระบบหลังบ้านงาน CU", href: links.sgcu }],
      },
      {
        period: "2569 – ปัจจุบัน",
        title: "CEDT Solution (Capstone)",
        slug: "cedt-solution",
        role: "หัวหน้าทีมและ DevOps",
        bullets: [
          "รับช่วงแพลตฟอร์ม Capstone ต่อจากทีมนิสิตรุ่นก่อน (นิสิตส่งข้อเสนอโครงงาน ส่วน PO และอาจารย์ที่ปรึกษาให้คะแนน) และสร้าง CI/CD: ตรวจสอบทุกการเปลี่ยนแปลง มีเว็บ staging และ rollback เมื่อ deploy ไม่สำเร็จ",
          "นำทีมควบคู่กับการดูแล DevOps: แบ่งงาน และสรุปการประชุมเป็น requirement ที่ชัดเจน",
        ],
        tech: tech.capstone,
      },
      {
        period: "2569 – ปัจจุบัน",
        title: "Adaptive Traffic Control",
        slug: "traffic-control",
        role: "นักพัฒนา CV และ simulation · คณะวิศวกรรมศาสตร์ จุฬาฯ × ศรีราชา จ.ชลบุรี",
        summary: "ไฟจราจรที่ปรับเวลาเองจากจำนวนรถที่กล้องนับได้",
        note: "งานวิจัย ทดสอบในแบบจำลอง",
        bullets: [
          "เทรนโมเดลตรวจจับรถ (YOLO26s) ด้วยภาพจราจรในไทย 299 ภาพที่ติดป้ายกำกับ (label) ด้วยมือ ทดสอบกับภาพกลางวันและกลางคืน 100 ภาพ ตรวจเจอรถ 82% (YOLO26s เดิม 40%) และลดความคลาดเคลื่อนในการนับรถจาก 10 เหลือ 3 คัน",
          "ออกแบบวิธีประมาณจำนวนรถในจุดบอดระหว่างกล้องสองตัว (แต่ละตัวเห็นได้แค่ 20 ถึง 50 เมตร) แม่นกว่าใช้กล้องอย่างเดียว ทดสอบใน SUMO",
          "ออกแบบและปรับวิธีที่ไฟจราจรเลือกว่าทิศไหนได้ไฟเขียวต่อไป ทดสอบใน SUMO",
        ],
        tech: tech.traffic,
      },
      {
        period: "2569",
        title: "Super AI Engineer Season 6",
        role: "Level 1 · โครงการพัฒนาบุคลากรด้าน AI ระดับประเทศ โดยสมาคมปัญญาประดิษฐ์ประเทศไทย (AIAT)",
        summary:
          "ผ่าน workshop และ hackathon ของ Level 1 ครบทุกด้าน รวมถึงผลงานเหล่านี้",
        features: [
          { icon: "vision", name: "Computer vision", text: "จดจำภาพบ้าน" },
          { icon: "language", name: "NLP", text: "ตัดคำไทย" },
          { icon: "health", name: "Machine learning", text: "โรคหัวใจ" },
          { icon: "signal", name: "Signal processing", text: "แบ่งระยะการนอน" },
          {
            icon: "multimodal",
            name: "Multimodal",
            text: "บรรยายภาพเป็นภาษาไทย",
          },
          { icon: "search", name: "RAG ภาษาไทย", text: "ตอบคำถามจากเอกสาร" },
          {
            icon: "scan",
            name: "OCR",
            text: "แปลงเอกสารภาษาไทยฉบับสแกนให้เป็นตาราง",
          },
        ],
        bullets: [
          "ผ่านเข้ารอบสัมภาษณ์ เป็นหนึ่งใน 303 คนจากผู้สมัคร 10,457 คน",
        ],
        tech: tech.superai,
      },
      {
        period: "2569",
        title: "RunJump",
        slug: "runjump",
        role: "นักพัฒนา · โรงพยาบาลจุฬาลงกรณ์ สภากาชาดไทย",
        bullets: [
          "สร้างเกมฝึกสมองสำหรับผู้สูงอายุ ใช้งานจริงในโรงพยาบาลแล้ว มี 136 บัญชีผู้ใช้ และมีการเล่นกว่า 6,700 ครั้ง",
          "สร้างระบบยืนยันตัวตนที่เชื่อมกับแพลตฟอร์มพาร์ตเนอร์",
        ],
        tech: tech.runjump,
      },
      {
        period: "2568",
        title: "BrillianFlashcard",
        slug: "brillianflashcard",
        role: "หัวหน้าฝั่ง product และ front-end",
        summary:
          "เครื่องมือช่วยอ่านหนังสือด้วย LLM + RAG ที่สร้างแฟลชการ์ดและสรุปเนื้อหา ได้รางวัลชนะเลิศพร้อมเงินรางวัล 30,000 บาท ในงาน CEDT Innovation Summit 2025 (Education Track)",
        bullets: [],
        tech: tech.flashcard,
      },
    ],
    sideLabel: "โปรเจกต์อื่น ๆ",
    sideProjects: [
      {
        period: "2568",
        title: "ฝึกพิมพ์ภาษาไทย",
        slug: "thai-typing",
        summary: "เว็บแอปฝึกพิมพ์คำศัพท์ภาษาไทย มีโหมดฟังเสียงแล้วพิมพ์",
        tech: tech.typing,
        links: [{ label: "repo ฝึกพิมพ์ภาษาไทย", href: links.typing }],
      },
      {
        period: "2568",
        title: "Thai-English Keyboard Converter",
        slug: "keyboard-converter",
        summary:
          "ส่วนขยาย Chrome ที่แก้ข้อความซึ่งพิมพ์โดยลืมเปลี่ยนภาษาแป้นพิมพ์",
        tech: tech.keyboard,
        links: [{ label: "repo Keyboard Converter", href: links.keyboard }],
      },
      {
        period: "2568",
        title: "Stock portfolio tracker",
        slug: "stock-tracker",
        summary:
          "คำนวณต้นทุนแบบ FIFO และผลตอบแทนพอร์ตจากไฟล์ CSV รายการซื้อขาย",
        tech: tech.stock,
        links: [{ label: "repo Stock tracker", href: links.stock }],
      },
    ],
    activityLabel: "กิจกรรมบน GitHub",
    activityTotal: "{n} contributions ในช่วงหนึ่งปีที่ผ่านมา",
    honorsLabel: "รางวัล",
    honors: [
      {
        period: "2568",
        award: "ชนะเลิศ เงินรางวัล 30,000 บาท",
        event: "CEDT Innovation Summit, Education Track",
      },
      {
        period: "2568",
        award: "รางวัลชมเชย",
        event: "การแข่งขันพัฒนาโปรแกรมคอมพิวเตอร์แห่งประเทศไทย (NSC)",
      },
      {
        period: "2568",
        award: "รางวัลชมเชย",
        event: "MRTA Innovation Camp การรถไฟฟ้าขนส่งมวลชนแห่งประเทศไทย (รฟม.)",
      },
      {
        period: "2568",
        award: "ผู้เข้ารอบสุดท้าย",
        event: "TPA Robot ROBO Rescue สมาคมส่งเสริมเทคโนโลยี (ไทย-ญี่ปุ่น)",
      },
    ],
    educationLabel: "การศึกษา",
    courseworkLabel: "วิชาที่เรียน",
    education: [
      {
        period: "2569 – ปัจจุบัน",
        school: "จุฬาลงกรณ์มหาวิทยาลัย",
        detail: "วศ.บ. วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT)",
        coursework:
          "โครงสร้างข้อมูลและอัลกอริทึม, คณิตศาสตร์ดิสครีต, ดิจิทัลลอจิก",
      },
      {
        period: "จบปี 2569",
        school: "โรงเรียนระยองวิทยาคม",
        detail:
          "แผนการเรียนวิทยาศาสตร์-คณิตศาสตร์-คอมพิวเตอร์ (วิทย์-คอม) · GPAX 3.84/4.00",
        coursework:
          "อินเทอร์เน็ตของสรรพสิ่ง (IoT), วิทยาการข้อมูล (Data Science)",
      },
    ],
    skillsLabel: "ทักษะ",
    skills: [
      { label: "ภาษาโปรแกรม", value: skillValues.languages },
      { label: "เว็บและ backend", value: skillValues.web },
      { label: "DevOps และคลาวด์", value: skillValues.devops },
      { label: "AI และ ML", value: skillValues.ai },
      {
        label: "อื่น ๆ",
        value:
          "Agile/Scrum, Git/GitHub, Figma, Arduino, Blynk · ทีมสปอนเซอร์ GDG Chula · ไทย (ภาษาแม่), อังกฤษ (B1)",
      },
    ],
    contactTitle: "คุยกันได้ครับ",
    contactText: "กำลังมองหาโอกาสฝึกงานด้าน DevOps, backend, full-stack และ AI",
    emailMe: "ส่งอีเมล",
    navLabel: "ในหน้านี้",
    menuLabel: "เปิดเมนู",
    closeLabel: "ปิดเมนู",
    mediaLabel: "ภาพและวิดีโอ",
    prevLabel: "สไลด์ก่อนหน้า",
    nextLabel: "สไลด์ถัดไป",
    playLabel: "เล่นวิดีโอ",
    pauseLabel: "หยุดวิดีโอ",
  },
};
