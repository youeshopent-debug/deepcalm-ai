import type { Locale } from "@/types"

type Guide = readonly [title: string, intro: string, action: string, example: string, limit: string]
export const guideSources = {
  "deep-sleep": ["NIH / NHLBI", "https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep", "tools#healing-toolbox"],
  "sleep-anxiety": ["NHS", "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/tackling-your-worries/", "library/journaling#tonight"],
  "stress-relief": ["NHS", "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/", "wind-down"],
} as const

type GuideSlug = keyof typeof guideSources
export function isCoreGuide(slug: string): slug is GuideSlug {
  return Object.prototype.hasOwnProperty.call(guideSources, slug)
}
export const guideLabels: Record<Locale, readonly [string, string, string, string]> = {
  zh: ["可以这样做", "举个例子", "打开配套工具", "参考来源（英语）"],
  en: ["What to try", "An example", "Open the companion tool", "Source"],
  ms: ["Apa yang boleh dicuba", "Contoh", "Buka alat berkaitan", "Sumber (bahasa Inggeris)"],
  ja: ["試せること", "具体例", "関連ツールを開く", "参考資料（英語）"],
  ko: ["이렇게 해 보세요", "예시", "관련 도구 열기", "참고 자료(영어)"],
  th: ["สิ่งที่ลองทำได้", "ตัวอย่าง", "เปิดเครื่องมือที่เกี่ยวข้อง", "แหล่งอ้างอิง (ภาษาอังกฤษ)"],
  es: ["Qué puedes probar", "Un ejemplo", "Abrir la herramienta relacionada", "Fuente (en inglés)"],
}
export const coreGuides: Record<Locale, Record<GuideSlug, Guide>> = {
  zh: {
    "deep-sleep": ["深度睡眠是什么？别只看手表分数", "深度睡眠通常指非快速眼动睡眠的第 3 阶段。与其追着某晚的分数，不如记录一周的作息和白天的精神。", "每天早上记下大概的上床、起床时间，以及白天是否犯困。睡眠计算器可以帮你安排在床时间，但不会估算深度睡眠。", "手表显示深睡偏少，但你白天很清醒：把两件事分别记下来，不用为了提高分数立即改变作息。", "手表的分期是估算，不能用来诊断。若持续困倦或睡眠影响日常生活，可以带着记录咨询医生。"],
    "sleep-anxiety": ["一躺下就担心睡不着？先把烦恼写下来", "如果睡前一直在想明天的事，试着把能安排的事和今晚无法解决的事分开。这不是保证入睡的方法。", "在上床前留一点时间，只选一件烦恼，写下事实、感受，以及明天能做的一小步。不用在床上逼自己想出答案。", "「怕忘记明早要带的资料」可以写成「出门前看门口的清单」，再把清单放到钥匙旁。", "如果写下来反而让你更紧张，可以停下来。若长期影响睡眠或日常生活，考虑向专业人员求助。"],
    "stress-relief": ["压力大时，怎么给自己一点喘息？", "先停下手上的事片刻，试试轻柔、舒服的呼吸。不必屏气、不必深吸，也不需要配合固定节拍。", "找个能坐稳的地方，双脚着地，照自己舒服的速度轻轻吸气、呼气。不适就停；不想专注呼吸，也可以只感受脚踩地面的触感。", "下一个电话快开始时，先把手机放在桌上，给自己片刻，再写下一句你要先说的话。", "这是短暂的放松练习，不是治疗。压力持续影响日常生活时，可以找专业人员谈谈。"],
  },
  en: {
    "deep-sleep": ["What is deep sleep? Look beyond the watch score", "Deep sleep usually means stage 3 of non-REM sleep. Rather than chasing one night's score, look at your schedule and daytime alertness over a week.", "Each morning, note roughly when you went to bed and got up, and whether you felt sleepy during the day. The calculator plans time in bed, not deep sleep.", "Your watch reports little deep sleep but you feel alert. Record both observations separately instead of changing your routine to raise the score.", "Wearable stages are estimates, not diagnoses. If sleepiness persists or sleep affects daily life, consider taking your notes to a healthcare professional."],
    "sleep-anxiety": ["Worried you won't sleep? Put one worry on paper", "If tomorrow's concerns keep coming up at bedtime, separate what you can plan from what you can't solve tonight. This does not guarantee sleep.", "Before getting into bed, choose one worry. Write down what happened, how you feel and one small action for tomorrow. You do not need to solve it in bed.", "If you're worried about forgetting papers tomorrow, write ‘check the list by the door before leaving’ and put the list next to your keys.", "If writing makes you more tense, stop. If worry keeps affecting your sleep or daily life, consider talking to a healthcare professional."],
    "stress-relief": ["Feeling stressed? Take a brief pause", "Put down what you're doing for a moment and try breathing gently. Don't hold your breath, force deeper breaths or aim for a fixed rhythm.", "Sit somewhere steady with your feet on the floor. Breathe in and out gently at a comfortable pace. Stop if it feels uncomfortable, or just notice your feet on the floor.", "Before the next call, set down your phone, take a moment and write the first thing you want to say.", "This is a brief relaxation exercise, not treatment. If stress keeps affecting daily life, consider talking to a healthcare professional."],
  },
  ms: {
    "deep-sleep": ["Apakah tidur nyenyak? Jangan hanya lihat skor jam", "Tidur nyenyak biasanya merujuk kepada tahap 3 tidur bukan REM. Lihat jadual tidur dan tahap kewaspadaan pada siang hari sepanjang seminggu.", "Setiap pagi, catat anggaran waktu tidur dan bangun, serta sama ada anda mengantuk pada siang hari. Kalkulator mengira masa di katil, bukan tidur nyenyak.", "Jika skor rendah tetapi anda berasa segar, catat kedua-duanya secara berasingan tanpa terus menukar rutin.", "Tahap tidur pada jam hanyalah anggaran. Jika kerap mengantuk atau tidur mengganggu kehidupan harian, bawa catatan kepada petugas kesihatan."],
    "sleep-anxiety": ["Risau tidak dapat tidur? Catat satu kebimbangan", "Asingkan perkara yang boleh dirancang daripada perkara yang tidak boleh diselesaikan malam ini. Ini bukan jaminan untuk tidur.", "Sebelum masuk tidur, pilih satu kebimbangan. Tulis perkara yang berlaku, perasaan anda dan satu langkah kecil untuk esok.", "Jika takut terlupa membawa dokumen, tulis “semak senarai di pintu sebelum keluar” dan letakkan senarai di sebelah kunci.", "Jika menulis menambah ketegangan, berhenti. Jika kebimbangan berlarutan dan mengganggu tidur atau kehidupan harian, pertimbangkan bantuan profesional."],
    "stress-relief": ["Tertekan? Berhenti seketika", "Letakkan dahulu apa yang sedang dibuat. Cuba bernafas perlahan dan selesa tanpa menahan atau memaksa nafas.", "Duduk dengan stabil, kedua-dua kaki di lantai. Tarik dan hembus nafas secara lembut mengikut rentak sendiri. Jika tidak selesa, berhenti atau rasakan kaki menyentuh lantai.", "Sebelum panggilan seterusnya, letakkan telefon seketika dan tulis perkara pertama yang hendak disebut.", "Ini latihan relaksasi ringkas, bukan rawatan. Jika tekanan terus mengganggu kehidupan harian, pertimbangkan bantuan profesional."],
  },
  ja: {
    "deep-sleep": ["深い睡眠とは？時計のスコアだけで判断しない", "深い睡眠は通常、ノンレム睡眠の第3段階を指します。一晩の点数より、一週間の就寝習慣と日中の眠気に目を向けましょう。", "毎朝、おおよその就床・起床時刻と日中に眠気があったかを記録します。計算機は寝床で過ごす時間の目安で、深い睡眠の長さは計れません。", "時計のスコアが低くても日中にすっきりしていたら、両方を別々に記録します。点数のためだけに習慣を変える必要はありません。", "時計の表示は推定で、診断には使えません。眠気が続く、または日常生活に影響する場合は、記録を持って医療機関に相談しましょう。"],
    "sleep-anxiety": ["眠れないかもと不安な夜に：心配事を一つ書く", "今夜は解決できないことと、明日できることを分けてみましょう。書けば眠れるという方法ではありません。", "寝る前に心配事を一つ選び、起きたこと、気持ち、明日できる小さな行動を書きます。布団の中で解決しなくても大丈夫です。", "書類を忘れそうなら「出発前に玄関のリストを見る」と書き、鍵のそばにリストを置きます。", "書いてつらくなるなら中断してください。心配が続いて睡眠や生活に影響するときは、専門家に相談することもできます。"],
    "stress-relief": ["ストレスを感じたら、ひと息つく", "手を止めて、自分にとって楽な呼吸を試します。息を止めたり、深く吸うことや一定のリズムにこだわったりする必要はありません。", "両足を床につけて安定して座り、楽な速さでやさしく吸って吐きます。気分が悪ければ中止するか、足と床の感覚だけに目を向けます。", "次の電話の前にスマートフォンを置き、少し休んでから最初に話すことを一行書きます。", "短いリラックスの練習で、治療ではありません。ストレスが生活に影響し続ける場合は、専門家への相談を検討してください。"],
  },
  ko: {
    "deep-sleep": ["깊은 잠이란? 시계 점수만 보지 마세요", "깊은 잠은 보통 비렘수면의 3단계를 말합니다. 하룻밤의 점수보다 일주일 동안의 수면 일정과 낮 동안의 졸림을 살펴보세요.", "매일 아침 대략적인 취침·기상 시간과 낮에 졸렸는지를 적으세요. 계산기는 침대에 있을 시간을 계획하는 도구이지 깊은 잠을 측정하지 않습니다.", "시계 점수는 낮지만 낮에 또렷하다면 두 사실을 따로 적으세요. 점수를 높이려고 바로 습관을 바꿀 필요는 없습니다.", "웨어러블의 수면 단계는 추정치입니다. 졸림이 계속되거나 생활에 지장이 있다면 기록을 가지고 의료진과 상담해 보세요."],
    "sleep-anxiety": ["잠이 안 올까 걱정된다면 한 가지를 적어 보세요", "지금 계획할 수 있는 일과 오늘 밤 해결할 수 없는 일을 나눠 보세요. 잠을 보장하는 방법은 아닙니다.", "침대에 들기 전에 걱정 하나를 골라 사실, 감정, 내일 할 작은 행동을 적으세요. 누운 채로 해답을 찾을 필요는 없습니다.", "내일 서류를 잊을까 걱정된다면 ‘나가기 전에 현관의 목록 확인’이라고 쓰고 열쇠 옆에 목록을 두세요.", "기록이 긴장을 더 키운다면 멈추세요. 걱정이 지속되어 수면이나 일상에 지장이 있다면 전문가와 상담을 고려하세요."],
    "stress-relief": ["스트레스가 느껴질 때 잠깐 쉬어 가세요", "하던 일을 잠시 놓고 편안한 호흡을 해 보세요. 숨을 참거나 깊게 들이쉬려고 애쓰거나 일정한 박자를 맞출 필요는 없습니다.", "두 발을 바닥에 두고 편하게 앉아 천천히 들이쉬고 내쉬세요. 불편하면 멈추거나 발바닥이 바닥에 닿는 감각을 느껴 보세요.", "다음 통화 전에 휴대전화를 내려놓고 잠깐 쉰 뒤, 가장 먼저 할 말을 한 줄 적어 보세요.", "짧은 이완 연습이지 치료가 아닙니다. 스트레스가 일상에 계속 영향을 준다면 전문가와의 상담을 고려하세요."],
  },
  th: {
    "deep-sleep": ["หลับลึกคืออะไร? อย่าดูแค่คะแนนจากนาฬิกา", "การหลับลึกมักหมายถึงระยะที่ 3 ของการนอนแบบไม่ใช่ REM ลองดูเวลานอนและความง่วงกลางวันตลอดหนึ่งสัปดาห์ แทนการตัดสินจากคืนเดียว", "ทุกเช้าให้จดเวลาขึ้นเตียงและเวลาตื่นโดยประมาณ รวมถึงความง่วงระหว่างวัน เครื่องคำนวณช่วยวางแผนเวลาอยู่บนเตียง ไม่ได้วัดการหลับลึก", "ถ้านาฬิกาให้คะแนนต่ำแต่กลางวันคุณรู้สึกตื่นตัว ให้จดสองเรื่องแยกกัน ไม่ต้องรีบเปลี่ยนกิจวัตรเพราะคะแนน", "ระยะการนอนจากนาฬิกาเป็นเพียงค่าประมาณ ไม่ใช่การวินิจฉัย หากยังง่วงบ่อยหรือมีผลต่อชีวิตประจำวัน ลองนำบันทึกไปคุยกับบุคลากรสุขภาพ"],
    "sleep-anxiety": ["กลัวว่านอนไม่หลับ? ลองจดเรื่องที่กังวลหนึ่งเรื่อง", "ลองแยกเรื่องที่วางแผนได้ออกจากเรื่องที่ยังแก้ไม่ได้คืนนี้ วิธีนี้ไม่ได้รับประกันว่าจะหลับ", "ก่อนขึ้นเตียง เลือกเรื่องกังวลหนึ่งเรื่อง จดสิ่งที่เกิดขึ้น ความรู้สึก และสิ่งเล็ก ๆ ที่ทำได้พรุ่งนี้ ไม่ต้องพยายามแก้ปัญหาบนเตียง", "ถ้ากลัวลืมเอกสาร ให้จดว่า “ดูลิสต์หน้าประตูก่อนออกจากบ้าน” แล้ววางลิสต์ไว้ข้างกุญแจ", "ถ้าจดแล้วเครียดกว่าเดิม ให้หยุดพัก หากความกังวลรบกวนการนอนหรือชีวิตประจำวันต่อเนื่อง ลองปรึกษาผู้เชี่ยวชาญ"],
    "stress-relief": ["รู้สึกเครียด? ลองพักสักครู่", "วางสิ่งที่ทำอยู่สักพัก แล้วลองหายใจเบา ๆ อย่างสบาย ไม่ต้องกลั้นหายใจ ฝืนสูดลึก หรือจับจังหวะตายตัว", "นั่งให้มั่นคง วางเท้าทั้งสองบนพื้น หายใจเข้าออกตามจังหวะที่สบาย หากไม่สบายให้หยุด หรือแค่สังเกตสัมผัสของเท้ากับพื้น", "ก่อนโทรครั้งต่อไป วางโทรศัพท์สักครู่ แล้วจดว่าคุณอยากเริ่มพูดเรื่องอะไร", "นี่เป็นการผ่อนคลายสั้น ๆ ไม่ใช่การรักษา หากความเครียดกระทบชีวิตประจำวันต่อเนื่อง ลองปรึกษาผู้เชี่ยวชาญ"],
  },
  es: {
    "deep-sleep": ["¿Qué es el sueño profundo? No te guíes solo por el reloj", "El sueño profundo suele referirse a la fase 3 del sueño no REM. En vez de perseguir la puntuación de una noche, observa tus horarios y la somnolencia diurna durante una semana.", "Cada mañana apunta aproximadamente cuándo te acostaste y levantaste, y si tuviste sueño durante el día. La calculadora organiza el tiempo en cama, no mide el sueño profundo.", "Si el reloj da una puntuación baja pero te sientes alerta, anota ambas cosas por separado en vez de cambiar tu rutina por la puntuación.", "Las fases del reloj son estimaciones, no diagnósticos. Si la somnolencia persiste o afecta tu vida diaria, considera llevar el registro a un profesional de salud."],
    "sleep-anxiety": ["¿Te preocupa no dormir? Anota una preocupación", "Separa lo que puedes planear de lo que no puedes resolver esta noche. Es un ejercicio, no una garantía de que te dormirás.", "Antes de acostarte, elige una preocupación. Anota qué pasó, cómo te sientes y un paso pequeño para mañana. No hace falta resolverlo en la cama.", "Si temes olvidar unos documentos, escribe «mirar la lista de la puerta antes de salir» y deja la lista junto a las llaves.", "Si escribir aumenta la tensión, para. Si la preocupación sigue afectando al sueño o al día a día, considera consultar a un profesional."],
    "stress-relief": ["¿Sientes estrés? Haz una pausa breve", "Deja lo que estás haciendo y prueba a respirar con suavidad. No hace falta contener el aire, forzar una respiración profunda ni seguir un ritmo fijo.", "Siéntate con los pies apoyados. Inspira y espira suavemente a un ritmo cómodo. Si te incomoda, para o nota solo el contacto de los pies con el suelo.", "Antes de la próxima llamada, deja el teléfono un momento y apunta lo primero que quieres decir.", "Es un ejercicio breve de relajación, no un tratamiento. Si el estrés sigue afectando tu vida diaria, considera consultar a un profesional."],
  },
}
