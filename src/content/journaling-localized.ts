import type { Locale } from "@/types"
import type { TopicContent } from "./topics"

export const journalPageCopy: Record<Locale, readonly [title: string, description: string]> = {
  "zh": [
    "睡前心情日记怎么写？三行模板和填写示例",
    "睡前不知道写什么？用三行记下今天发生的事、当下的感受和明天的一小步。附填写示例和可复制的空白模板。"
  ],
  "en": [
    "Bedtime Mood Journal: Three-Line Template and Example",
    "Not sure what to write before bed? Use three lines for what happened today, how you felt, and one small step for tomorrow. Includes a worked example and a blank template to copy."
  ],
  "ms": [
    "Jurnal Emosi Sebelum Tidur: Templat Tiga Baris dan Contoh",
    "Tak pasti apa yang hendak ditulis sebelum tidur? Gunakan tiga baris untuk mencatat apa yang berlaku hari ini, perasaan anda dan satu langkah kecil untuk esok. Contoh isian dan templat kosong untuk disalin disediakan."
  ],
  "ja": [
    "寝る前の気分日記：三行テンプレートと記入例",
    "寝る前に何を書けばいいか迷ったら、今日の出来事、そのときの気持ち、明日の小さな一歩を三行で書いてみましょう。記入例と書き写せる空欄のテンプレート付き。"
  ],
  "ko": [
    "잠들기 전 감정 일기: 세 줄 양식과 작성 예시",
    "잠들기 전에 무엇을 쓸지 막막하다면 오늘 있었던 일, 그때 느낀 감정, 내일 할 작은 행동 하나를 세 줄에 적어 보세요. 작성 예시와 옮겨 적을 수 있는 빈 양식이 있습니다."
  ],
  "th": [
    "บันทึกอารมณ์ก่อนนอน: แบบสามบรรทัดพร้อมตัวอย่าง",
    "ไม่รู้จะเขียนอะไรก่อนนอนใช่ไหม? ใช้สามบรรทัดจดสิ่งที่เกิดขึ้นวันนี้ ความรู้สึกตอนนั้น และสิ่งเล็ก ๆ ที่จะทำพรุ่งนี้ มีตัวอย่างการเขียนและแบบฟอร์มเปล่าให้คัดลอก"
  ],
  "es": [
    "Diario de emociones antes de dormir: plantilla de tres líneas y ejemplo",
    "¿No sabes qué escribir antes de dormir? Anota en tres líneas qué pasó hoy, cómo te sentiste y un pequeño paso para mañana. Incluye un ejemplo completo y una plantilla en blanco para copiar."
  ]
}

const guides: Partial<Record<Locale, TopicContent>> = {
  ms: {
    science: "Jurnal emosi membantu anda membezakan apa yang berlaku daripada apa yang anda fikir atau rasakan. Ia alat untuk memahami diri, bukan ujian atau rawatan. Anda tidak perlu menulis tentang pengalaman yang membuat anda tidak selesa.",
    fitnessGuide: "## Mulakan dengan tiga baris\n1. Apa yang berlaku? Tulis satu ayat tentang perkara yang boleh diperhatikan.\n2. Apa yang saya rasa? Namakan satu atau dua emosi. Jika mahu, beri skor 0 hingga 10 untuk menunjukkan sekuat mana perasaan itu.\n3. Apa langkah seterusnya? Pilih satu tindakan kecil yang boleh anda lakukan.\n## Contoh isian\nFakta: Saya hantar sebut harga dan belum menerima balasan pada pukul 5 petang. Perasaan: Risau, 6/10. Langkah seterusnya: Hantar satu mesej susulan ringkas esok petang dan catatkannya dalam senarai tugasan sekarang.\n## Semak semula selepas seminggu\nTandakan situasi yang berulang dan perhatikan tindakan yang nampaknya membantu. Pertimbangkan juga perubahan lain, seperti waktu tidur atau beban kerja, sebelum membuat kesimpulan.",
    faqItems: [
      { q: "Bagaimana jika saya tidak tahu mahu menulis apa?", a: "Mulakan dengan satu peristiwa kecil hari ini. Satu ayat pun memadai." },
      { q: "Bagaimana jika menulis membuatkan saya lebih tertekan?", a: "Berhenti seketika. Anda boleh memilih topik lain atau bercakap dengan orang yang anda percayai." },
    ],
  },
  ja: {
    science: "気分の日記では、起きた事実と、そのときの考えや気持ちを分けて記録します。自分を振り返るための道具であり、診断や治療ではありません。つらい経験を無理に書く必要はありません。",
    fitnessGuide: "## 三行で始める\n1. 何が起きた？ 見た人にも分かる事実を一文で書く。\n2. どう感じた？ 気持ちを一つか二つの言葉で表す。必要なら強さを0～10で記録する。\n3. 次はどうする？ 実際にできそうな小さな行動を一つ選ぶ。\n## 記入例\n事実：見積もりを送ったが、午後5時までに返事がなかった。気持ち：不安、6/10。次の一歩：明日の午後に短い確認メールを一度送り、今はやることリストに書いておく。\n## 一週間後に振り返る\n繰り返し起きる状況に印を付け、役立ったと思う行動を見てみましょう。結論を出す前に、睡眠や仕事量など他の変化も確認しましょう。",
    faqItems: [
      { q: "何を書けばよいか分からないときは？", a: "今日の小さな出来事を一つ選びましょう。一文だけでも十分です。" },
      { q: "書いていてつらくなったら？", a: "いったんやめて、別の話題にするか、信頼できる人に話してみましょう。" },
    ],
  },
  ko: {
    science: "감정 일기는 실제로 일어난 일과 그때의 생각·감정을 구분해 기록하는 방법입니다. 자기 이해를 돕는 도구이지 진단이나 치료가 아닙니다. 괴로운 경험을 억지로 적을 필요는 없습니다.",
    fitnessGuide: "## 세 줄로 시작하기\n1. 무슨 일이 있었나요? 관찰할 수 있는 사실을 한 문장으로 적어 보세요.\n2. 어떤 기분이었나요? 감정을 한두 단어로 적고, 원한다면 그 강도를 0~10점으로 표시하세요.\n3. 다음에는 무엇을 할까요? 실제로 할 수 있는 작은 행동을 하나 고르세요.\n## 작성 예시\n사실: 견적을 보냈지만 오후 5시까지 답장이 없었다. 감정: 걱정, 6/10. 다음 행동: 내일 오후에 짧은 확인 메시지를 한 번 보내고, 지금 할 일 목록에 적어 둔다.\n## 일주일 뒤 돌아보기\n반복되는 상황에 표시하고 어떤 행동이 도움이 된 것 같은지 살펴보세요. 결론을 내리기 전에 수면이나 업무량 같은 다른 변화도 함께 살펴보세요.",
    faqItems: [
      { q: "무엇을 써야 할지 모르겠다면요?", a: "오늘 있었던 작은 일 하나부터 시작해 보세요. 한 문장도 괜찮습니다." },
      { q: "쓰면서 마음이 더 힘들어지면요?", a: "잠시 멈추세요. 다른 주제를 선택하거나 믿을 수 있는 사람에게 이야기할 수 있습니다." },
    ],
  },
  th: {
    science: "บันทึกอารมณ์ช่วยแยกสิ่งที่เกิดขึ้นจริงออกจากความคิดและความรู้สึก เป็นเครื่องมือสำหรับทบทวนตัวเอง ไม่ใช่การวินิจฉัยหรือการรักษา ไม่จำเป็นต้องฝืนเขียนถึงเรื่องที่ทำให้ไม่สบายใจ",
    fitnessGuide: "## เริ่มด้วยสามบรรทัด\n1. เกิดอะไรขึ้น? เขียนข้อเท็จจริงที่สังเกตได้หนึ่งประโยค\n2. รู้สึกอย่างไร? ใช้หนึ่งหรือสองคำบอกความรู้สึก ถ้าต้องการ ให้คะแนนความรู้สึกนั้นจาก 0 ถึง 10\n3. จะทำอะไรต่อ? เลือกสิ่งเล็ก ๆ หนึ่งอย่างที่ทำได้จริง\n## ตัวอย่างการเขียน\nข้อเท็จจริง: ส่งใบเสนอราคาแล้ว แต่จนถึงห้าโมงเย็นยังไม่ได้รับคำตอบ ความรู้สึก: กังวล 6/10 ขั้นต่อไป: พรุ่งนี้บ่ายส่งข้อความสั้น ๆ เพื่อติดตามหนึ่งครั้ง และจดไว้ในรายการสิ่งที่ต้องทำตอนนี้\n## กลับมาอ่านหลังผ่านไปหนึ่งสัปดาห์\nทำเครื่องหมายเหตุการณ์ที่เกิดซ้ำ และดูว่าสิ่งที่ทำไปอย่างไหนดูเหมือนจะช่วยได้ ก่อนสรุป ลองพิจารณาสิ่งอื่นที่เปลี่ยนด้วย เช่น การนอนหรือปริมาณงาน",
    faqItems: [
      { q: "ถ้าไม่รู้ว่าจะเขียนอะไรล่ะ?", a: "เริ่มจากเรื่องเล็ก ๆ ที่เกิดขึ้นวันนี้ เขียนเพียงประโยคเดียวก็ได้" },
      { q: "ถ้าเขียนแล้วรู้สึกแย่ลงล่ะ?", a: "พักก่อนได้ ลองเปลี่ยนเรื่องหรือคุยกับคนที่ไว้ใจ" },
    ],
  },
  es: {
    science: "Un diario emocional te ayuda a separar lo que ocurrió de lo que pensaste o sentiste. Sirve para reflexionar, no para diagnosticar ni tratar. No hace falta escribir sobre una experiencia que te resulte incómoda.",
    fitnessGuide: "## Empieza con tres líneas\n1. ¿Qué pasó? Escribe una frase sobre un hecho que alguien podría haber observado.\n2. ¿Cómo me sentí? Nombra una o dos emociones. Si quieres, puntúa su intensidad de 0 a 10.\n3. ¿Qué haré después? Elige una acción pequeña que puedas llevar a cabo.\n## Ejemplo completo\nHecho: Envié un presupuesto y a las cinco de la tarde aún no tenía respuesta. Emoción: Preocupación, 6/10. Siguiente paso: Mañana por la tarde enviaré un mensaje breve de seguimiento; ahora lo anoto en mi lista de tareas.\n## Revisa lo escrito al cabo de una semana\nMarca las situaciones que se repiten y fíjate en qué acciones parecen haberte ayudado. Antes de sacar conclusiones, ten en cuenta otros cambios, como el sueño o la carga de trabajo.",
    faqItems: [
      { q: "¿Qué hago si no sé qué escribir?", a: "Empieza por algo pequeño que haya ocurrido hoy. Una sola frase basta." },
      { q: "¿Y si me siento peor al escribir?", a: "Haz una pausa. Puedes cambiar de tema o hablar con alguien de confianza." },
    ],
  },
}

export function getLocalizedJournaling(locale: Locale): TopicContent | undefined {
  return guides[locale]
}
