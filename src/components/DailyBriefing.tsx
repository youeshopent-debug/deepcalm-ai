import type { Locale } from "@/types"

type WeeklyPractice = readonly [title: string, intro: string, open: string, steps: readonly [string,string,string,string,string,string,string]]

const practices = {
  zh: ["一周七个放松小练习","任选一个，按自己的节奏试试。不用从周一开始，也不用补做。","查看七个练习", [
    "把手机放到伸手够不到的地方，给睡前留一点安静时间。",
    "坐一会儿，感受自然的呼吸。不用刻意放慢，也不用把脑子清空。",
    "写下一个挂心的事，再写一句「我明天可以先做什么」。",
    "从脚到肩膀，留意身体哪里紧绷。能松一点就好，不必用力。",
    "记下一件今天还不错的小事。一句话就够。",
    "找一件不急的事，允许自己晚一点再处理。",
    "选一个下周能重复的小动作，例如刷牙后把明天要用的东西放好。",
  ]],
  en: ["Seven small ways to unwind","Pick one and try it at your own pace. You can start any day, and there is nothing to catch up on.","See all seven practices", [
    "Put your phone out of reach and leave a little quiet time before bed.",
    "Sit for a moment and notice your natural breathing. No need to slow it down or clear your mind.",
    "Write down one thing on your mind, then add one small step you could take tomorrow.",
    "From your feet to your shoulders, notice where you feel tense. Let it ease a little if you can, without forcing it.",
    "Write down one small thing that went well today. One sentence is enough.",
    "Pick something that can wait and give yourself permission to do it later.",
    "Choose one small action you can repeat next week, such as setting out what you need tomorrow after brushing your teeth.",
  ]],
  ms: ["Tujuh cara mudah untuk berehat","Pilih satu dan cuba mengikut rentak sendiri. Anda boleh bermula bila-bila masa, tanpa perlu menggantikan latihan yang terlepas.","Lihat ketujuh-tujuh latihan", [
    "Letakkan telefon di luar jangkauan dan luangkan sedikit masa yang tenang sebelum tidur.",
    "Duduk seketika dan perhatikan nafas biasa anda. Tidak perlu memperlahankannya atau mengosongkan fikiran.",
    "Catat satu perkara yang bermain di fikiran, kemudian tulis satu langkah kecil yang boleh dibuat esok.",
    "Perhatikan bahagian yang tegang dari kaki hingga ke bahu. Jika boleh, longgarkan sedikit tanpa memaksa.",
    "Catat satu perkara kecil yang berjalan lancar hari ini. Satu ayat sudah cukup.",
    "Pilih satu perkara yang tidak mendesak dan benarkan diri anda menguruskannya kemudian.",
    "Pilih satu tindakan kecil yang boleh diulang minggu depan, contohnya sediakan barang untuk esok selepas memberus gigi.",
  ]],
  ja: ["気持ちをゆるめる7つの小さな練習","気になるものを一つ、自分のペースで試しましょう。何曜日から始めてもよく、できなかった分を取り戻す必要はありません。","7つの練習を見る", [
    "スマートフォンを手の届かない所に置き、寝る前に少し静かな時間をつくりましょう。",
    "少し座って、普段どおりの呼吸に意識を向けます。呼吸を遅くしたり、何も考えないようにしたりする必要はありません。",
    "気がかりを一つ書き出し、明日できそうな小さな一歩を添えます。",
    "足から肩まで、力が入っているところに気づきます。無理なく少しゆるめられれば十分です。",
    "今日うまくいった小さなことを一つ書きます。一文で十分です。",
    "急がなくていいことを一つ選び、あとでやることにします。",
    "来週も繰り返せる行動を一つ選びます。たとえば歯みがきの後で、翌日使うものを用意します。",
  ]],
  ko: ["마음을 가라앉히는 일곱 가지 작은 연습","하나를 골라 편한 속도로 해 보세요. 어느 날에 시작해도 되고, 못 한 연습을 보충할 필요는 없어요.","일곱 가지 연습 보기", [
    "휴대폰을 손이 닿지 않는 곳에 두고, 잠들기 전 잠깐 조용한 시간을 가져 보세요.",
    "잠시 앉아 자연스러운 호흡을 느껴 보세요. 속도를 늦추거나 생각을 비울 필요는 없어요.",
    "마음에 걸리는 일을 하나 적고, 내일 할 수 있는 작은 행동을 하나 덧붙여 보세요.",
    "발부터 어깨까지 어디에 힘이 들어가 있는지 살펴보세요. 억지로 애쓰지 말고, 가능하면 조금만 힘을 빼 보세요.",
    "오늘 잘된 작은 일 하나를 적어 보세요. 한 문장이면 충분해요.",
    "급하지 않은 일 하나를 골라 나중에 해도 괜찮다고 스스로에게 말해 보세요.",
    "다음 주에 반복할 작은 행동을 정해 보세요. 예를 들면 양치한 뒤 내일 쓸 물건을 준비하는 일이에요.",
  ]],
  th: ["เจ็ดวิธีเล็ก ๆ สำหรับผ่อนคลาย","เลือกสักข้อแล้วลองตามจังหวะของตัวเอง เริ่มวันไหนก็ได้ และไม่ต้องทำชดเชยข้อที่ข้ามไป","ดูแบบฝึกทั้งเจ็ดข้อ", [
    "วางโทรศัพท์ให้พ้นมือ แล้วเผื่อเวลาเงียบ ๆ สักหน่อยก่อนนอน",
    "นั่งสักครู่และสังเกตลมหายใจตามธรรมชาติ ไม่ต้องฝืนหายใจช้าลงหรือพยายามหยุดคิด",
    "จดเรื่องที่ค้างใจหนึ่งเรื่อง แล้วเขียนสิ่งเล็ก ๆ ที่พอทำได้พรุ่งนี้ลงไปหนึ่งข้อ",
    "สังเกตว่าตรงไหนเกร็งตั้งแต่เท้าถึงไหล่ ถ้าผ่อนได้เล็กน้อยก็พอ ไม่ต้องฝืน",
    "จดสิ่งเล็ก ๆ ที่ไปได้ดีวันนี้หนึ่งอย่าง ประโยคเดียวก็พอ",
    "เลือกเรื่องที่ไม่เร่งด่วนหนึ่งเรื่อง แล้วให้ตัวเองจัดการทีหลังก็ได้",
    "เลือกสิ่งเล็ก ๆ ที่ทำซ้ำได้ในสัปดาห์หน้า เช่น เตรียมของสำหรับพรุ่งนี้หลังแปรงฟัน",
  ]],
  es: ["Siete maneras sencillas de relajarte","Elige una y pruébala a tu ritmo. Puedes empezar cualquier día y no tienes que recuperar las que dejes pasar.","Ver las siete prácticas", [
    "Deja el móvil fuera de tu alcance y reserva un rato tranquilo antes de acostarte.",
    "Siéntate un momento y presta atención a tu respiración natural. No hace falta ralentizarla ni dejar la mente en blanco.",
    "Escribe una preocupación y añade un pequeño paso que puedas dar mañana.",
    "Desde los pies hasta los hombros, nota dónde sientes tensión. Si puedes, afloja un poco, sin forzarte.",
    "Anota una pequeña cosa que haya ido bien hoy. Una frase basta.",
    "Elige algo que no sea urgente y date permiso para hacerlo más tarde.",
    "Elige una acción pequeña que puedas repetir la semana que viene, como preparar lo que usarás mañana después de lavarte los dientes.",
  ]],
} as const satisfies Record<Locale, WeeklyPractice>

export default function DailyBriefing({ lang }: { lang: Locale }) {
  const [title, intro, label, steps] = practices[lang]
  return (
    <section aria-labelledby="weekly-practices" className="mx-auto max-w-3xl px-4 pb-5 sm:px-6">
      <div className="rounded-3xl border border-[#b8d3c3] bg-[#e9f4ed] p-5 shadow-xl sm:p-8">
        <h2 id="weekly-practices" className="text-lg font-semibold text-[#214b3a]">{title}</h2>
        <p className="mt-2 text-base leading-relaxed text-[#263e34]">{intro}</p>
        <details className="mt-4">
          <summary className="min-h-11 cursor-pointer rounded-xl border border-[#9ab8a8] bg-[#f8fcf9] px-4 py-3 font-semibold text-[#214b3a] focus-visible:outline focus-visible:outline-2">{label}</summary>
          <ol className="mt-4 list-decimal space-y-3 ps-6 text-sm leading-relaxed text-[#263e34] sm:text-base">
            {steps.map((step, index) => <li key={index}>{step}</li>)}
          </ol>
        </details>
      </div>
    </section>
  )
}
