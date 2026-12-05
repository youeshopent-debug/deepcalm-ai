import type { Locale } from "@/types"

type PrivacyCopy = {
  intro: string
  chat: readonly [title: string, body: string, notice: string]
  browser: readonly [title: string, body: string]
  journal: readonly [title: string, body: string]
  ads: readonly [title: string, body: string, link: string]
  contact: readonly [title: string, body: string]
}

export const privacyCopy = {
  zh: {
    intro: "不同功能会处理不同资料。这一页说明哪些留在浏览器、哪些会发给服务提供商。",
    chat: ["AI 聊天", "发送消息时，本条消息和最多八条近期对话会发给 DeepCalm 的服务器，再交给 OpenAI 生成回复。我们不在这里承诺服务提供商零留存；其处理方式见下方链接。", "发送后，消息和近期对话会交给 OpenAI 处理。请不要填姓名、联系方式或其他能识别你的资料。聊天不能替代诊疗。"],
    browser: ["这个浏览器里的资料", "浏览器可能保存打卡、语言或主题偏好，以及帮助聊天识别回访的情绪标签和访问计数。打卡可在该功能内删除；清除 DeepCalm 的站点数据可以删除该浏览器中的本地记录，但不会删除云端日记。"],
    journal: ["情绪日记与邮件提醒", "如果使用云端情绪日记，Supabase 处理登录邮箱、日记记录和提醒设置。Resend 用邮箱发送登录验证码或你主动开启的提醒；提醒邮件不含日记内容。你可以在日记内删除条目或关闭提醒。邮件订阅和日记提醒是不同的功能。"],
    ads: ["Cookie 与广告", "云端日记使用会话 Cookie 保持登录。本网站目前不加载 Google AdSense 广告脚本。如果以后启用 AdSense，Google 可能使用 Cookie、网络信标、IP 地址或其他标识符来投放和衡量广告。", "了解 Google 如何使用资料"],
    contact: ["关于资料的询问", "如需询问资料用途、查阅或删除我们持有的资料，请发邮件。请勿在邮件里附上密码、验证码或日记正文。"],
  },
  en: {
    intro: "Different features handle different data. This page explains what stays in your browser and what is sent to service providers.",
    chat: ["AI chat", "When you send a message, that message and up to eight recent messages are sent to DeepCalm's server and passed to OpenAI to generate a reply. We do not promise that the provider retains nothing; see its data handling information below.", "When you send a message, OpenAI processes it together with recent conversation. Leave out names, contact details and other identifying information. Chat is not a substitute for medical care."],
    browser: ["Data in this browser", "Your browser may store your check-in, language or theme preferences, and emotion tags and visit counts used to recognise return visits in chat. Delete your check-in in the tool. Clearing DeepCalm’s site data removes local records from that browser, not cloud journal entries."],
    journal: ["Mood journal and email reminders", "If you use the cloud mood journal, Supabase handles your sign-in email, journal entries and reminder settings. Resend uses your address to deliver sign-in codes or reminders you turn on. Reminder emails do not contain journal entries. Delete entries or turn off reminders in the journal. Newsletter sign-up and journal reminders are separate features."],
    ads: ["Cookies and advertising", "The cloud journal uses a session cookie to keep you signed in. This site does not currently load the Google AdSense advertising script. If we enable AdSense in the future, Google may use cookies, web beacons, IP addresses or other identifiers to deliver and measure ads.", "How Google uses data"],
    contact: ["Questions about your data", "Email us to ask how data is used or to request access to or deletion of data we hold. Do not include passwords, sign-in codes or journal entries in your email."],
  },
  ms: {
    intro: "Setiap ciri mengendalikan data yang berbeza. Halaman ini menerangkan data yang kekal dalam pelayar dan data yang dihantar kepada penyedia perkhidmatan.",
    chat: ["Sembang AI", "Apabila anda menghantar mesej, mesej itu dan sehingga lapan mesej perbualan terkini dihantar ke pelayan DeepCalm dan diteruskan kepada OpenAI untuk menjana balasan. Kami tidak menjanjikan penyedia tidak menyimpan apa-apa data; lihat maklumat pengendalian datanya di bawah.", "Apabila dihantar, mesej dan perbualan terkini diproses oleh OpenAI. Jangan masukkan nama, butiran hubungan atau maklumat lain yang boleh mengenal pasti anda. Sembang ini bukan pengganti penjagaan perubatan."],
    browser: ["Data dalam pelayar ini", "Pelayar boleh menyimpan catatan harian, tetapan bahasa atau tema, serta tag emosi dan bilangan lawatan untuk mengenali kunjungan semula dalam sembang. Anda boleh memadam catatan harian dalam alat itu. Mengosongkan data laman DeepCalm hanya memadam rekod setempat, bukan entri jurnal awan."],
    journal: ["Jurnal emosi dan peringatan e-mel", "Jika anda menggunakan jurnal emosi awan, Supabase mengendalikan e-mel log masuk, entri jurnal dan tetapan peringatan. Resend menggunakan alamat e-mel anda untuk menghantar kod log masuk atau peringatan yang anda aktifkan. E-mel peringatan tidak mengandungi entri jurnal. Padam entri atau matikan peringatan dalam jurnal. Langganan berita dan peringatan jurnal ialah dua ciri berasingan."],
    ads: ["Kuki dan iklan", "Jurnal awan menggunakan kuki sesi untuk mengekalkan log masuk anda. Laman ini tidak memuatkan skrip pengiklanan Google AdSense buat masa ini. Jika AdSense diaktifkan kelak, Google mungkin menggunakan kuki, suar web, alamat IP atau pengecam lain untuk menyiarkan dan mengukur prestasi iklan.", "Cara Google menggunakan data"],
    contact: ["Soalan tentang data anda", "E-mel kami untuk bertanya tentang penggunaan data atau meminta akses kepada atau pemadaman data yang kami simpan. Jangan sertakan kata laluan, kod log masuk atau entri jurnal dalam e-mel."],
  },
  ja: {
    intro: "機能によって扱うデータが異なります。ブラウザーに残るものと、サービス提供元に送信するものを説明します。",
    chat: ["AIチャット", "メッセージを送ると、その内容と直近のメッセージ最大8件がDeepCalmのサーバーに送られ、返信の生成のためにOpenAIに渡されます。提供元でデータが一切保持されないとはお約束していません。詳しくは下のリンクをご確認ください。", "送信すると、メッセージと直近のやり取りをOpenAIが処理します。氏名や連絡先など、個人を特定できる情報は入力しないでください。医療の代わりにはなりません。"],
    browser: ["このブラウザーに保存されるデータ", "チェックイン、言語やテーマの設定、再訪時のチャットに使う感情タグや訪問回数が保存される場合があります。チェックインは機能内で削除できます。DeepCalmのサイトデータを消去するとブラウザー内の記録は消えますが、クラウドの日記は消えません。"],
    journal: ["気分の日記とメール通知", "クラウド版の日記を使う場合、Supabaseがログイン用メールアドレス、日記の記録、通知設定を扱います。Resendはログインコードや利用者が有効にした通知を送ります。通知メールに日記の内容は含まれません。日記内で記録の削除や通知の停止ができます。ニュースレターの登録と日記の通知は別の機能です。"],
    ads: ["Cookieと広告", "クラウド版の日記は、ログイン状態を維持するためにセッション Cookie を利用します。現在、このサイトは Google AdSense の広告スクリプトを読み込みません。今後 AdSense を有効にした場合、Google が広告の配信や測定のために Cookie、ウェブビーコン、IP アドレスなどの識別子を使用することがあります。", "Googleによるデータの使用について"],
    contact: ["データについてのお問い合わせ", "データの利用方法、当方が保持するデータの開示や削除については、メールでご連絡ください。パスワード、ログインコード、日記の内容は送らないでください。"],
  },
  ko: {
    intro: "기능마다 처리하는 데이터가 달라요. 브라우저에 남는 데이터와 서비스 제공업체로 전송하는 데이터를 설명합니다.",
    chat: ["AI 채팅", "메시지를 보내면 해당 메시지와 최근 대화 메시지 최대 8개가 DeepCalm 서버로 전송된 뒤, 답변 생성을 위해 OpenAI에 전달됩니다. 제공업체가 데이터를 전혀 보관하지 않는다고 약속하지 않습니다. 아래 링크에서 처리 방식을 확인하세요.", "메시지를 전송하면 OpenAI가 최근 대화와 함께 처리합니다. 이름, 연락처 등 본인을 식별할 수 있는 정보는 넣지 마세요. 채팅은 진료를 대신할 수 없습니다."],
    browser: ["이 브라우저에 저장되는 데이터", "체크인, 언어 또는 테마 설정, 채팅 재방문을 알아보는 데 쓰이는 감정 태그와 방문 횟수가 저장될 수 있습니다. 체크인은 기능 안에서 삭제할 수 있습니다. DeepCalm 사이트 데이터를 지우면 해당 브라우저의 기록만 삭제되며 클라우드 일기는 지워지지 않습니다."],
    journal: ["감정 일기와 이메일 알림", "클라우드 감정 일기를 사용하면 Supabase가 로그인 이메일, 일기 기록, 알림 설정을 처리합니다. Resend는 로그인 코드와 직접 켠 알림을 보냅니다. 알림 이메일에는 일기 내용이 들어가지 않습니다. 일기에서 기록을 지우거나 알림을 끌 수 있습니다. 뉴스레터 구독과 일기 알림은 별개의 기능입니다."],
    ads: ["쿠키와 광고", "클라우드 일기는 세션 쿠키를 사용해 로그인 상태를 유지합니다. 현재 이 사이트는 Google AdSense 광고 스크립트를 불러오지 않습니다. 향후 AdSense를 사용하면 Google이 광고 게재 및 성과 측정을 위해 쿠키, 웹 비콘, IP 주소 또는 기타 식별자를 사용할 수 있습니다.", "Google의 데이터 사용 방식"],
    contact: ["데이터 관련 문의", "데이터 사용에 대해 문의하거나 당사가 보유한 데이터의 열람 또는 삭제를 요청하려면 이메일로 연락해 주세요. 비밀번호, 로그인 코드, 일기 내용은 보내지 마세요."],
  },
  th: {
    intro: "แต่ละฟีเจอร์จัดการข้อมูลต่างกัน หน้านี้อธิบายว่าข้อมูลใดเก็บในเบราว์เซอร์และข้อมูลใดส่งให้ผู้ให้บริการ",
    chat: ["แชต AI", "เมื่อส่งข้อความ ระบบจะส่งข้อความนั้นและข้อความล่าสุดในการสนทนาไม่เกิน 8 ข้อความไปยังเซิร์ฟเวอร์ DeepCalm และส่งต่อให้ OpenAI เพื่อสร้างคำตอบ เราไม่รับรองว่าผู้ให้บริการจะไม่เก็บข้อมูลเลย ดูรายละเอียดการจัดการข้อมูลได้จากลิงก์ด้านล่าง", "เมื่อส่งข้อความ OpenAI จะประมวลผลข้อความนั้นพร้อมการสนทนาล่าสุด โปรดไม่ใส่ชื่อ ข้อมูลติดต่อ หรือข้อมูลที่ระบุตัวตนได้ แชตนี้ไม่ทดแทนการดูแลทางการแพทย์"],
    browser: ["ข้อมูลในเบราว์เซอร์นี้", "เบราว์เซอร์อาจเก็บบันทึกการเช็กอิน การตั้งค่าภาษาหรือธีม รวมถึงแท็กอารมณ์และจำนวนครั้งที่เข้าใช้ ซึ่งแชตใช้จดจำการกลับมาใช้งาน ลบบันทึกการเช็กอินได้จากเครื่องมือนั้น การล้างข้อมูลเว็บไซต์ DeepCalm จะลบข้อมูลในเบราว์เซอร์นี้ แต่ไม่ลบรายการในบันทึกบนคลาวด์"],
    journal: ["บันทึกอารมณ์และการแจ้งเตือนทางอีเมล", "หากใช้บันทึกอารมณ์บนคลาวด์ Supabase จะจัดการอีเมลเข้าสู่ระบบ รายการบันทึก และการตั้งค่าการแจ้งเตือน Resend ใช้ที่อยู่อีเมลเพื่อส่งรหัสเข้าสู่ระบบหรือการแจ้งเตือนที่คุณเปิดไว้ อีเมลแจ้งเตือนไม่มีเนื้อหาบันทึก คุณลบรายการหรือปิดการแจ้งเตือนได้ในหน้าบันทึก การสมัครรับข่าวสารกับการแจ้งเตือนบันทึกเป็นคนละฟีเจอร์"],
    ads: ["คุกกี้และโฆษณา", "บันทึกบนคลาวด์ใช้คุกกี้เซสชันเพื่อคงสถานะการเข้าสู่ระบบ ขณะนี้เว็บไซต์ไม่โหลดสคริปต์โฆษณาของ Google AdSense หากเปิดใช้ AdSense ในอนาคต Google อาจใช้คุกกี้ เว็บบีคอน ที่อยู่ IP หรือตัวระบุอื่นเพื่อแสดงโฆษณาและวัดผล", "วิธีที่ Google ใช้ข้อมูล"],
    contact: ["คำถามเกี่ยวกับข้อมูลของคุณ", "ส่งอีเมลถึงเราเพื่อสอบถามการใช้ข้อมูล หรือขอเข้าถึงหรือลบข้อมูลที่เราเก็บไว้ อย่าแนบรหัสผ่าน รหัสเข้าสู่ระบบ หรือเนื้อหาบันทึกในอีเมล"],
  },
  es: {
    intro: "Cada función trata datos distintos. Aquí explicamos qué se guarda en tu navegador y qué se envía a proveedores de servicios.",
    chat: ["Chat con IA", "Al enviar un mensaje, ese mensaje y hasta ocho mensajes recientes de la conversación se envían al servidor de DeepCalm y se comparten con OpenAI para generar la respuesta. No prometemos que el proveedor no conserve ningún dato; consulta el enlace que aparece abajo.", "Al enviar un mensaje, OpenAI lo procesa junto con la conversación reciente. No incluyas nombres, datos de contacto ni otra información que te identifique. El chat no sustituye la atención médica."],
    browser: ["Datos en este navegador", "El navegador puede guardar tu registro, las preferencias de idioma o tema, y etiquetas de emociones y recuentos de visitas usados en el chat para reconocer visitas repetidas. Puedes borrar tu registro desde la herramienta. Borrar los datos del sitio DeepCalm elimina los registros locales de ese navegador, no las entradas del diario en la nube."],
    journal: ["Diario de ánimo y recordatorios por correo", "Si usas el diario en la nube, Supabase trata tu correo de acceso, las entradas y los ajustes de recordatorios. Resend utiliza tu dirección para enviar códigos de acceso o los recordatorios que actives. Los correos de recordatorio no contienen las entradas. Puedes borrar entradas o desactivar los recordatorios en el diario. La suscripción al boletín y los recordatorios del diario son funciones distintas."],
    ads: ["Cookies y publicidad", "El diario en la nube utiliza una cookie de sesión para mantener la sesión iniciada. Actualmente, este sitio no carga el script publicitario de Google AdSense. Si activamos AdSense en el futuro, Google puede utilizar cookies, balizas web, direcciones IP u otros identificadores para mostrar y medir anuncios.", "Cómo utiliza Google los datos"],
    contact: ["Preguntas sobre tus datos", "Escríbenos para preguntar cómo se utilizan los datos o para solicitar acceso a los datos que conservemos o su eliminación. No incluyas contraseñas, códigos de acceso ni entradas del diario en el correo."],
  },
} as const satisfies Record<Locale, PrivacyCopy>
