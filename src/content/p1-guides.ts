import type { Locale } from "@/types"

type Copy = readonly [string,string,string,string,string]
export const p1GuideSources = {
  "self-esteem": [
    "NHS",
    "https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/",
    "library/journaling#tonight"
  ],
  "impostor-syndrome": [
    "NHS",
    "https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/",
    "library/journaling#tonight"
  ],
  "perfectionism": [
    "NIH",
    "https://www.nih.gov/health-information/your-healthiest-self-wellness-toolkits/emotional-wellness-toolkit",
    "library/journaling#tonight"
  ],
  "body-image": [
    "NHS",
    "https://www.nhs.uk/mental-health/conditions/body-dysmorphia/",
    "support"
  ],
  "comparison": [
    "NHS",
    "https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/",
    "library/journaling#tonight"
  ],
  "self-compassion": [
    "NIH",
    "https://www.nih.gov/health-information/your-healthiest-self-wellness-toolkits/emotional-wellness-toolkit",
    "library/journaling#tonight"
  ],
  "purpose": [
    "WHO",
    "https://www.who.int/publications/i/item/9789240003927",
    "library/journaling#tonight"
  ],
  "career-change": [
    "WHO",
    "https://www.who.int/publications/i/item/9789240003927",
    "library/journaling#tonight"
  ],
  "quarter-life-crisis": [
    "WHO",
    "https://www.who.int/publications/i/item/9789240003927",
    "library/journaling#tonight"
  ],
  "midlife-crisis": [
    "NIH",
    "https://www.nih.gov/health-information/your-healthiest-self-wellness-toolkits/emotional-wellness-toolkit",
    "library/journaling#tonight"
  ],
  "cultural-identity": [
    "NIH",
    "https://www.nih.gov/health-information/your-healthiest-self-wellness-toolkits/social-wellness-toolkit",
    "support"
  ],
  "meditation": [
    "NIH / NCCIH",
    "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety",
    "wind-down"
  ],
  "body-scan": [
    "NIH / NCCIH",
    "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety",
    "wind-down"
  ],
  "breathwork": [
    "NHS",
    "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
    "wind-down"
  ],
  "neural_meditation": [
    "NIH / NCCIH",
    "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety",
    "wind-down"
  ],
  "polyvagal_emotion": [
    "Grossman (2023), Biological Psychology",
    "https://pubmed.ncbi.nlm.nih.gov/37230290/",
    "library/journaling#tonight"
  ]
} as const
export const p1GuideCopy = {
  "zh": {
    "self-esteem": [
      "自我评价：用事实替代一刀切的结论",
      "一次失误不代表一个人的全部能力。把具体行为和对自己的整体评价分开，有助于决定下一步。",
      "写下一个批评自己的句子，用可核实的事实改写，再补充一个能够调整的行动。",
      "把「我什么都做不好」改成「今天漏了一项交付；以前完成过类似任务，下次可以在提交前按清单检查」。",
      "不必强迫自己乐观。持续的低落、自我否定或生活受影响时，可以向合格的专业人员求助。"
    ],
    "impostor-syndrome": [
      "冒名顶替感：复盘一次真实的工作成果",
      "有时得到认可反而担心自己不够资格。这种感受不能单独用来判断真实能力。",
      "记录一件完成的任务、你直接做出的贡献，以及仍然需要学习的部分。向信任的同事询问具体反馈。",
      "交付了一个网页：你完成布局和测试，队友负责素材。下一次可以请队友反馈手机端表现，而不是把成果归为纯粹运气。",
      "客观反馈不等于证明你必须完美；如果担忧持续干扰生活或工作，考虑获得支持。"
    ],
    "perfectionism": [
      "完美主义：在开始前写明交付标准",
      "如果每次改动都没有结束条件，任务可能占用原本留给休息或其他责任的时间。",
      "定义任务必须满足的三项要求、一次检查时间以及哪些调整可以留到以后。先做可使用的版本。",
      "做演示文稿时，先保证数据一致、标题易读、文件可打开。最后检查一次；颜色微调留给下一轮。",
      "交付标准不能替代安全或专业规范；若反复检查已明显影响生活，考虑专业支持。"
    ],
    "body-image": [
      "身体形象：把关注点放回想做的事情",
      "对外貌的担忧有时会占据原本想参加活动的注意力。单独的担忧不是诊断。",
      "想一项活动中与外貌无关的价值，并决定如何参与。可以为拍照或公开分享设定个人界限。",
      "朋友聚餐时，目标可以是认真了解近况，而不是检查每张照片；不希望被上传照片可以提前告诉朋友。",
      "若外貌担忧持续占用大量时间、改变进食或妨碍日常生活，建议寻求合格专业人员的帮助。"
    ],
    "comparison": [
      "比较：区分看见的事实和补上的猜测",
      "别人的一个成果并不展示对方完整的处境、资源和困难。",
      "把纸分成两栏：实际看到什么、由此猜测了什么。选一件与你自己的目标相关且能完成的行动。",
      "看到别人的新项目上线是事实；认为自己永远落后是推断。今天可以先完成自己的一个页面或联系一位客户。",
      "如果浏览某类内容反复让你难受，可以调整接触方式；持续低落时可向专业人员求助。"
    ],
    "self-compassion": [
      "自我关怀不是放弃责任",
      "承认自己遇到了困难和承担责任并不冲突。严厉的人格评价往往不能说明具体该怎么改。",
      "写下事情的事实、你愿意承担的部分、下一次可以做的动作。用你会对朋友说的语气表达。",
      "忘记回复一封邮件后，可以补回消息并设置提醒，而不是反复告诉自己没有价值。",
      "自我关怀不是忽略对他人的影响，也不能替代必要的照护与治疗。"
    ],
    "purpose": [
      "寻找方向：先试一个符合价值观的小行动",
      "人生方向未必来自一次重大的决定。你可以观察什么事情愿意持续做、又不违背当前责任。",
      "选一个重视的价值，例如帮助、学习或稳定，并为这一周安排一个具体、可持续的小行动。",
      "如果重视教别人技能，周六花二十分钟帮助朋友理解一个工具，过后记下想继续做的部分。",
      "若长时间失去兴趣或难以处理日常事务，可以寻求专业支持，而不是逼自己立即找到答案。"
    ],
    "career-change": [
      "想换工作？先测试具体的变化",
      "不喜欢一份工作可能来自任务性质、时间安排或管理方式，并不一定需要马上辞职。",
      "记录最想减少和增加的两类工作，再写一条不可妥协的限制。用小项目或实际访谈验证下一步。",
      "希望做技术工作却无法承担收入下降，可以先做一个周末样板，询问从业者日常，再决定培训计划。",
      "不要只根据一个练习做不可逆决定。压力已影响生活时，除了职业规划也要获得适当支持。"
    ],
    "quarter-life-crisis": [
      "二十多岁的不确定感：把选择拆开比较",
      "生活方向不清楚时，工作、家庭和经济压力可能混在一起。你不必同时解决所有问题。",
      "列出目前最紧迫的责任、可探索的选项和一个暂时不需要决定的问题。给探索设小期限。",
      "本月先稳定账单和工作，安排一次行业访谈；暂时不决定五年后一定住在哪里。",
      "若压力持续影响睡眠、吃饭或日常活动，可以向专业人员寻求帮助。"
    ],
    "midlife-crisis": [
      "中年变化：为责任和个人时间分别留位",
      "年龄变化、家庭责任和工作转变可能同时出现。先分清需要立即应对的事项和可以慢慢探索的方向。",
      "写出本周的三项责任、可以求助的人，以及一件你希望保留的个人活动。安排具体时段。",
      "照顾家人和工作占满一周时，可以先请可信的人协助一次接送，把半小时散步留在日历里。",
      "如果同时有持续的低落或明显生活困难，请寻求合格专业人员的帮助。"
    ],
    "cultural-identity": [
      "多文化生活：你不需要选择唯一的自己",
      "家庭语言、习俗与外界对你的理解可能不同。拥有多种文化经验并不要求你抹去其中一部分。",
      "写下一个想保留的习惯、一种愿意探索的习惯，以及一个让你感到被尊重的社交环境。",
      "可以在家使用熟悉的语言，在工作使用另一种语言，并向朋友说明某个节日对你的意义。",
      "如果遭遇歧视、威胁或排斥，优先安全并争取可靠支持，不必靠迎合解决问题。"
    ],
    "meditation": [
      "冥想练习：注意走神，再温和地回来",
      "目标不是让大脑完全没有想法。发现注意力变化，本身就是练习的一部分。",
      "找一个舒服的姿势，选择身边的声音作为注意点。试一分钟；走神时不作评价，再回到声音。",
      "想到还没完成的购物清单，可以在心里说「在计划」，再聆听风扇或其他舒服的声音。",
      "练习让你更紧张或不适就停止。冥想不能代替治疗或专业支持。"
    ],
    "body-scan": [
      "身体扫描：不必强迫自己放松",
      "身体扫描是逐处注意感觉，而不是要求身体必须出现某种状态。",
      "从比较中性的部位开始，例如脚底。留意接触、温度或没有明显感觉，再转到手掌。",
      "肩膀紧绷时只在心里记下「紧」，不要求肌肉立刻松开。任何不舒服的部位都可以跳过。",
      "不适加重时睁眼、把注意力移到周围并停止。新的或持续的疼痛需要适当医疗评估。"
    ],
    "breathwork": [
      "轻柔呼吸：舒服比计数重要",
      "短暂停顿时可以留意自然的呼吸。不需要用力深吸、严格计数或憋气。",
      "坐稳或站稳，让呼吸保持自然。注意几次普通的吸气和呼气，感觉不舒服就结束。",
      "准备拨打一个紧张的电话时，把双脚踩在地上，注意一次自然的吸气和呼气。计数不舒服就不计。",
      "出现头晕或呼吸困难请停止；新的或严重的呼吸困难需要医疗帮助，而不是练习。"
    ],
    "neural_meditation": [
      "冥想与大脑：如何读懂研究中的不同结果",
      "研究可能测量注意力、主观体验或大脑影像。它们不是同一类结果，不能据其中一个预测每个人的体验。",
      "读到脑部变化的主张时，查看研究比较了谁、持续多久、实际测量了什么，以及是否报告日常功能。",
      "某种影像差异并不能自动证明睡眠改善或治疗需求下降，这些结果需要单独研究。",
      "冥想并非医疗替代品；如果练习造成困扰，请停止并视情况寻求专业支持。"
    ],
    "polyvagal_emotion": [
      "多迷走神经理论：把假说和日常观察分开",
      "该理论尝试解释自主神经系统与社会、情绪反应的关系，其若干基础命题在研究中受到挑战。通俗的状态标签不足以识别身体正在发生的机制。",
      "与其根据标签判断神经状态，不如记录情境、感受和实际需要，例如休息、环境变化或与可信任的人沟通。",
      "会议后沉默可能与疲倦、担忧、环境或多种原因有关；先问自己有什么需要，而不是断定某条神经处于特定状态。",
      "这不是诊断工具，也不建议根据理论改变医疗安排。持续或严重的身体、情绪症状应由专业人员评估。"
    ]
  },
  "en": {
    "meditation": [
      "Meditation: notice distraction and return gently",
      "Meditation does not require an empty mind. Noticing that attention has moved is part of the practice.",
      "Choose a comfortable position and a nearby sound. Try for a minute; when your thoughts drift, return to the sound without judging yourself.",
      "If you remember a shopping list, briefly notice that you are planning, then listen again to a fan or another comfortable sound.",
      "Stop if practice increases distress. Meditation is not a substitute for treatment or professional care."
    ],
    "body-scan": [
      "Body scan: notice sensations without forcing a change",
      "This is a way to attend to one area of the body at a time, without requiring a specific sensation or relaxation.",
      "Start with a neutral area such as the soles of your feet. Notice contact, temperature or no clear sensation before moving to your hands.",
      "If a shoulder feels tense, simply note tension. Skip any area that feels uncomfortable rather than trying to make it relax.",
      "Stop and look around the room if sensations become distressing. New or persistent pain deserves appropriate medical assessment."
    ],
    "polyvagal_emotion": [
      "Polyvagal theory: distinguish a hypothesis from an observation",
      "The theory proposes links between autonomic regulation and social or emotional responses. Some of its foundational premises have been challenged in research. Popular state labels do not establish what is happening in your nervous system.",
      "Instead of assigning yourself a neural state, note the situation, sensations and immediate needs, such as rest, a change of setting or contact with someone you trust.",
      "Silence after a meeting could reflect tiredness, worry, the setting or several other factors. Ask what you need before assigning a biological explanation.",
      "This is not a diagnostic tool. Do not change medical care based on these labels. Persistent or severe symptoms deserve professional assessment."
    ]
  },
  "ms": {
    "polyvagal_emotion": [
      "Teori polivagal: bezakan hipotesis daripada pemerhatian",
      "Teori ini mencadangkan kaitan antara kawalan autonomi dengan respons sosial dan emosi. Beberapa asas teorinya telah dipersoalkan dalam kajian. Label popular tidak dapat menentukan keadaan sistem saraf anda.",
      "Catat situasi, sensasi dan keperluan segera seperti rehat, perubahan suasana atau bercakap dengan seseorang yang dipercayai.",
      "Berdiam diri selepas mesyuarat mungkin berkaitan dengan keletihan, kebimbangan atau pelbagai faktor lain. Tanya apa yang diperlukan sebelum menetapkan penjelasan biologi.",
      "Ini bukan alat diagnosis. Jangan ubah rawatan berdasarkan label ini; bincangkan gejala berterusan atau serius dengan profesional kesihatan."
    ]
  },
  "ja": {
    "polyvagal_emotion": [
      "ポリヴェーガル理論：仮説と日常の観察を区別する",
      "この理論は自律神経と社会的・感情的な反応の関係を説明する仮説です。基本的な前提の一部には研究上の異論があります。一般向けの状態ラベルだけで神経の働きを判断できません。",
      "状況、体の感覚、休息や環境の変化など今必要なことを記録しましょう。",
      "会議の後に黙っているのは疲れや心配など複数の理由が考えられます。生物学的な説明を決めつける前に、自分に必要なことを考えます。",
      "診断のための方法ではありません。治療を変更せず、続く症状や強い症状は医療専門家に相談してください。"
    ]
  },
  "ko": {
    "polyvagal_emotion": [
      "다미주 신경 이론: 가설과 관찰을 구분하기",
      "이 이론은 자율신경 조절과 사회적·정서적 반응의 관계를 설명하는 가설입니다. 일부 기본 전제는 연구에서 논쟁의 대상입니다. 대중적인 상태 이름만으로 신경계의 상태를 판단할 수 없습니다.",
      "상황과 느낌, 휴식이나 환경 변화처럼 지금 필요한 것을 기록해 보세요.",
      "회의 뒤 말이 없어지는 것은 피로, 걱정 또는 환경 등 여러 이유 때문일 수 있습니다. 생물학적 원인을 단정하기보다 필요한 것을 먼저 살펴보세요.",
      "진단 도구가 아닙니다. 이러한 이름에 따라 치료를 바꾸지 말고, 지속적이거나 심한 증상은 전문가에게 상담하세요."
    ]
  },
  "th": {
    "polyvagal_emotion": [
      "ทฤษฎีโพลีเวกัล: แยกสมมติฐานออกจากสิ่งที่สังเกต",
      "ทฤษฎีนี้เสนอความเชื่อมโยงระหว่างระบบประสาทอัตโนมัติกับการตอบสนองทางสังคมและอารมณ์ ข้อสมมติพื้นฐานบางข้อมีข้อโต้แย้งทางวิชาการ ป้ายชื่อทั่วไปไม่สามารถระบุสภาวะของระบบประสาทได้",
      "ลองจดสถานการณ์ ความรู้สึก และสิ่งที่ต้องการในตอนนี้ เช่น พัก เปลี่ยนบรรยากาศ หรือคุยกับคนที่ไว้ใจ",
      "การเงียบหลังประชุมอาจมีหลายสาเหตุ เช่น ความเหนื่อยหรือความกังวล ลองถามตัวเองว่าต้องการอะไร ก่อนสรุปสาเหตุทางชีววิทยา",
      "ไม่ใช่เครื่องมือวินิจฉัย ไม่ควรเปลี่ยนการรักษาจากป้ายชื่อเหล่านี้ อาการที่ต่อเนื่องหรือรุนแรงควรปรึกษาผู้เชี่ยวชาญ"
    ]
  },
  "es": {
    "polyvagal_emotion": [
      "Teoría polivagal: distingue las hipótesis de las observaciones",
      "La teoría propone vínculos entre la regulación autónoma y las respuestas sociales y emocionales. Algunos de sus supuestos fundamentales han sido cuestionados en la investigación. Las etiquetas populares no identifican el estado de tu sistema nervioso.",
      "Anota el contexto, las sensaciones y una necesidad inmediata, como descansar, cambiar de entorno o hablar con alguien de confianza.",
      "Guardar silencio tras una reunión puede deberse al cansancio, a una preocupación o a otros factores. Pregúntate qué necesitas antes de atribuirle una explicación biológica.",
      "No es una herramienta diagnóstica. No cambies tu atención médica por estas etiquetas y consulta a un profesional por síntomas persistentes o graves."
    ]
  }
} satisfies Partial<Record<Locale, Partial<Record<keyof typeof p1GuideSources, Copy>>>>
