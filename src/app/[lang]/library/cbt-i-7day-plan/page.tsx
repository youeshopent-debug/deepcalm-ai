import type { Locale } from "@/types"
import Link from "next/link"
import { notFound } from "next/navigation"
import { libraryLocales } from "@/content/core-guides"

const plans: Record<Locale,string[]> = {
  "zh": [
    "七天睡眠观察计划",
    "用七天记录作息、夜间感受与白天状态，帮助你理解自己的习惯并准备就医沟通。这不是完整的认知行为治疗（CBT-I），不要刻意减少睡眠时间。",
    "连续七天可以这样做",
    "记录昨晚大约几点上床、何时醒来；不确定就写估计时间。",
    "记下白天的困倦、午睡，以及是否影响工作或驾驶。困倦时不要驾驶。",
    "留意晚间喝咖啡、饮茶、屏幕使用与工作结束时间；不急着判断因果。",
    "选择一个容易维持的睡前安静活动，给自己留足睡眠机会，不需要限制卧床时间。",
    "记下一个晚上反复想到的问题，把可以处理的一步留给明天。",
    "观察周末或休息日的作息和光照活动，考虑什么改变符合实际生活。",
    "回看七天记录，圈出反复出现的情况，并写下想问医生的三个问题。",
    "参考填写：周三约 23:20 上床，07:00 起床，记得醒过一次；下午开会时困。晚间喝茶。写记录，不做诊断。",
    "持续睡眠困难或日间功能受影响时，不必等七天完成才寻求医疗建议。",
    "下载睡眠日志",
    "了解睡前习惯",
    "参考：美国 NIH / NHLBI 睡眠日记与评估"
  ],
  "en": [
    "Seven-day sleep observation plan",
    "Record your routines, nights and daytime alertness for seven days so you can understand patterns and discuss concerns with a clinician. This is not a course of CBT-I. Do not deliberately cut your sleep time.",
    "Seven small steps",
    "Record your approximate bedtime and wake time. An estimate is fine.",
    "Note daytime sleepiness, naps and effects on work or driving. Do not drive when drowsy.",
    "Observe evening caffeine, screens and the time work ends without assuming they caused a difficult night.",
    "Choose one quiet activity before bed that fits your routine. Allow enough time for sleep; do not restrict time in bed.",
    "Write down a recurring worry and one manageable step to revisit tomorrow.",
    "Notice your routine and daylight activity on days off and what changes are realistic.",
    "Review the week, highlight recurring patterns and write three questions for your clinician.",
    "Example: Wednesday, bed about 11:20 pm, up at 7 am, remember one waking; sleepy during an afternoon meeting. Tea in the evening. Record observations, not diagnoses.",
    "Seek medical advice if sleep problems persist or disrupt daily functioning; you do not have to wait seven days.",
    "Download a sleep diary",
    "Explore bedtime habits",
    "Reference: NIH / NHLBI sleep diary and assessment"
  ],
  "ms": [
    "Pelan pemerhatian tidur tujuh hari",
    "Catat rutin, pengalaman malam dan keadaan pada waktu siang selama tujuh hari untuk memahami corak serta berbincang dengan doktor. Ini bukan kursus CBT-I. Jangan sengaja mengurangkan masa tidur.",
    "Tujuh langkah kecil",
    "Catat anggaran waktu masuk tidur dan bangun. Anggaran memadai.",
    "Catat rasa mengantuk, tidur siang dan kesan kepada kerja atau pemanduan. Jangan memandu jika mengantuk.",
    "Perhatikan kafein, skrin dan masa tamat kerja pada waktu malam tanpa terus menganggapnya sebagai punca.",
    "Pilih satu aktiviti tenang sebelum tidur. Beri masa tidur yang mencukupi, tanpa mengehadkan masa di katil.",
    "Tulis satu kebimbangan berulang dan satu langkah yang boleh dibuat esok.",
    "Perhatikan rutin cuti dan aktiviti siang serta perubahan yang realistik.",
    "Semak catatan, tandakan corak berulang dan tulis tiga soalan untuk doktor.",
    "Contoh: Rabu, masuk tidur sekitar 11:20 malam, bangun 7 pagi, ingat terjaga sekali; mengantuk semasa mesyuarat petang. Minum teh malam. Catat pemerhatian, bukan diagnosis.",
    "Jika masalah tidur berterusan atau menjejaskan kegiatan harian, dapatkan nasihat perubatan tanpa perlu menunggu tujuh hari.",
    "Muat turun diari tidur",
    "Lihat tabiat sebelum tidur",
    "Rujukan: NIH / NHLBI diari dan penilaian tidur"
  ],
  "ja": [
    "7日間の睡眠観察プラン",
    "睡眠習慣や日中の眠気を7日間記録し、生活の傾向や医療者に相談する内容を整理します。CBT-Iの治療プログラムではありません。意図的に睡眠時間を短くしないでください。",
    "7つの小さなステップ",
    "おおよその就寝時刻と起床時刻を記録します。",
    "日中の眠気、昼寝、仕事や運転への影響を記録します。眠い時は運転しないでください。",
    "夜のカフェイン、画面を見る時間、仕事の終了時刻を観察し、原因を決めつけないようにします。",
    "就寝前に無理なく続けられる静かな活動を選び、十分な睡眠時間を確保します。",
    "繰り返し心配していることと、明日できる一歩を書きます。",
    "休日の生活リズムと日光を浴びる活動を観察します。",
    "7日分を見直し、繰り返す傾向と医療者に質問したいことを3つ書きます。",
    "例：水曜23時20分ごろ就寝、7時起床、夜中に1回起きた記憶。午後の会議中に眠気。夜にお茶。観察を記録し、診断はしません。",
    "睡眠の問題が続く場合や日常生活に影響している場合は、7日を待たず医療者に相談してください。",
    "睡眠日誌をダウンロード",
    "就寝前の習慣を見る",
    "参考：NIH / NHLBI 睡眠日誌と評価"
  ],
  "ko": [
    "7일 수면 관찰 계획",
    "일주일 동안 수면 습관과 밤의 경험, 낮의 졸림을 기록하여 패턴을 살피고 의료진과 상담할 내용을 준비합니다. CBT-I 치료 과정이 아니며 의도적으로 수면 시간을 줄이지 마세요.",
    "일곱 가지 작은 단계",
    "대략적인 취침 및 기상 시간을 기록합니다.",
    "낮잠, 졸림, 일이나 운전에 미치는 영향을 기록합니다. 졸리면 운전하지 마세요.",
    "저녁 카페인, 화면 사용, 업무 종료 시간을 관찰하고 원인을 단정하지 않습니다.",
    "잠들기 전 편안한 활동 하나를 고르고 충분히 잘 시간을 확보합니다.",
    "반복되는 걱정과 내일 할 수 있는 작은 행동을 적습니다.",
    "쉬는 날 생활 리듬과 야외 활동을 살펴보고 가능한 변화를 생각합니다.",
    "기록을 돌아보고 반복되는 상황과 의료진에게 물어볼 질문 세 가지를 적습니다.",
    "예: 수요일 밤 11시 20분쯤 취침, 오전 7시 기상, 한 번 깬 기억, 오후 회의에서 졸림, 저녁에 차를 마심. 진단이 아니라 관찰을 기록합니다.",
    "수면 문제가 지속되거나 일상 기능에 영향을 주면 7일을 기다리지 말고 의료진과 상담하세요.",
    "수면 일지 내려받기",
    "취침 전 습관 보기",
    "참고: NIH / NHLBI 수면 일지 및 평가"
  ],
  "th": [
    "แผนสังเกตการนอน 7 วัน",
    "จดเรื่องกิจวัตร การนอนกลางคืนและความง่วงกลางวันเพื่อสังเกตรูปแบบและเตรียมข้อมูลคุยกับแพทย์ ไม่ใช่การรักษา CBT-I และไม่ควรจงใจลดเวลานอน",
    "เจ็ดขั้นตอนเล็ก ๆ",
    "จดเวลาเข้านอนและตื่นโดยประมาณ",
    "จดความง่วง งีบกลางวัน และผลต่อการทำงานหรือการขับรถ อย่าขับรถเมื่อรู้สึกง่วง",
    "สังเกตคาเฟอีน หน้าจอ และเวลาเลิกงานช่วงเย็น โดยไม่ด่วนสรุปสาเหตุ",
    "เลือกกิจกรรมเงียบ ๆ ก่อนนอนหนึ่งอย่าง และเผื่อเวลานอนให้เพียงพอ ไม่จำกัดเวลาบนเตียง",
    "จดความกังวลหนึ่งเรื่องและขั้นตอนเล็ก ๆ ที่ทำได้พรุ่งนี้",
    "สังเกตกิจวัตรวันหยุดและการออกไปข้างนอกในช่วงกลางวัน แล้วคิดว่าปรับอะไรได้จริง",
    "ทบทวนบันทึก หารูปแบบซ้ำ ๆ และเขียนคำถามสามข้อสำหรับบุคลากรทางการแพทย์",
    "ตัวอย่าง: วันพุธเข้านอนราว 23:20 น. ตื่น 07:00 น. จำได้ว่าตื่นกลางคืนหนึ่งครั้ง ง่วงตอนประชุมบ่าย ดื่มชาตอนเย็น จดสิ่งที่สังเกต ไม่ใช่วินิจฉัย",
    "หากปัญหาการนอนต่อเนื่องหรือกระทบชีวิตประจำวัน ให้ปรึกษาบุคลากรทางการแพทย์โดยไม่ต้องรอครบเจ็ดวัน",
    "ดาวน์โหลดบันทึกการนอน",
    "ดูนิสัยก่อนนอน",
    "อ้างอิง: NIH / NHLBI บันทึกและการประเมินการนอน"
  ],
  "es": [
    "Plan de observación del sueño de siete días",
    "Registra tus horarios, noches y somnolencia diurna durante siete días para observar patrones y preparar una conversación con un profesional. No es un curso de TCC-I. No reduzcas deliberadamente el tiempo de sueño.",
    "Siete pasos pequeños",
    "Anota la hora aproximada de acostarte y levantarte.",
    "Registra somnolencia, siestas y efectos en el trabajo o la conducción. No conduzcas con sueño.",
    "Observa la cafeína, las pantallas y la hora de terminar el trabajo, sin asumir una causa.",
    "Elige una actividad tranquila antes de acostarte y reserva tiempo suficiente para dormir; no restrinjas el tiempo en cama.",
    "Anota una preocupación recurrente y un pequeño paso para mañana.",
    "Observa la rutina y la actividad al aire libre en días libres, pensando en cambios realistas.",
    "Revisa las anotaciones, marca patrones y escribe tres preguntas para el profesional sanitario.",
    "Ejemplo: miércoles, me acosté hacia las 23:20, me levanté a las 7, recuerdo un despertar; sueño en la reunión de la tarde. Té por la noche. Registra observaciones, no diagnósticos.",
    "Si los problemas persisten o afectan tu vida diaria, busca atención sanitaria sin necesidad de esperar siete días.",
    "Descarga el diario del sueño",
    "Consulta hábitos antes de dormir",
    "Referencia: NIH / NHLBI diario y evaluación del sueño"
  ]
}
export function generateStaticParams() { return libraryLocales.map(lang=>({lang})) }
export async function generateMetadata({params}: {params: Promise<{lang:string}>}) {
  const {lang}=await params
  if(!libraryLocales.includes(lang as Locale)) notFound()
  const copy=plans[lang as Locale]
  return { title:copy[0]+" | DeepCalm AI", description:copy[1], alternates: {
    canonical:`https://deepcalm-ai.com/${lang}/library/cbt-i-7day-plan`,
    languages:Object.fromEntries(libraryLocales.map(l=>[l,`https://deepcalm-ai.com/${l}/library/cbt-i-7day-plan`]))
  }}
}
export default async function SleepObservation({params}: {params:Promise<{lang:string}>}) {
  const {lang}=await params
  if(!libraryLocales.includes(lang as Locale)) notFound()
  const c=plans[lang as Locale]
  return <main data-ambient-in-flow className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-24 sm:px-6">
    <article className="rounded-3xl bg-[#f8fcf9] p-5 text-[#17352a] sm:p-9">
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{c[0]}</h1>
      <p className="mt-3 leading-relaxed">{c[1]}</p>
      <h2 className="mt-6 text-xl font-bold">{c[2]}</h2>
      <ol className="mt-3 list-decimal space-y-3 pl-6">{c.slice(3,10).map((step,i)=><li id={`day-${i+1}`} key={i} className="rounded-xl bg-[#e5f0e9] p-3 leading-relaxed">{step}</li>)}</ol>
      <p className="mt-5 rounded-xl border border-[#bacfc3] p-4 leading-relaxed">{c[10]}</p>
      <p className="mt-5 leading-relaxed">{c[11]}</p>
      <div className="mt-5 flex flex-wrap gap-5"><a className="font-semibold underline" href={`/${lang}/downloads/sleep-diary.csv`} download>{c[12]}</a><Link className="font-semibold underline" href={`/${lang}/library/sleep-hygiene`}>{c[13]}</Link></div>
      <p className="mt-5 text-sm"><a className="underline" href="https://www.nhlbi.nih.gov/health/insomnia/diagnosis">{c[14]}</a></p>
    </article>
  </main>
}
