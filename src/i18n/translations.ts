export type Locale = "en" | "th";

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
  eyebrow: string;
  heading: string;
  emptyState: string;
  introText: string;
  timelineLabel: string;
  timeline: {
    period: string;
    title: string;
    organization: string;
    location?: string;
    current: boolean;
  }[];
};

export const translations: Record<Locale, Translation> = {
  en: {
    locale: "en",
    lang: "en",
    dir: "ltr",
    title: "Bio",
    description: "A personal bilingual bio page.",
    themeLabel: "Toggle light and dark theme",
    switchLabel: "Switch language to Thai",
    switchHref: "/th/",
    switchText: "TH",
    eyebrow: "Personal bio",
    heading: "Your bio goes here.",
    emptyState:
      "Add your name, story, links, and selected work when you are ready.",
    introText: "Hello I'm Sea",
    timelineLabel: "Timeline",
    timeline: [
      {
        period: "2026 - Present",
        title: "B.Eng., Computer Engineering and Digital Technology",
        organization: "Chulalongkorn University",
        location: "Bangkok, Thailand",
        current: true,
      },
      {
        period: "2026 - Present",
        title: "DevOps",
        organization:
          "Information System Development (ISD) Department, Student Government of Chulalongkorn University",
        current: true,
      },
    ],
  },
  th: {
    locale: "th",
    lang: "th",
    dir: "ltr",
    title: "ประวัติ",
    description: "หน้าแนะนำตัวสองภาษา",
    themeLabel: "สลับธีมสว่างและมืด",
    switchLabel: "เปลี่ยนภาษาเป็นอังกฤษ",
    switchHref: "/",
    switchText: "EN",
    eyebrow: "หน้าแนะนำตัว",
    heading: "พื้นที่สำหรับประวัติของคุณ",
    emptyState: "เพิ่มชื่อ เรื่องราว ลิงก์ และผลงานที่ต้องการแสดงเมื่อพร้อม",
    introText: "สวัสดีครับ ผมซี",
    timelineLabel: "ไทม์ไลน์",
    timeline: [
      {
        period: "2569 - ปัจจุบัน",
        title: "B.Eng., Computer Engineering and Digital Technology",
        organization: "จุฬาลงกรณ์มหาวิทยาลัย",
        location: "กรุงเทพฯ ประเทศไทย",
        current: true,
      },
      {
        period: "2569 - ปัจจุบัน",
        title: "DevOps",
        organization:
          "ฝ่ายพัฒนาระบบสารสนเทศ องค์การบริหารสโมสรนิสิตจุฬาลงกรณ์มหาวิทยาลัย",
        current: true,
      },
    ],
  },
};
