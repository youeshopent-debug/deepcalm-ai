import type { Locale } from "@/types"

type Copy = readonly [
  title: string, subtitle: string, feelings: string, placeholder: string,
  start: string, loading: string, pause: string, resume: string, skip: string,
  exit: string, complete: string, inhale: string, hold: string, exhale: string, starting: string,
  minutes: string, done: string, offline: string,
  anxiety: string, sleep: string, sadness: string, anger: string, relax: string
]

export const meditationCopy = {
  zh: ["引导冥想","选一个主题，或简单写下现在的感受。","描述你的感受（选填）","例如：今天工作压力很大。","开始冥想","正在准备引导…","暂停","继续","下一句","退出","冥想结束","吸气","屏息","呼气","即将开始…","分钟","完成","当前使用离线引导。","平复紧张","睡前放松","陪伴低落","缓和烦躁","放松身心"],
  en: ["Guided meditation","Choose a theme or briefly describe how you feel.","How do you feel? (optional)","For example: Work felt stressful today.","Start meditation","Preparing your guide…","Pause","Resume","Next line","Exit","Meditation complete","Breathe in","Hold","Breathe out","Getting ready…","min","Done","Using an offline guide.","Ease tension","Wind down for sleep","Sit with sadness","Settle frustration","Relax"],
  ms: ["Meditasi berpandu","Pilih tema atau ceritakan secara ringkas perasaan anda.","Apa yang anda rasa? (pilihan)","Contohnya: Kerja hari ini agak menekan.","Mulakan meditasi","Panduan sedang disediakan…","Jeda","Sambung","Arahan seterusnya","Keluar","Meditasi selesai","Tarik nafas","Tahan nafas","Hembus nafas","Akan bermula…","minit","Selesai","Panduan luar talian sedang digunakan.","Redakan ketegangan","Relaks sebelum tidur","Hadapi rasa sedih","Redakan rasa geram","Bertenang"],
  ja: ["ガイド付き瞑想","テーマを選ぶか、今の気持ちを簡単に書いてください。","今の気持ち（任意）","例：今日は仕事で気が張っていた。","瞑想を始める","ガイドを準備しています…","一時停止","再開","次の案内","終了","瞑想が終わりました","吸う","息を止める","吐く","まもなく始まります…","分","完了","オフラインガイドを使用しています。","緊張をやわらげる","眠る前にくつろぐ","悲しみに寄り添う","いら立ちを落ち着かせる","リラックス"],
  ko: ["안내 명상","주제를 고르거나 지금 느끼는 감정을 간단히 적어 보세요.","지금 기분은 어떤가요? (선택)","예: 오늘 일 때문에 스트레스를 느꼈어요.","명상 시작","안내를 준비하는 중…","일시 정지","계속","다음 안내","나가기","명상이 끝났어요","들이쉬기","숨 멈추기","내쉬기","곧 시작합니다…","분","완료","오프라인 안내를 사용하고 있어요.","긴장 풀기","잠들기 전 휴식","슬픔 돌보기","짜증 가라앉히기","편안히 쉬기"],
  th: ["การทำสมาธิแบบมีคำแนะนำ","เลือกหัวข้อหรือเขียนสั้น ๆ ว่าตอนนี้รู้สึกอย่างไร","ตอนนี้รู้สึกอย่างไร (ไม่บังคับ)","ตัวอย่าง: วันนี้เครียดเรื่องงาน","เริ่มทำสมาธิ","กำลังเตรียมคำแนะนำ…","พักชั่วคราว","ทำต่อ","คำแนะนำถัดไป","ออก","จบการทำสมาธิแล้ว","หายใจเข้า","กลั้นหายใจ","หายใจออก","กำลังจะเริ่ม…","นาที","เสร็จสิ้น","กำลังใช้คำแนะนำแบบออฟไลน์","คลายความตึงเครียด","ผ่อนคลายก่อนนอน","อยู่กับความเศร้า","คลายความหงุดหงิด","ผ่อนคลาย"],
  es: ["Meditación guiada","Elige un tema o describe brevemente cómo te sientes.","¿Cómo te sientes? (opcional)","Por ejemplo: Hoy sentí mucha presión en el trabajo.","Empezar meditación","Preparando la guía…","Pausar","Continuar","Siguiente indicación","Salir","Meditación terminada","Inhala","Mantén la respiración","Exhala","A punto de empezar…","min","Terminar","Se está usando una guía sin conexión.","Aliviar la tensión","Relajarse antes de dormir","Acompañar la tristeza","Calmar la frustración","Relajarse"],
} as const satisfies Record<Locale, Copy>

export const offlineBreathCopy: Record<Locale, readonly [string, string, string, string, string, string]> = {
  zh: ["一分钟放松","找个舒服的姿势，感受座椅或床垫托住身体。","不必刻意吸深，保持自己舒服的呼吸节奏。","呼气时，让下巴和肩膀放松一点。","注意力跑开也没关系，轻轻回到呼吸上。","准备好时，动一动手指，再回到当下。"],
  en: ["One minute to unwind","Find a comfortable position and notice what is supporting you.","There is no need to take deep breaths. Breathe at your own pace.","As you breathe out, let your jaw and shoulders soften.","If your attention wanders, gently return to your breathing.","When you are ready, move your fingers and bring your attention back to the room."],
  ms: ["Seminit untuk bertenang","Cari posisi yang selesa dan perhatikan bagaimana kerusi atau katil menyokong badan anda.","Tidak perlu menarik nafas dalam-dalam. Bernafas mengikut rentak yang selesa.","Semasa menghembus nafas, longgarkan rahang dan bahu.","Jika perhatian teralih, bawa tumpuan kembali kepada nafas.","Apabila bersedia, gerakkan jari dan perhatikan semula keadaan di sekeliling."],
  ja: ["1分間のリラックス","楽な姿勢をとり、椅子やベッドが体を支える感覚に気づきましょう。","深く吸おうとせず、楽なペースで呼吸しましょう。","息を吐きながら、あごと肩の力を抜きましょう。","気がそれたら、そっと呼吸に意識を戻しましょう。","準備ができたら指を動かし、周りに意識を戻しましょう。"],
  ko: ["1분 휴식","편한 자세를 취하고 의자나 침대가 몸을 받쳐 주는 느낌에 주의를 기울여 보세요.","억지로 깊게 숨 쉬지 말고 편한 속도로 호흡하세요.","숨을 내쉬면서 턱과 어깨의 힘을 조금 빼 보세요.","다른 생각이 떠올라도 괜찮아요. 호흡에 가만히 주의를 돌리세요.","준비가 되면 손가락을 움직이고, 주변에 다시 주의를 기울이세요."],
  th: ["ผ่อนคลายหนึ่งนาที","หาท่าที่สบายและสังเกตว่าเก้าอี้หรือที่นอนรองรับร่างกายคุณอย่างไร","ไม่ต้องฝืนหายใจลึก หายใจในจังหวะที่สบาย","ขณะหายใจออก ลองผ่อนกรามและไหล่","ถ้าใจลอย ให้ค่อย ๆ กลับมาสังเกตลมหายใจ","เมื่อพร้อมแล้ว ลองขยับนิ้วมือและกลับมารับรู้สิ่งรอบตัว"],
  es: ["Un minuto para relajarte","Ponte en una postura cómoda y nota cómo la silla o la cama sostiene tu cuerpo.","No hace falta respirar hondo. Respira a tu ritmo.","Al exhalar, afloja un poco la mandíbula y los hombros.","Si te distraes, vuelve con calma a la respiración.","Cuando estés listo, mueve los dedos y vuelve a prestar atención a lo que te rodea."],
}
