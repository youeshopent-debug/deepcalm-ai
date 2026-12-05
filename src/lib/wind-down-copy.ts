import type { Locale } from "@/types"
type WindDownCopy = [title: string, description: string, how: string, comfort: string, journal: string, linkLabel: string]
export const windDownCopy: Record<Locale, WindDownCopy> = {
  zh: ["1 分钟睡前放松练习", "今天的事先放一放。跟着屏幕做一段简短的安静练习，不用下载，也不用登录。", "怎么开始", "找一个舒服的位置，看着画面提示就好。如果节奏不舒服，可以回到自然呼吸，或随时关闭。", "接着写三行情绪日记", "查看练习说明"],
  en: ["1-Minute Bedtime Wind-Down", "Take a short, quiet pause before bed. Follow the on-screen cue without downloading anything or signing in.", "How to start", "Get comfortable and follow the cue if it suits you. Return to your normal breathing or close the exercise whenever you like.", "Try the three-line mood journal next", "See how the exercise works"],
  ms: ["Relaksasi 1 Minit Sebelum Tidur", "Ambil masa untuk bertenang sebelum tidur. Ikut panduan pada skrin tanpa memuat turun aplikasi atau log masuk.", "Cara bermula", "Duduk atau baring dengan selesa. Jika rentaknya tidak sesuai, kembali kepada pernafasan biasa atau tutup latihan.", "Cuba jurnal emosi tiga baris", "Lihat cara latihan ini berfungsi"],
  ja: ["眠る前の1分リラックス", "寝る前に少しだけ立ち止まり、画面の合図を見ながら過ごしましょう。ダウンロードやログインは不要です。", "始め方", "楽な姿勢をとってください。合わないと感じたら自然な呼吸に戻り、いつでも終了できます。", "次は気分を三行で記録する", "練習の流れを見る"],
  ko: ["잠들기 전 1분 휴식", "잠들기 전 잠깐 쉬어 보세요. 다운로드나 로그인 없이 화면 안내를 볼 수 있습니다.", "시작하는 방법", "편안한 자세에서 화면을 보세요. 리듬이 불편하면 평소처럼 숨을 쉬거나 언제든 닫을 수 있습니다.", "감정 일기 세 줄 쓰기", "연습 방법 보기"],
  th: ["ผ่อนคลาย 1 นาทีก่อนนอน", "พักใจสั้น ๆ ก่อนนอน แล้วดูคำแนะนำบนหน้าจอ ไม่ต้องดาวน์โหลดแอปหรือเข้าสู่ระบบ", "วิธีเริ่ม", "อยู่ในท่าที่สบาย หากจังหวะไม่เหมาะ ให้กลับไปหายใจตามปกติหรือปิดแบบฝึกได้ทุกเมื่อ", "ลองเขียนบันทึกอารมณ์สามบรรทัดต่อ", "ดูวิธีทำแบบฝึก"],
  es: ["Pausa de 1 minuto antes de dormir", "Tómate una pausa breve antes de acostarte. Sigue la guía en pantalla sin descargar nada ni iniciar sesión.", "Cómo empezar", "Ponte en una postura cómoda. Si el ritmo no te va bien, vuelve a respirar con normalidad o cierra el ejercicio cuando quieras.", "Prueba después el diario emocional de tres líneas", "Ver cómo funciona la pausa"],
}
