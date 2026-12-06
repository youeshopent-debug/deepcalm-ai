import type { Locale } from "@/types"

export const checkinCopy = {
  zh: ["选一下昨晚睡得怎样、现在心情如何。记录只保存在这个浏览器。","已保存在这个浏览器","记录下来了。晚上回看时，可以留意今天有没有一件想保留的小习惯。","这个浏览器暂时无法保存，请检查浏览器的储存设置后再试。","邮件订阅暂未开放。","删除本次记录"],
  en: ["Choose how you slept and how you feel now. Your check-in stays in this browser.","Saved in this browser","You've made a note. When you look back later, consider one small habit from today that you'd like to keep.","This browser couldn't save your check-in. Check your browser's storage settings and try again.","Email sign-up is not available yet.","Delete this check-in"],
  ms: ["Pilih keadaan tidur semalam dan perasaan anda sekarang. Catatan hanya disimpan dalam pelayar ini.","Disimpan dalam pelayar ini","Anda sudah membuat catatan. Apabila menyemaknya nanti, fikirkan satu tabiat kecil hari ini yang mahu anda teruskan.","Pelayar ini tidak dapat menyimpan catatan anda. Semak tetapan storan pelayar dan cuba lagi.","Langganan e-mel belum tersedia.","Padam catatan ini"],
  ja: ["昨夜の眠りと今の気分を選んでください。記録はこのブラウザーだけに保存されます。","このブラウザーに保存しました","記録できました。あとで見返すときに、今日の小さな習慣のうち続けたいものを一つ考えてみましょう。","このブラウザーでは記録を保存できませんでした。保存に関する設定を確認してから、もう一度お試しください。","メール登録はまだご利用いただけません。","この記録を削除"],
  ko: ["어젯밤 잠과 지금 기분이 어땠는지 골라 주세요. 기록은 이 브라우저에만 저장돼요.","이 브라우저에 저장했어요","기록했어요. 나중에 돌아볼 때, 오늘 했던 작은 습관 중 계속하고 싶은 것 하나를 떠올려 보세요.","이 브라우저에서 기록을 저장할 수 없었어요. 브라우저의 저장 설정을 확인하고 다시 시도해 주세요.","이메일 구독은 아직 이용할 수 없어요.","이 기록 삭제"],
  th: ["เลือกว่าคืนที่แล้วนอนเป็นอย่างไรและตอนนี้รู้สึกอย่างไร บันทึกจะเก็บไว้เฉพาะในเบราว์เซอร์นี้","บันทึกในเบราว์เซอร์นี้แล้ว","บันทึกแล้ว เมื่อกลับมาดู ลองนึกถึงนิสัยเล็ก ๆ หนึ่งอย่างจากวันนี้ที่คุณอยากทำต่อ","เบราว์เซอร์นี้ไม่สามารถบันทึกข้อมูลได้ โปรดตรวจสอบการตั้งค่าพื้นที่จัดเก็บแล้วลองใหม่","ยังไม่เปิดให้สมัครรับอีเมล","ลบบันทึกนี้"],
  es: ["Elige cómo dormiste anoche y cómo te sientes ahora. El registro se guarda solo en este navegador.","Guardado en este navegador","Ya lo has anotado. Cuando vuelvas a leerlo, piensa en un pequeño hábito de hoy que te gustaría mantener.","Este navegador no pudo guardar tu registro. Revisa sus ajustes de almacenamiento y vuelve a intentarlo.","La suscripción por correo aún no está disponible.","Borrar este registro"],
} as const satisfies Record<Locale, readonly [string,string,string,string,string,string]>

export const checkinFormCopy = {
  zh: ["今天的睡眠与心情","仅存本机浏览器","两项都选好后即可保存。","修改本次记录","取消修改"],
  en: ["Today's sleep and mood","This browser only","Select both to save your check-in.","Edit this check-in","Cancel changes"],
  ms: ["Tidur dan emosi hari ini","Pelayar ini sahaja","Pilih kedua-duanya untuk menyimpan catatan.","Sunting catatan ini","Batal perubahan"],
  ja: ["今日の睡眠と気分","このブラウザーのみ","両方を選ぶと記録を保存できます。","この記録を編集","変更をキャンセル"],
  ko: ["오늘의 수면과 기분","이 브라우저에만 저장","두 항목을 모두 선택하면 저장할 수 있어요.","이 기록 수정","변경 취소"],
  th: ["การนอนและอารมณ์วันนี้","เฉพาะในเบราว์เซอร์นี้","เลือกทั้งสองข้อเพื่อบันทึก","แก้ไขบันทึกนี้","ยกเลิกการแก้ไข"],
  es: ["Sueño y ánimo de hoy","Solo en este navegador","Elige las dos opciones para guardar el registro.","Editar este registro","Cancelar cambios"],
} as const satisfies Record<Locale, readonly [string, string, string, string, string]>
