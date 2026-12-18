export interface GuideSection { heading: string; content: string }
export interface Guide {
  slug: string
  title: string
  description: string
  keywords: string
  publishedAt: string
  readingTime: string
  category: string
  sections: GuideSection[]
  references: { label: string; url: string }[]
  relatedPath: string
}
export const guideLocales = ["zh", "en", "ms"] as const
export type GuideLocale = typeof guideLocales[number]
type Entry = [title: string, description: string, sections: [string, string][]]
type Topic = {
  slug: string
  category: string
  relatedPath: string
  references: Guide["references"]
  copy: Record<GuideLocale, Entry>
}
const nhsSleep = { label: "NHS · Insomnia", url: "https://www.nhs.uk/conditions/insomnia/" }
const sleepDiary = { label: "NIH/NHLBI · Sleep diary and assessment", url: "https://www.nhlbi.nih.gov/health/sleep-deprivation/diagnosis-treatment" }
const nhsBreathing = { label: "NHS · Breathing exercises for stress", url: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/" }
const nhsAnxiety = { label: "NHS · Anxiety, fear and panic", url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/" }
const mindfulness = { label: "NIH/NCCIH · Meditation and mindfulness: effectiveness and safety", url: "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety" }
const topics: Topic[] = [
  {
    slug: "ai-sleep-science-guide", category: "sleep", relatedPath: "library/insomnia", references: [nhsSleep, sleepDiary],
    copy: {
      zh: ["用 AI 和睡眠日记了解自己的作息", "记录晚间习惯、夜醒和白天的状态，了解数字工具能做什么、不能做什么。", [
        ["先决定要了解什么", "如果你想知道为什么某些晚上特别难入睡，不妨把问题缩小为一个可以观察的变化，例如下班时间、晚间屏幕使用或周末起床时间。AI 可以帮你整理自己的观察，而不是从几条数据判断你患有什么疾病。"],
        ["建立自己的睡眠记录", "每天早晨记下昨晚大约何时上床、何时起床、是否记得夜间醒来，以及白天精神如何。不要为了得到精确数字半夜看手机。把不确定的时刻标为估计值。先记录几个普通日子，再选择一个容易维持的习惯进行观察。"],
        ["填写示例：虚构的工作日", "周二 23:40 上床，约 00:10 睡着，07:00 起床；夜里记得醒过一次；下午开会时有点困。旁注：昨晚工作结束晚。第二天增加一行当天的记录，不必急着认定工作导致失眠。"],
        ["工具的边界", "睡眠计算器适合规划时间，不知道你真正进入哪一个睡眠阶段。手环和手机的估计值也不能代替专业检测。若持续睡不好或白天难以正常工作，请把记录带给合格的医疗人员，而不是让聊天工具诊断或建议治疗。"]
      ]],
      en: ["Use AI and a sleep diary to understand your routine", "Record evening habits, waking times and daytime alertness, while understanding the limits of digital sleep tools.", [
        ["Choose one question", "If certain nights feel harder than others, begin with one observable difference: a late work shift, phone use, or a different weekend schedule. AI can help organise your observations, but a few notes cannot establish a medical diagnosis."],
        ["Make a personal log", "Each morning, note approximate bedtime, wake time, remembered awakenings and daytime alertness. Mark estimates honestly rather than checking the clock during the night. Record a few ordinary days before trying one manageable change."],
        ["Worked example (fictional)", "Tuesday: bed 11:40 pm, estimated sleep 12:10 am, up at 7 am; remembered one awakening; felt sleepy in an afternoon meeting. Note: finished work late. Record the next day too; one observation is not proof that work caused insomnia."],
        ["Know the limits", "A schedule calculator helps you plan, not measure your sleep stages. Consumer devices offer estimates, not medical tests. If difficulties persist or interfere with daily activities, take your notes to a qualified healthcare professional rather than relying on chat for diagnosis or treatment."]
      ]],
      ms: ["Gunakan AI dan diari tidur untuk memahami rutin", "Catat tabiat malam, waktu bangun dan rasa mengantuk pada siang hari serta fahami had alat digital.", [
        ["Pilih satu soalan", "Jika sesetengah malam terasa lebih sukar, mula dengan satu perbezaan yang boleh diperhatikan: kerja hingga lewat, penggunaan telefon atau waktu bangun hujung minggu. AI boleh menyusun catatan anda, tetapi beberapa catatan bukan diagnosis perubatan."],
        ["Bina diari sendiri", "Setiap pagi catat anggaran waktu masuk tidur, waktu bangun, terjaga pada malam hari dan tahap kewaspadaan siang. Nyatakan jika masa itu anggaran; tidak perlu memeriksa jam pada waktu malam. Catat beberapa hari biasa dahulu."],
        ["Contoh rekaan", "Selasa: ke katil 11:40 malam, anggaran lena 12:10 pagi, bangun 7 pagi; terjaga sekali; mengantuk ketika mesyuarat petang. Nota: kerja berakhir lewat. Tambah catatan esok; satu pemerhatian tidak membuktikan kerja menyebabkan insomnia."],
        ["Had alat", "Kalkulator jadual membantu merancang waktu, bukan mengukur peringkat tidur. Peranti pengguna memberi anggaran, bukan ujian klinikal. Jika masalah berlarutan atau menjejaskan kehidupan, bawa catatan kepada profesional kesihatan yang berkelayakan."]
      ]]
    }
  },
  {
    slug: "deep-meditation-beginners-guide", category: "meditation", relatedPath: "library/meditation", references: [mindfulness],
    copy: {
      zh: ["第一次尝试正念：从一个可停止的练习开始", "用一个简短、没有成绩要求的觉察练习，观察坐姿、声音和注意力。", [
        ["准备", "选择一个安全、安静的位置坐着，双脚有支撑，可以保持睁眼。把手机计时器设成自己愿意尝试的短时间。目标不是消除念头或达到某种等级。"],
        ["练习", "留意脚底与地面的接触，或者附近一个稳定的声音。注意力飘走时，轻轻回到这个感觉。你也可以把注意力放在自然呼吸上，不强迫自己改变呼吸节奏。"],
        ["真实可用的记录方法", "在练习后写一句：我在哪里练习、注意到了什么、下一次是否想调整。示例：午饭后坐在椅子上，听见风扇声，期间想到待办事项，下次想继续睁眼。"],
        ["什么时候停止", "有些人练习时会感到不舒服、焦虑或被回忆打扰。可以马上停止、环顾周围、做平常的事；不必坚持到计时结束。冥想不是治疗的替代品，持续不适请寻求专业帮助。"]
      ]],
      en: ["A first mindfulness practice you can pause at any time", "Try short, non-competitive awareness using posture, sound and attention.", [
        ["Set up", "Sit somewhere safe with your feet supported. Keep your eyes open if you prefer, and set a short timer you can stop. The aim is not to eliminate thoughts or reach a special state."],
        ["Try it", "Notice the contact of your feet with the floor, or choose a steady nearby sound. When attention wanders, return to that sensation without judging yourself. Natural breathing is another option; there is no need to change its rhythm."],
        ["Make a useful note", "Afterward, write one sentence about where you practised, what you noticed and whether you would change anything next time. Example: sat after lunch, heard the fan, thought about a task, would keep eyes open next time."],
        ["Permission to stop", "Some people experience unease, anxiety or disturbing memories during meditation. Stop if it is uncomfortable, look around and return to an ordinary activity. Meditation is not a replacement for care; seek professional support for persistent distress."]
      ]],
      ms: ["Percubaan kesedaran kendiri yang boleh dihentikan bila-bila masa", "Cuba latihan ringkas tanpa sasaran prestasi menggunakan posisi duduk, bunyi dan perhatian.", [
        ["Persediaan", "Duduk di tempat selamat dengan kaki disokong. Buka mata jika lebih selesa dan gunakan pemasa ringkas yang boleh dihentikan. Matlamatnya bukan menghapuskan fikiran."],
        ["Cuba", "Perhatikan sentuhan kaki dengan lantai atau bunyi yang stabil berhampiran. Apabila fikiran melayang, kembali kepada sensasi itu tanpa menghakimi diri. Anda juga boleh memerhatikan pernafasan biasa tanpa mengubah rentaknya."],
        ["Catatan berguna", "Selepas latihan, tulis satu ayat: tempat latihan, apa yang diperhatikan, dan perubahan untuk kali seterusnya. Contoh: duduk selepas makan tengah hari, dengar kipas, teringat kerja; lain kali mahu terus membuka mata."],
        ["Boleh berhenti", "Sesetengah orang berasa kurang selesa, cemas atau terganggu oleh ingatan ketika meditasi. Berhenti jika tidak selesa dan kembali kepada aktiviti biasa. Meditasi bukan pengganti rawatan; dapatkan bantuan profesional jika kesusahan berterusan."]
      ]]
    }
  },
  {
    slug: "anxiety-relief-science-methods", category: "anxiety", relatedPath: "library/stress-relief", references: [nhsAnxiety, nhsBreathing],
    copy: {
      zh: ["压力来临时：把担忧拆成一个可处理的下一步", "用情绪记录、短暂休息和小行动整理日常担忧，区分自助与专业支持。", [
        ["先写事实", "把你正在担心的事写成一句具体描述，例如明天必须提交报价。再写下自己的感受，不必给自己贴疾病标签。分开写事实和猜测，有助于看清哪些信息暂时不知道。"],
        ["找一个能够控制的小步骤", "为下一步留出十分钟，而不是试图马上解决整个问题。示例：今晚只准备报价所需的三项材料；把还没有答案的价格问题列成待询问清单。完成后重新感受自己的状态。"],
        ["选择适合自己的停顿", "可暂时离开桌面、看看窗外、和可信赖的人交谈，或试试轻柔的自然呼吸。若关注呼吸让你更加不舒服，换成留意周围声音等普通活动。不要追求某个情绪评分。"],
        ["什么时候寻求帮助", "一份情绪记录不能判断焦虑障碍。若担忧反复影响睡眠、工作或日常生活，可向合格的心理或医疗专业人员求助。如果你无法保证自己安全，请联系当地紧急或危机支持服务。"]
      ]],
      en: ["When worry feels overwhelming: identify one next step", "Separate facts from worries, try a short pause and choose a small practical action.", [
        ["Write the facts", "Describe what is worrying you in one concrete sentence, such as a quote that must be sent tomorrow. Record how you feel without labelling it as a disorder. Distinguish known facts from predictions or unanswered questions."],
        ["Choose a controllable step", "Set aside a short period for the next action instead of solving the entire problem at once. Example: gather three items needed for the quote; create a list of prices still to confirm. Notice how you feel after that step."],
        ["Arrange a pause", "You could move away from the desk, look outside, speak to someone you trust, or try gentle natural breathing. If attention to breathing makes you uncomfortable, choose an ordinary activity or a nearby sound instead. There is no emotional score to achieve."],
        ["Get support when needed", "A journal cannot establish an anxiety disorder. If worries repeatedly disrupt sleep, work or daily life, contact a qualified mental health or healthcare professional. If you cannot stay safe, contact local emergency or crisis support."]
      ]],
      ms: ["Apabila kebimbangan terasa berat: pilih satu langkah kecil", "Bezakan fakta daripada andaian, berehat sebentar dan pilih tindakan praktikal.", [
        ["Catat fakta", "Tulis satu ayat konkrit tentang perkara yang dirisaukan, misalnya sebut harga perlu dihantar esok. Nyatakan perasaan tanpa melabel diri dengan penyakit. Asingkan fakta yang diketahui daripada andaian atau soalan yang belum dijawab."],
        ["Pilih tindakan yang boleh dikawal", "Luangkan masa singkat untuk langkah seterusnya, bukan menyelesaikan seluruh masalah sekaligus. Contoh: kumpul tiga bahan bagi sebut harga dan senaraikan harga yang perlu disemak. Perhatikan perasaan selepas itu."],
        ["Ambil jeda yang selesa", "Anda boleh beredar seketika dari meja, melihat ke luar, bercakap dengan orang dipercayai atau bernafas secara lembut dan biasa. Jika fokus pada pernafasan membuat anda tidak selesa, pilih aktiviti harian lain."],
        ["Dapatkan bantuan jika perlu", "Diari tidak boleh mendiagnosis gangguan kebimbangan. Jika kebimbangan berulang mengganggu tidur, kerja atau kehidupan harian, hubungi profesional kesihatan yang berkelayakan. Jika anda tidak dapat menjaga keselamatan diri, hubungi bantuan kecemasan atau krisis setempat."]
      ]]
    }
  },
  {
    slug: "mindfulness-breathing-complete-guide", category: "meditation", relatedPath: "wind-down", references: [nhsBreathing, mindfulness],
    copy: {
      zh: ["轻柔呼吸练习：准备、暂停和观察", "了解如何把短暂的自然呼吸练习加入日常休息，不以屏息、计数或疗效为目标。", [
        ["准备一个舒适的位置", "坐在有支撑的椅子上，放松紧绷的衣物。如果你正在驾车或操作设备，等到安全停下再开始。可以睁眼。"],
        ["试试轻柔的节奏", "让呼吸自然、舒适地进出，不用尽力吸得更深，也不必屏息。如果觉得数数方便，可以用自己舒服的节奏；如果数数增加压力，就不数。先尝试很短的一段，然后回到平常活动。"],
        ["填写一个观察示例", "例如：在下班后坐了一会儿，呼吸自然，开始时肩膀紧，后来发现外面的雨声。我选择结束练习去喝水。这种记录比追求完美节奏更容易重复。"],
        ["注意不适", "如果头晕、气短、胸部不适或焦虑增加，应停止练习。突然或严重的身体症状需要及时求医，不能因为网站介绍呼吸练习就归因于紧张。"]
      ]],
      en: ["Gentle breathing: prepare, pause and observe", "Explore a brief natural breathing pause without chasing breath holds, counts or treatment results.", [
        ["Choose a comfortable place", "Sit with support and loosen restrictive clothing. If driving or operating equipment, wait until you are safely stopped. Keeping your eyes open is fine."],
        ["Use an easy rhythm", "Let each breath flow in and out without forcing depth or holding it. Count only if it feels helpful; skip counting if it adds pressure. Try a brief pause, then return to ordinary activity."],
        ["Example observation", "After work I sat for a moment, noticed my shoulders felt tight, then heard rain outside. I chose to stop and get water. A short observation like this can be more useful than aiming for a perfect breathing pattern."],
        ["Notice discomfort", "Stop if you become dizzy, short of breath, have chest discomfort or feel more anxious. New or severe physical symptoms warrant prompt medical help rather than assuming they are caused by stress."]
      ]],
      ms: ["Pernafasan lembut: persediaan, jeda dan pemerhatian", "Cuba jeda dengan pernafasan biasa tanpa memaksa tahan nafas atau mengejar keputusan rawatan.", [
        ["Cari tempat selesa", "Duduk dengan sokongan dan longgarkan pakaian yang ketat. Jika memandu atau mengendalikan peralatan, tunggu sehingga berhenti dengan selamat. Mata boleh dibuka."],
        ["Gunakan rentak selesa", "Biarkan nafas masuk dan keluar secara biasa tanpa memaksa nafas dalam atau menahannya. Kira hanya jika membantu. Cuba sekejap, kemudian kembali kepada aktiviti biasa."],
        ["Contoh pemerhatian", "Selepas kerja saya duduk seketika, sedar bahu tegang dan terdengar hujan di luar. Saya berhenti untuk minum air. Catatan ringkas lebih berguna daripada mengejar rentak sempurna."],
        ["Perhatikan ketidakselesaan", "Berhenti jika pening, sesak nafas, tidak selesa di dada atau semakin cemas. Gejala fizikal baharu atau teruk perlu dinilai segera, bukan dianggap akibat tekanan semata-mata."]
      ]]
    }
  },
  {
    slug: "tech-improve-sleep-quality", category: "sleep", relatedPath: "tools#healing-toolbox", references: [nhsSleep, sleepDiary],
    copy: {
      zh: ["不用购买新设备：建立自己的数字睡前清单", "从提醒、作息记录和简单的环境调整开始，避免盲目追求智能设备的睡眠评分。", [
        ["先用已有设备", "试试手机内置的免打扰、闹钟和定时关闭屏幕功能。选择一个自己能坚持的起床时间，安排睡前的安静时段。把手机放在容易充电但不必反复查看的位置。"],
        ["每周只测试一个变化", "用简单表格记录当天的晚间安排和次日的精神。如果同时买新手环、换灯泡又改变作息，就很难判断哪个变化值得保留。可以先从免费的设置开始。"],
        ["虚构场景：夜班工作者", "下班时间不固定：在日历写下第二天的实际起床需求，为睡前留出安静时间；记下晚班结束时刻和次日精神。比较几个相似班次，而不是直接把周末与长工作日相比。"],
        ["如何解释设备数据", "检查设备是否清楚说明它测量或估计的数据，并注意隐私设置。趋势可用于安排自己的习惯，但睡眠阶段、呼吸暂停等不能仅凭消费设备的评分确定。若担心健康问题，请咨询医疗专业人员。"]
      ]],
      en: ["A digital wind-down checklist without buying new equipment", "Start with reminders, a simple log and your environment rather than chasing a sleep score.", [
        ["Start with what you own", "Try your phone's do-not-disturb settings, alarm and screen scheduling. Plan a wake time you can realistically maintain and a quiet evening period. Charge the phone somewhere you will not repeatedly check it."],
        ["Test one change at a time", "Use a simple table to record your evening routine and next-day alertness. If you buy a tracker, change lighting and shift your schedule at once, it is harder to tell which change is worth keeping. Start with free settings."],
        ["Fictional example: a late shift", "When work ends at varying times, note the next day's actual wake requirement, allow a quiet period before bed and record when the shift ended and how alert you felt afterward. Compare a few similar shifts rather than an ordinary workday with a weekend."],
        ["Interpret the data carefully", "Review what the product measures versus estimates, and check its privacy settings. Trends may help with planning, but consumer scores alone cannot establish sleep stages or diagnose sleep conditions. If you have a health concern, speak to a healthcare professional."]
      ]],
      ms: ["Senarai semak digital sebelum tidur tanpa membeli peranti baharu", "Mulakan dengan peringatan, diari ringkas dan persekitaran tanpa mengejar skor tidur.", [
        ["Gunakan apa yang ada", "Cuba tetapan jangan ganggu, penggera dan jadual skrin telefon. Pilih waktu bangun yang mampu dikekalkan dan tempoh tenang sebelum tidur. Cas telefon di tempat yang tidak mendorong anda menyemaknya berulang kali."],
        ["Uji satu perubahan", "Gunakan jadual mudah untuk mencatat rutin malam dan kewaspadaan hari berikutnya. Jika membeli penjejak, menukar cahaya dan mengubah jadual sekaligus, sukar menentukan perubahan yang bermanfaat. Mulakan dengan tetapan percuma."],
        ["Contoh rekaan: syif lewat", "Apabila waktu tamat kerja berubah, catat waktu bangun yang diperlukan esok, sediakan tempoh tenang dan rekod waktu tamat syif serta tahap kewaspadaan berikutnya. Bandingkan beberapa syif yang serupa."],
        ["Tafsir data dengan berhati-hati", "Semak perkara yang diukur atau dianggarkan oleh peranti serta tetapan privasi. Trend membantu perancangan tetapi skor peranti pengguna tidak boleh menentukan peringkat tidur atau mendiagnosis masalah tidur. Rujuk profesional kesihatan jika bimbang."]
      ]]
    }
  }
]
export const guideLabels: Record<GuideLocale, { references: string; related: string; updated: string; publisher: string; languageNote: string }> = {
  zh: { references: "参考资料", related: "继续使用相关工具或指南", updated: "修订日期", publisher: "发布者", languageNote: "英文版指南" },
  en: { references: "References", related: "Explore the related tool or guide", updated: "Revised", publisher: "Publisher", languageNote: "English-language guide" },
  ms: { references: "Rujukan", related: "Terokai alat atau panduan berkaitan", updated: "Disemak", publisher: "Penerbit", languageNote: "Panduan bahasa Inggeris" }
}
export function getGuideLocale(locale: string): GuideLocale {
  return (guideLocales as readonly string[]).includes(locale) ? locale as GuideLocale : "en"
}
export function getGuides(locale: string = "en"): Guide[] {
  const language = getGuideLocale(locale)
  return topics.map(t => {
    const [title, description, sections] = t.copy[language]
    return { slug: t.slug, title, description, sections: sections.map(([heading, content]) => ({ heading, content })),
      keywords: title, publishedAt: "2026-05-08", readingTime: "", category: t.category,
      references: t.references, relatedPath: t.relatedPath }
  })
}
export function getGuideBySlug(slug: string, locale = "en"): Guide | undefined {
  return getGuides(locale).find(g => g.slug === slug)
}
