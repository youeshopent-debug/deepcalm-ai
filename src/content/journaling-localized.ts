import type { Locale } from "@/types"
import type { TopicContent } from "./topics"

const guides: Partial<Record<Locale, TopicContent>> = {
  ms: {
    science: "Jurnal emosi membantu anda membezakan apa yang berlaku daripada apa yang anda fikir atau rasakan. Ia alat untuk memahami diri, bukan ujian atau rawatan. Anda tidak perlu menulis tentang pengalaman yang membuat anda tidak selesa.",
    fitnessGuide: "## Tiga baris untuk bermula\n1. Apa yang berlaku? Catat satu perkara yang boleh diperhatikan.\n2. Apa yang saya rasa? Pilih satu atau dua perkataan.\n3. Apa langkah kecil seterusnya? Pilih sesuatu yang boleh dibuat.\n## Contoh\nSaya belum menerima balasan selepas menghantar sebut harga. Saya rasa risau. Esok saya akan susuli sekali.",
    faqItems: [
      { q: "Bagaimana jika saya tidak tahu mahu menulis apa?", a: "Mulakan dengan satu peristiwa kecil hari ini. Satu ayat pun memadai." },
      { q: "Bagaimana jika menulis membuatkan saya lebih tertekan?", a: "Berhenti seketika. Anda boleh memilih topik lain atau bercakap dengan orang yang anda percayai." },
    ],
  },
  ja: {
    science: "気分の日記では、起きた事実と、そのときの考えや気持ちを分けて記録します。自分を振り返るための道具であり、診断や治療ではありません。つらい経験を無理に書く必要はありません。",
    fitnessGuide: "## まずは三行で\n1. 何が起きた？ 誰かが見ても分かる事実を一つ書く。\n2. どう感じた？ 気持ちを一つか二つの言葉で表す。\n3. 次に何をする？ 実行できる小さな行動を一つ選ぶ。\n## 記入例\n見積もりを送ったが、まだ返信がない。不安になった。明日、一度だけ確認の連絡をする。",
    faqItems: [
      { q: "何を書けばよいか分からないときは？", a: "今日の小さな出来事を一つ選びましょう。一文だけでも十分です。" },
      { q: "書いていてつらくなったら？", a: "いったんやめて、別の話題にするか、信頼できる人に話してみましょう。" },
    ],
  },
  ko: {
    science: "감정 일기는 실제로 일어난 일과 그때의 생각·감정을 구분해 기록하는 방법입니다. 자기 이해를 돕는 도구이지 진단이나 치료가 아닙니다. 괴로운 경험을 억지로 적을 필요는 없습니다.",
    fitnessGuide: "## 세 줄로 시작하기\n1. 무슨 일이 있었나요? 관찰할 수 있는 사실을 하나 적습니다.\n2. 어떤 기분이었나요? 감정을 한두 단어로 써 봅니다.\n3. 다음에 무엇을 할까요? 할 수 있는 작은 행동을 하나 고릅니다.\n## 예시\n견적을 보냈지만 아직 답장이 없다. 걱정된다. 내일 한 번 확인 연락을 하겠다.",
    faqItems: [
      { q: "무엇을 써야 할지 모르겠어요.", a: "오늘 있었던 작은 일 하나부터 시작해 보세요. 한 문장도 괜찮습니다." },
      { q: "쓰면서 마음이 더 힘들어지면요?", a: "잠시 멈추세요. 다른 주제를 선택하거나 믿을 수 있는 사람에게 이야기할 수 있습니다." },
    ],
  },
  th: {
    science: "บันทึกอารมณ์ช่วยแยกสิ่งที่เกิดขึ้นจริงออกจากความคิดและความรู้สึก เป็นเครื่องมือสำหรับทบทวนตัวเอง ไม่ใช่การวินิจฉัยหรือการรักษา ไม่จำเป็นต้องฝืนเขียนถึงเรื่องที่ทำให้ไม่สบายใจ",
    fitnessGuide: "## เริ่มด้วยสามบรรทัด\n1. เกิดอะไรขึ้น? เขียนข้อเท็จจริงที่สังเกตได้หนึ่งอย่าง\n2. รู้สึกอย่างไร? เลือกคำบอกความรู้สึกหนึ่งหรือสองคำ\n3. จะทำอะไรต่อ? เลือกสิ่งเล็ก ๆ ที่ทำได้หนึ่งอย่าง\n## ตัวอย่าง\nส่งใบเสนอราคาไปแล้วแต่ยังไม่ได้รับคำตอบ รู้สึกกังวล พรุ่งนี้จะติดตามหนึ่งครั้ง",
    faqItems: [
      { q: "ถ้าไม่รู้ว่าจะเขียนอะไรล่ะ?", a: "เริ่มจากเรื่องเล็ก ๆ ที่เกิดขึ้นวันนี้ เขียนเพียงประโยคเดียวก็ได้" },
      { q: "ถ้าเขียนแล้วรู้สึกแย่ลงล่ะ?", a: "พักก่อนได้ ลองเปลี่ยนเรื่องหรือคุยกับคนที่ไว้ใจ" },
    ],
  },
  es: {
    science: "Un diario emocional te ayuda a separar lo que ocurrió de lo que pensaste o sentiste. Sirve para reflexionar, no para diagnosticar ni tratar. No hace falta escribir sobre una experiencia que te resulte incómoda.",
    fitnessGuide: "## Empieza con tres líneas\n1. ¿Qué pasó? Anota un hecho observable.\n2. ¿Cómo me sentí? Escribe una o dos palabras.\n3. ¿Qué haré después? Elige una acción pequeña que puedas hacer.\n## Ejemplo\nEnvié un presupuesto y aún no me han respondido. Me siento preocupado. Mañana enviaré un mensaje breve de seguimiento.",
    faqItems: [
      { q: "¿Qué hago si no sé qué escribir?", a: "Empieza por algo pequeño que haya ocurrido hoy. Una sola frase basta." },
      { q: "¿Y si me siento peor al escribir?", a: "Haz una pausa. Puedes cambiar de tema o hablar con alguien de confianza." },
    ],
  },
}

export function getLocalizedJournaling(locale: Locale): TopicContent | undefined {
  return guides[locale]
}
