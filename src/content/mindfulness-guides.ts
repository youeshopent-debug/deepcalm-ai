import type { TopicContent } from './topics'

export const mindfulnessGuides: Record<string, Record<'zh' | 'en', TopicContent>> = {
  journaling: {
    zh: {
      science: '情绪日记用来回顾某个时刻：发生了什么、你当时有什么感受、接下来可以做什么。先写可观察的事实，再补上自己的感受或猜测，复盘时比较容易看出两者的区别。\n有关写作干预的综述纳入了多种练习和人群。部分研究发现有帮助，结果和做法差异较大。可以把写日记当成自我观察的方法，不必把它当作治疗，也没有必要勉强写让自己难受的经历。',
      fitnessGuide: '## 三行起步模板\n1. 发生了什么？写一句像摄像机拍到的事实。\n2. 有什么感受？选一两个词，可加上自己定义的 0–10 分强度。\n3. 下一步是什么？写一个明天可以做的小动作。\n## 填写示例\n事实：我发了报价，下午五点还没收到回复。感受：担心，6/10。下一步：明天下午发一次简短跟进，今晚先记下待办。\n## 七天后怎么回看\n圈出反复出现的情境，再看哪些行动之后自己觉得好一点。把观察写成「我注意到」，留意睡眠、工作量等同期变化，避免把一次巧合当成规律。',
      faqItems: [
        { q: '今天不知道写什么怎么办？', a: '从一件发生过的小事开始。只写事实和一种感受也可以。' },
        { q: '写完更难受怎么办？', a: '先暂停。可以改记当下看到或听到的东西，或与信任的人聊聊。持续影响日常时，可寻求专业支持。' },
      ],
    },
    en: {
      science: 'A mood journal helps you review a specific moment: what happened, how you felt, and what you could do next. Write the observable event first and record your interpretation separately so you can tell them apart when you look back.\nA review of journaling interventions found some promising results across different writing methods and populations. The studies varied considerably. You can use the journal for reflection without treating it as therapy or making yourself revisit an upsetting event.',
      fitnessGuide: '## A three-line template\n1. What happened? Write one sentence describing what someone could have observed.\n2. What did you feel? Name one or two emotions and, optionally, rate the intensity on a scale from 0 to 10.\n3. What next? Pick one small action you can actually take.\n## Worked example\nEvent: I sent a quote and had no reply by 5 p.m. Feeling: worried, 6/10. Next step: send one brief follow-up tomorrow afternoon and write it on my task list now.\n## Review after a week\nMark recurring situations and note which actions seemed to help. Consider what else changed, such as your sleep or workload, before drawing conclusions.',
      faqItems: [
        { q: 'What if I have nothing to write?', a: 'Start with one small event. The event and one feeling are enough for a first entry.' },
        { q: 'What if writing makes me feel worse?', a: 'Pause. Try describing what you can see or hear, or talk to someone you trust. If distress keeps interfering with daily life, consider professional support.' },
      ],
    },
  },
  meditation: {
    zh: {
      science: '这篇练习的是专注型冥想：先选一个能反复回到的注意对象，例如自然呼吸、附近的声音或脚掌触地的感觉。走神时发现它，然后重新回到对象，便完成了一次练习。\n研究涉及多种冥想方法，结果因人群、方法和练习时间而异。一次短练习可以帮你熟悉步骤，无需用当下是否平静来打分。',
      fitnessGuide: '## 开会前的一分钟练习\n1. 坐稳，眼睛闭上或自然看着桌面，选一个固定的声音。\n2. 听见声音，留意它何时变响或变轻。发现自己开始预演会议时，可以在心里轻声标记「在想」。\n3. 把注意力放回声音。计时结束后，写下开会前要做的一件事。\n## 怎么调整\n安静的房间可以用脚掌触地作为注意对象。若注意呼吸让你不自在，可以用睁眼听声的版本。',
      faqItems: [
        { q: '一直走神，还有练习到吗？', a: '有。察觉走神并重新选择注意对象，就是这次练习要做的事。' },
        { q: '一定要跟着语音或呼吸节拍吗？', a: '不用。简单计时也可以，呼吸保持自然。' },
      ],
    },
    en: {
      science: 'This guide uses focused-attention meditation. Choose one thing you can return to, such as the sound of a fan or the feel of your feet on the floor. Noticing a distraction and returning to that anchor is one repetition of the exercise.\nMeditation research covers many methods, and findings depend on the people, technique and duration studied. A short session is an opportunity to learn the steps. You do not have to judge the session by how calm you feel afterward.',
      fitnessGuide: '## A minute before a meeting\n1. Sit comfortably with your eyes open or closed and pick a steady sound.\n2. Listen as the sound gets louder or softer. When you notice yourself rehearsing the meeting, quietly label it “thinking.”\n3. Return to the sound. When the minute ends, name one thing you need to do before the meeting.\n## Adapt the exercise\nIn a quiet room, use the contact between your feet and the floor. If focusing on your breathing feels uncomfortable, keep your eyes open and use an external sound.',
      faqItems: [
        { q: 'Does it count if my mind keeps wandering?', a: 'Yes. The exercise is to notice when your attention wandered and choose to return it.' },
        { q: 'Do I need a recording or a breathing rhythm?', a: 'A simple timer works. You can let your breathing continue at its normal pace.' },
      ],
    },
  },
  'body-scan': {
    zh: {
      science: '身体扫描是一种把注意力从一个身体部位移到另一个部位的练习。与把注意力放在同一个对象的练习相比，身体扫描的任务是逐段观察，例如分辨脚跟的压力和袜口的触感。某处感觉不明显，可以直接移到下一处。\n身体扫描常见于正念课程。练习时可自行调整停留时间，略过疼痛或令人不适的部位。',
      fitnessGuide: '## 坐姿两分钟路线\n1. 前 30 秒观察双脚：感受鞋底、地板或脚跟的接触。\n2. 接下来 30 秒观察膝盖到大腿：感受椅面承重和衣料接触。\n3. 再用 30 秒观察手：手指温度、手掌重量，或有没有握拳。\n4. 最后 30 秒观察肩颈：留意两侧感觉是否不同，然后看回面前。\n## 强度太高时\n把眼睛睁开，可以只扫描双脚和双手。若仍不舒服，结束这次练习，注意房间里的声音或颜色。',
      faqItems: [
        { q: '某个部位完全没有感觉怎么办？', a: '简单记下「没有明显感觉」，然后移到下一处。' },
        { q: '需要把肌肉绷紧再松开吗？', a: '这个练习只观察感觉。主动收紧再放松肌肉属于另一种练习。' },
      ],
    },
    en: {
      science: 'A body scan moves your attention from one area to another. Instead of returning to a single anchor, you notice one part at a time. Pressure under your heel and the feel of a sock against your ankle are examples. If an area feels neutral, you can move on.\nBody scans are used in mindfulness programmes. You can choose how long to stay with each area and skip an area that is painful or uncomfortable to focus on.',
      fitnessGuide: '## A two-minute seated scan\n1. For 30 seconds, notice contact between your feet and your shoes or the floor.\n2. For 30 seconds, notice how your thighs rest on the seat and where clothing touches your legs.\n3. For 30 seconds, notice your hands. Observe their temperature and weight, or whether your fingers are clenched.\n4. For the final 30 seconds, check whether your shoulders feel different on each side, then look up.\n## Make it easier\nKeep your eyes open and try only your feet and hands. If focusing inward still feels uncomfortable, stop and notice a sound or colour in the room.',
      faqItems: [
        { q: 'What if I feel nothing in one area?', a: 'Notice that nothing stands out, and move to the next part.' },
        { q: 'Should I tighten and release the muscles?', a: 'A body scan observes sensations. Tightening and releasing muscles is a separate exercise.' },
      ],
    },
  },
}
