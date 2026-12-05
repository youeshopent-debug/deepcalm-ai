import type { Locale } from "@/types"

export const moodJournalTemplate = {
  "zh": {
    "lines": [
      "发生了什么？",
      "我有什么感受？",
      "明天我可以做哪一小步？"
    ],
    "copy": "复制三行模板",
    "download": "下载文字模板",
    "done": "已复制。",
    "failed": "无法自动复制，请手动选取文字或下载。",
    "sleep": "要记录上床、起床时间和夜间醒来次数？下载七天睡眠日记（CSV）。"
  },
  "en": {
    "lines": [
      "What happened?",
      "How did I feel?",
      "What small step can I take tomorrow?"
    ],
    "copy": "Copy the three-line template",
    "download": "Download text template",
    "done": "Copied.",
    "failed": "Couldn’t copy automatically. Select the text or download it instead.",
    "sleep": "Tracking bedtimes, wake times or night awakenings? Download the seven-day sleep diary (CSV)."
  },
  "ms": {
    "lines": [
      "Apa yang berlaku?",
      "Apakah perasaan saya?",
      "Apakah satu langkah kecil yang boleh saya ambil esok?"
    ],
    "copy": "Salin templat tiga baris",
    "download": "Muat turun templat teks",
    "done": "Disalin.",
    "failed": "Teks tidak dapat disalin secara automatik. Pilih teks secara manual atau muat turunnya.",
    "sleep": "Mahu catat waktu tidur, waktu bangun atau bilangan kali terjaga pada waktu malam? Muat turun diari tidur tujuh hari (CSV)."
  },
  "ja": {
    "lines": [
      "何が起きた？",
      "どう感じた？",
      "明日できる小さな一歩は？"
    ],
    "copy": "三行テンプレートをコピー",
    "download": "テキスト版をダウンロード",
    "done": "コピーしました。",
    "failed": "自動でコピーできませんでした。文章を選択してコピーするか、ダウンロードしてください。",
    "sleep": "就床・起床の時刻や夜中に目が覚めた回数を記録したい方は、7日間の睡眠日記（CSV）をご利用ください。"
  },
  "ko": {
    "lines": [
      "무슨 일이 있었나요?",
      "어떤 기분이었나요?",
      "내일 할 수 있는 작은 행동은 무엇인가요?"
    ],
    "copy": "세 줄 양식 복사",
    "download": "텍스트 양식 다운로드",
    "done": "복사했습니다.",
    "failed": "자동으로 복사하지 못했습니다. 텍스트를 직접 선택하거나 다운로드하세요.",
    "sleep": "잠자리에 든 시각, 기상 시각이나 밤중에 깬 횟수를 적고 싶다면 7일 수면 일기(CSV)를 내려받으세요."
  },
  "th": {
    "lines": [
      "เกิดอะไรขึ้น?",
      "ฉันรู้สึกอย่างไร?",
      "พรุ่งนี้ฉันจะทำอะไรเล็ก ๆ ได้บ้าง?"
    ],
    "copy": "คัดลอกแบบสามบรรทัด",
    "download": "ดาวน์โหลดแบบบันทึกข้อความ",
    "done": "คัดลอกแล้ว",
    "failed": "คัดลอกอัตโนมัติไม่ได้ โปรดเลือกข้อความเองหรือดาวน์โหลดแทน",
    "sleep": "อยากจดเวลาเข้านอน เวลาตื่น หรือจำนวนครั้งที่ตื่นกลางดึกใช่ไหม? ดาวน์โหลดบันทึกการนอน 7 วัน (CSV)"
  },
  "es": {
    "lines": [
      "¿Qué pasó?",
      "¿Cómo me sentí?",
      "¿Qué pequeño paso puedo dar mañana?"
    ],
    "copy": "Copiar la plantilla de tres líneas",
    "download": "Descargar plantilla de texto",
    "done": "Plantilla copiada.",
    "failed": "No se pudo copiar automáticamente. Selecciona el texto o descárgalo.",
    "sleep": "¿Quieres anotar a qué hora te acuestas y te levantas o cuántas veces te despiertas? Descarga el diario de sueño de siete días (CSV)."
  }
} satisfies Record<Locale, {lines: [string, string, string]; copy: string; download: string; done: string; failed: string; sleep: string}>
