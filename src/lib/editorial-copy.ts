import type { Locale } from "@/types"

export const editorialCopy: Record<Locale, { editorial: string; references: string; description: string }> = {
  "zh": {
    "editorial": "编辑政策",
    "references": "内容与参考资料",
    "description": "DeepCalm AI 提供睡眠与情绪健康的一般教育资料。文章中的参考链接可供进一步查阅。欢迎通过编辑政策页所列邮箱反馈错误或建议。"
  },
  "en": {
    "editorial": "Editorial policy",
    "references": "Content and references",
    "description": "DeepCalm AI provides general educational information on sleep and emotional well-being. Use the references in each article for further reading. Report errors or share feedback using the email address on the editorial policy page."
  },
  "ms": {
    "editorial": "Dasar editorial",
    "references": "Kandungan dan rujukan",
    "description": "DeepCalm AI menyediakan maklumat pendidikan umum tentang tidur dan kesejahteraan emosi. Rujuk pautan dalam artikel untuk bacaan lanjut. Laporkan kesilapan atau kongsi maklum balas melalui e-mel pada halaman dasar editorial."
  },
  "ja": {
    "editorial": "編集方針",
    "references": "コンテンツと参考資料",
    "description": "DeepCalm AI は、睡眠と心の健康に関する一般的な学習情報を提供します。詳しくは記事内の参考資料をご覧ください。誤りの報告やご意見は、編集方針ページに記載のメールアドレスまでお寄せください。"
  },
  "ko": {
    "editorial": "편집 정책",
    "references": "콘텐츠와 참고 자료",
    "description": "DeepCalm AI는 수면과 정서적 건강에 관한 일반 교육 정보를 제공합니다. 자세한 내용은 각 글의 참고 자료를 확인하세요. 오류나 의견은 편집 정책 페이지의 이메일로 보내 주세요."
  },
  "th": {
    "editorial": "นโยบายบรรณาธิการ",
    "references": "เนื้อหาและแหล่งอ้างอิง",
    "description": "DeepCalm AI ให้ข้อมูลเพื่อการเรียนรู้ทั่วไปเกี่ยวกับการนอนหลับและสุขภาวะทางอารมณ์ ดูข้อมูลเพิ่มเติมได้จากแหล่งอ้างอิงในบทความ และส่งข้อเสนอแนะหรือแจ้งข้อผิดพลาดผ่านอีเมลในหน้านโยบายบรรณาธิการ"
  },
  "es": {
    "editorial": "Política editorial",
    "references": "Contenido y referencias",
    "description": "DeepCalm AI ofrece información educativa general sobre el sueño y el bienestar emocional. Consulta las referencias de cada artículo para ampliar la información. Envía correcciones o comentarios al correo de la página de política editorial."
  }
}


// Public statements avoid unverifiable credentials, performance and clinical claims.
export const publicEditorial: Record<Locale, [string,string,string,string,string,string,string,string,string,string,string,string,string,string]> = {
  "zh": [
    "关于 DeepCalm AI",
    "DeepCalm AI 是面向日常睡眠与情绪健康的教育和自助工具网站。",
    "我们提供什么",
    "睡前放松、作息时间估算、情绪日记、一般教育文章和 AI 对话工具。可以按自己的需要选择，不必完成全部练习。",
    "使用边界",
    "内容及 AI 对话均不属于临床诊断、治疗或专业咨询。AI 可能出错，也不能代替医疗人员；持续不适应寻求合格专业人员的帮助。",
    "隐私与联系",
    "使用 AI 时请不要输入身份证件、病历或其他敏感信息。有关数据处理说明，请查看隐私政策。内容与网站反馈可联系 youeshopent@gmail.com。",
    "编辑与引用",
    "以可核实的公共健康资料作为参考，提供原创练习和虚构填写示例。内容不应声称未经证实的医学疗效。",
    "更正与维护",
    "若发现过时、错误或无法核实的说法，请提供页面链接与问题说明。发布者会根据实际情况核查并更正；不虚构专业审阅人或资质。",
    "内容限制",
    "文章为一般教育信息，不代表由医疗专业人员逐篇审阅。涉及诊断、治疗或紧急情况，请联系合格的专业人员或当地紧急服务。"
  ],
  "en": [
    "About DeepCalm AI",
    "DeepCalm AI is an educational website and self-help toolkit for everyday sleep routines and emotional well-being.",
    "What you can use",
    "Explore wind-down exercises, schedule estimates, mood journals, educational articles and an AI conversation tool. Choose what suits you; there is no requirement to complete every exercise.",
    "Limits of the service",
    "Articles and AI conversations are not clinical diagnosis, treatment or professional counselling. AI can make mistakes and is not a substitute for a healthcare professional. Seek qualified support for persistent difficulties.",
    "Privacy and contact",
    "Do not enter identity documents, medical records or other sensitive details in the AI tool. Read the privacy policy for information about data handling. Contact youeshopent@gmail.com with content or website feedback.",
    "Editorial approach and references",
    "Use verifiable public health information as references and provide original exercises and clearly fictional worked examples. Avoid unsupported medical efficacy claims.",
    "Corrections and maintenance",
    "Report outdated information or an unverifiable claim with the page link and a description. The publisher can investigate and correct it as appropriate. We do not invent reviewer names or qualifications.",
    "Content limits",
    "Articles are general educational information, not a claim that each article is clinically reviewed. For diagnosis, treatment or an emergency, contact appropriate qualified or local emergency services."
  ],
  "ms": [
    "Tentang DeepCalm AI",
    "DeepCalm AI ialah laman pendidikan dan alat bantu kendiri untuk rutin tidur dan kesejahteraan emosi harian.",
    "Apa yang tersedia",
    "Terokai latihan relaksasi, anggaran jadual tidur, diari emosi, artikel pendidikan dan alat perbualan AI. Pilih yang sesuai; tidak perlu melakukan semuanya.",
    "Had perkhidmatan",
    "Artikel dan perbualan AI bukan diagnosis klinikal, rawatan atau kaunseling profesional. AI boleh tersilap. Dapatkan bantuan profesional berkelayakan jika masalah berlarutan.",
    "Privasi dan hubungan",
    "Jangan masukkan dokumen pengenalan, rekod perubatan atau maklumat sensitif ke dalam AI. Baca dasar privasi untuk pengendalian data. Hubungi youeshopent@gmail.com untuk maklum balas.",
    "Pendekatan editorial dan rujukan",
    "Gunakan maklumat kesihatan awam yang boleh disahkan sebagai rujukan, latihan asli dan contoh rekaan yang jelas. Elakkan dakwaan keberkesanan perubatan yang tidak disokong.",
    "Pembetulan dan penyelenggaraan",
    "Laporkan maklumat lapuk atau dakwaan yang tidak boleh disahkan dengan pautan halaman dan penjelasan. Penerbit boleh menyemak dan membetulkannya. Jangan mereka nama atau kelayakan penyemak.",
    "Had kandungan",
    "Artikel ialah maklumat pendidikan umum, bukan dakwaan setiap artikel disemak secara klinikal. Untuk diagnosis, rawatan atau kecemasan, hubungi profesional berkelayakan atau perkhidmatan kecemasan setempat."
  ],
  "ja": [
    "DeepCalm AI について",
    "DeepCalm AI は日常の睡眠習慣と心の健康に関する一般教育情報とセルフヘルプツールを提供するサイトです。",
    "利用できるもの",
    "就寝前のリラックス、睡眠予定の目安、気分の日記、教育記事、AI 対話ツールを必要に応じて選べます。すべての練習を行う必要はありません。",
    "サービスの限界",
    "記事や AI 対話は診断、治療、専門的なカウンセリングではありません。AI は誤ることがあります。不調が続く場合は有資格の専門家に相談してください。",
    "プライバシーと連絡先",
    "AI に身分証明書、診療記録、その他の機微情報を入力しないでください。データの取扱いはプライバシーポリシーをご確認ください。ご意見は youeshopent@gmail.com まで。",
    "編集方針と参考資料",
    "検証可能な公的保健情報を参照し、独自の練習や架空と明示した例を提供します。裏付けのない医療効果は主張しません。",
    "訂正と維持管理",
    "古い情報または検証できない主張はページ URL と説明を添えてご連絡ください。発行者が確認し、必要に応じて訂正します。監修者や資格を捏造しません。",
    "コンテンツの限界",
    "一般教育情報であり、全記事が医療専門家の監修を受けているという意味ではありません。診断、治療、緊急時は適切な専門家や地域の救急サービスにご相談ください。"
  ],
  "ko": [
    "DeepCalm AI 소개",
    "DeepCalm AI는 일상적인 수면 습관과 정서적 건강을 위한 교육 정보 및 자가 도움 도구를 제공하는 사이트입니다.",
    "이용할 수 있는 기능",
    "취침 전 이완 활동, 수면 일정 추정, 감정 일기, 교육 자료 및 AI 대화 도구에서 필요한 것을 선택하세요. 모든 활동을 수행할 필요는 없습니다.",
    "서비스의 한계",
    "글과 AI 대화는 진단, 치료 또는 전문 상담이 아닙니다. AI는 오류를 낼 수 있습니다. 어려움이 지속되면 자격을 갖춘 전문가에게 도움을 받으세요.",
    "개인정보 보호 및 문의",
    "AI에 신분증, 의료 기록 또는 민감한 정보를 입력하지 마세요. 데이터 처리 정보는 개인정보 처리방침을 확인하세요. 의견은 youeshopent@gmail.com으로 보내 주세요.",
    "편집 원칙 및 참고 자료",
    "검증 가능한 공중보건 자료를 참고하고 자체 연습 및 가상임을 명시한 예시를 제공합니다. 근거 없는 의학적 효과를 주장하지 않습니다.",
    "수정 및 유지 관리",
    "오래된 정보나 확인할 수 없는 내용은 페이지 링크와 설명을 함께 알려 주세요. 게시자는 적절히 확인하고 수정할 수 있습니다. 검토자 이름이나 자격을 꾸며내지 않습니다.",
    "콘텐츠 한계",
    "글은 일반 교육 자료이며 모든 글이 임상 검토를 받았다는 뜻은 아닙니다. 진단, 치료 또는 응급 상황은 자격을 갖춘 전문가나 지역 응급 서비스에 문의하세요."
  ],
  "th": [
    "เกี่ยวกับ DeepCalm AI",
    "DeepCalm AI เป็นเว็บไซต์ข้อมูลเพื่อการเรียนรู้และเครื่องมือช่วยตนเองสำหรับกิจวัตรการนอนหลับและสุขภาวะทางอารมณ์ในชีวิตประจำวัน",
    "สิ่งที่ใช้ได้",
    "เลือกกิจกรรมผ่อนคลายก่อนนอน การประมาณเวลานอน บันทึกอารมณ์ บทความเพื่อการเรียนรู้ หรือเครื่องมือสนทนา AI ตามความต้องการ ไม่จำเป็นต้องทำทุกกิจกรรม",
    "ข้อจำกัดของบริการ",
    "บทความและการสนทนา AI ไม่ใช่การวินิจฉัย การรักษา หรือการปรึกษาผู้เชี่ยวชาญ AI อาจผิดพลาดได้ หากปัญหายังคงอยู่ควรขอความช่วยเหลือจากผู้เชี่ยวชาญที่มีคุณสมบัติเหมาะสม",
    "ความเป็นส่วนตัวและการติดต่อ",
    "อย่ากรอกเอกสารประจำตัว เวชระเบียน หรือข้อมูลอ่อนไหวใน AI อ่านนโยบายความเป็นส่วนตัวเกี่ยวกับการจัดการข้อมูล ส่งข้อเสนอแนะที่ youeshopent@gmail.com",
    "แนวทางบรรณาธิการและแหล่งอ้างอิง",
    "ใช้ข้อมูลสาธารณสุขที่ตรวจสอบได้เป็นแหล่งอ้างอิง พร้อมแบบฝึกหัดต้นฉบับและตัวอย่างสมมติที่ระบุชัดเจน ไม่กล่าวอ้างผลทางการแพทย์ที่ไม่มีหลักฐาน",
    "การแก้ไขและดูแลเนื้อหา",
    "แจ้งข้อมูลล้าสมัยหรือข้อความที่ตรวจสอบไม่ได้พร้อมลิงก์และคำอธิบาย ผู้เผยแพร่สามารถตรวจสอบและแก้ไขตามสมควร ไม่สร้างชื่อผู้ตรวจทานหรือคุณสมบัติขึ้นเอง",
    "ขอบเขตเนื้อหา",
    "บทความเป็นข้อมูลทั่วไป ไม่ได้หมายความว่าทุกบทความผ่านการตรวจทานทางคลินิก หากต้องการวินิจฉัย รักษา หรือเกิดเหตุฉุกเฉิน โปรดติดต่อผู้เชี่ยวชาญหรือบริการฉุกเฉินในพื้นที่"
  ],
  "es": [
    "Acerca de DeepCalm AI",
    "DeepCalm AI ofrece información educativa y herramientas de autoayuda para las rutinas de sueño y el bienestar emocional cotidiano.",
    "Qué puedes usar",
    "Explora actividades de relajación antes de dormir, estimaciones de horarios, diarios emocionales, artículos educativos y una herramienta de conversación con IA. Elige según tus necesidades; no hace falta hacer todo.",
    "Límites del servicio",
    "Los artículos y conversaciones con IA no son diagnóstico clínico, tratamiento ni asesoramiento profesional. La IA puede equivocarse. Si las dificultades persisten, busca ayuda de profesionales cualificados.",
    "Privacidad y contacto",
    "No introduzcas documentos de identidad, historias clínicas u otros datos sensibles en la IA. Consulta la política de privacidad sobre el tratamiento de datos. Envía comentarios a youeshopent@gmail.com.",
    "Criterios editoriales y referencias",
    "Utiliza información de salud pública verificable como referencia y ofrece ejercicios originales y ejemplos ficticios claramente identificados. Evita afirmaciones médicas no respaldadas.",
    "Correcciones y mantenimiento",
    "Informa de datos obsoletos o afirmaciones no verificables con el enlace y una explicación. El editor podrá revisarlos y corregirlos según corresponda. No inventamos nombres ni credenciales de revisores.",
    "Límites del contenido",
    "Los artículos son información educativa general, no una afirmación de que todos hayan sido revisados clínicamente. Para diagnóstico, tratamiento o emergencias, contacta con profesionales cualificados o los servicios de emergencia locales."
  ]
}
