import type { Locale } from "@/types"

type NavigationCopy = {
  home: string; privacy: string; terms: string;
  openMenu: string; closeMenu: string; switchLanguage: string;
}

export const navigationCopy: Record<Locale, NavigationCopy> = {
  zh: {"home": "首页", "privacy": "隐私政策", "terms": "使用条款", "openMenu": "打开菜单", "closeMenu": "关闭菜单", "switchLanguage": "切换语言"},
  en: {"home": "Home", "privacy": "Privacy", "terms": "Terms", "openMenu": "Open menu", "closeMenu": "Close menu", "switchLanguage": "Switch language"},
  ms: {"home": "Laman Utama", "privacy": "Privasi", "terms": "Terma", "openMenu": "Buka menu", "closeMenu": "Tutup menu", "switchLanguage": "Tukar bahasa"},
  ja: {"home": "ホーム", "privacy": "プライバシー", "terms": "利用規約", "openMenu": "メニューを開く", "closeMenu": "メニューを閉じる", "switchLanguage": "言語を変更"},
  ko: {"home": "홈", "privacy": "개인정보 처리방침", "terms": "이용약관", "openMenu": "메뉴 열기", "closeMenu": "메뉴 닫기", "switchLanguage": "언어 변경"},
  th: {"home": "หน้าแรก", "privacy": "ความเป็นส่วนตัว", "terms": "ข้อกำหนดการใช้งาน", "openMenu": "เปิดเมนู", "closeMenu": "ปิดเมนู", "switchLanguage": "เปลี่ยนภาษา"},
  es: {"home": "Inicio", "privacy": "Privacidad", "terms": "Términos", "openMenu": "Abrir menú", "closeMenu": "Cerrar menú", "switchLanguage": "Cambiar idioma"},
}
