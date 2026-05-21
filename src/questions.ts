import { Question, Dimension, DimensionDetail } from './types';

export const QUESTIONS: Question[] = [
  // ================= 外向性 Extraversion (E) =================
  { id: 1, text: '喜欢在人群聚集的场所逗留。', dimension: 'E', isReverse: false },
  { id: 2, text: '很容易交到新朋友。', dimension: 'E', isReverse: false },
  { id: 3, text: '常常觉得自己精力充沛。', dimension: 'E', isReverse: false },
  { id: 4, text: '喜欢让自己处于忙碌和兴奋的状态中。', dimension: 'E', isReverse: false },
  { id: 5, text: '认为自己是一个热情、开朗的人。', dimension: 'E', isReverse: false },
  { id: 6, text: '能够轻松地带头组织一个群体活动。', dimension: 'E', isReverse: false },
  { id: 7, text: '在社交场合，我通常倾向于保持安静。', dimension: 'E', isReverse: true },
  { id: 8, text: '避开拥挤和喧闹的地方。', dimension: 'E', isReverse: true },
  { id: 9, text: '我更喜欢独自一人而不是和他人待在一起。', dimension: 'E', isReverse: true },
  { id: 10, text: '常常觉得很难开口和陌生人搭话。', dimension: 'E', isReverse: true },
  { id: 11, text: '在群体中，我乐意让自己当一个倾听者而不是发言者。', dimension: 'E', isReverse: true },
  { id: 12, text: '生活中我很少去追求强烈的刺激和冒险。', dimension: 'E', isReverse: true },

  // ================= 宜人性 Agreeableness (A) =================
  { id: 13, text: '倾向于相信别人大部分都是善良、诚实的。', dimension: 'A', isReverse: false },
  { id: 14, text: '乐意抽出时间去帮助需要帮助的人。', dimension: 'A', isReverse: false },
  { id: 15, text: '在和他人发生意见分歧时，我更倾向于妥协和让步。', dimension: 'A', isReverse: false },
  { id: 16, text: '能够真诚地赞美别人，而不是挑刺。', dimension: 'A', isReverse: false },
  { id: 17, text: '对身边遭受不幸的人抱有强烈的同情心。', dimension: 'A', isReverse: false },
  { id: 18, text: '认为大多数人都是值得信赖的。', dimension: 'A', isReverse: false },
  { id: 19, text: '有时为了达到自己的目的，我会选择不完全说真话。', dimension: 'A', isReverse: true },
  { id: 20, text: '觉得大部分人之所以帮别人，都有他们自私的目的。', dimension: 'A', isReverse: true },
  { id: 21, text: '我常常觉得身边的一些人不如我。', dimension: 'A', isReverse: true },
  { id: 22, text: '容易对伤害过我的人怀恨在心。', dimension: 'A', isReverse: true },
  { id: 23, text: '我觉得没必要把别人的感受看得比自己还重要。', dimension: 'A', isReverse: true },
  { id: 24, text: '常常直言不讳，即使这可能会伤害到别人的面子。', dimension: 'A', isReverse: true },

  // ================= 尽责性 Conscientiousness (C) =================
  { id: 25, text: '做事井井有条，喜欢把物品放在固定的位置。', dimension: 'C', isReverse: false },
  { id: 26, text: '只要做出了承诺，我就一定会努力去兑现。', dimension: 'C', isReverse: false },
  { id: 27, text: '总是追求高标准，做事情力求完美。', dimension: 'C', isReverse: false },
  { id: 28, text: '在开始做一件事之前，通常会做详细的计划。', dimension: 'C', isReverse: false },
  { id: 29, text: '具有很强的自律性，能抵制眼前的诱惑去完成长远目标。', dimension: 'C', isReverse: false },
  { id: 30, text: '别人认为我是一个非常靠谱、值得信赖的人。', dimension: 'C', isReverse: false },
  { id: 31, text: '常常把今天该做的事情拖延到明天。', dimension: 'C', isReverse: true },
  { id: 32, text: '做事情有时比较随性，不太注重细节和规则。', dimension: 'C', isReverse: true },
  { id: 33, text: '到了截止日期（Deadline）临近时，我才会开始着急。', dimension: 'C', isReverse: true },
  { id: 34, text: '经常因为粗心大意而在工作中出错。', dimension: 'C', isReverse: true },
  { id: 35, text: '如果一件事情太复杂或太枯燥，我很容易半途而废。', dimension: 'C', isReverse: true },
  { id: 36, text: '我的生活空间（如书桌、房间）常常显得比较凌乱。', dimension: 'C', isReverse: true },

  // ================= 神经质 Neuroticism (N) =================
  { id: 37, text: '经常会无缘无故地感到焦虑和心神不宁。', dimension: 'N', isReverse: false },
  { id: 38, text: '遇到一点点挫折或不顺心，就会让我郁闷很久。', dimension: 'N', isReverse: false },
  { id: 39, text: '在面临重大压力时，我很容易陷入慌乱或崩溃。', dimension: 'N', isReverse: false },
  { id: 40, text: '情绪起伏比较大，上一秒可能很开心，下一秒就跌入低谷。', dimension: 'N', isReverse: false },
  { id: 41, text: '常常会过分在意别人对我的评价和看法。', dimension: 'N', isReverse: false },
  { id: 42, text: '在公众面前发言或表现时，会感到极度紧张和自卑。', dimension: 'N', isReverse: false },
  { id: 43, text: '即使在紧急情况下，我也能保持冷静和理智。', dimension: 'N', isReverse: true },
  { id: 44, text: '很少会因为过去做错的事情而长时间自责。', dimension: 'N', isReverse: true },
  { id: 45, text: '认为自己是一个心理承受能力很强的人。', dimension: 'N', isReverse: true },
  { id: 46, text: '很少感到无端的沮丧、悲伤或抑郁。', dimension: 'N', isReverse: true },
  { id: 47, text: '哪怕生活充满不确定性，我也能坦然面对、不瞎操心。', dimension: 'N', isReverse: true },
  { id: 48, text: '能够很好地控制自己的脾气和冲动。', dimension: 'N', isReverse: true },

  // ================= 开放性 Openness (O) =================
  { id: 49, text: '经常被诗歌、画作、音乐或大自然的美深深打动。', dimension: 'O', isReverse: false },
  { id: 50, text: '拥有丰富的想象力，常常沉浸在自己的幻想世界中。', dimension: 'O', isReverse: false },
  { id: 51, text: '喜欢尝试新鲜事物（如去没去过的地方、品尝没吃过的内容）。', dimension: 'O', isReverse: false },
  { id: 52, text: '对哲学、宇宙、意识等抽象宏大的话题充满好奇心。', dimension: 'O', isReverse: false },
  { id: 53, text: '乐于接触和包容那些颠覆传统、与众不同的思想和价值观。', dimension: 'O', isReverse: false },
  { id: 54, text: '解决问题时，更喜欢寻找一些打破常规的新方法。', dimension: 'O', isReverse: false },
  { id: 55, text: '对艺术品、博物馆或音乐会没有太大的兴趣。', dimension: 'O', isReverse: true },
  { id: 56, text: '更习惯按照既定的、熟悉的工作流程和生活规律来做事。', dimension: 'O', isReverse: true },
  { id: 57, text: '觉得谈论过于高深或抽象的理论话题很无聊、不切实际。', dimension: 'O', isReverse: true },
  { id: 58, text: '在思想上相对保守，更认同传统的伦理观念。', dimension: 'O', isReverse: true },
  { id: 59, text: '相比于创新，我更喜欢稳妥、保险的现成方案。', dimension: 'O', isReverse: true },
  { id: 60, text: '很少花时间去思考或研究那些离自己生活很遥远的事物。', dimension: 'O', isReverse: true }
];

export const DIMENSION_LABELS: Record<Dimension, string> = {
  E: '外向性 (Extraversion)',
  A: '宜人性 (Agreeableness)',
  C: '尽责性 (Conscientiousness)',
  N: '神经质 / 情绪不稳定性 (Neuroticism)',
  O: '开放性 (Openness to Experience)'
};

export const DIMENSION_DETAILS: Record<Dimension, DimensionDetail> = {
  E: {
    code: 'E',
    name: '外向性',
    englishName: 'Extraversion',
    subTraits: ['社交热度', '乐群性', '断言性', '活跃度', '寻求刺激', '积极情绪'],
    description: '外向性反映了一个人获取外界能量的倾向，涉及社交互动的热情、活跃程度、口才、自信和对积极体验的追求。',
    lowTraits: {
      description: '内向、安静，更享受独处或少数密友的聚会。在人多拥挤的环境中容易消耗能量，通常深思熟虑、稳重且含蓄。',
      strengths: ['优秀的倾听者', '独立思考能力强', '做事稳健、不易受外界煽动或干扰', '在深度和专注的个人领域容易取得突破'],
      suggestions: ['可以尝试在需要表达或展示自己时进行适度的“刻意外交”', '在小组合作中发挥深度思考和细节把控优势']
    },
    mediumTraits: {
      description: '外向与内向适度平衡。既能享受与朋友聚会的欢快时光，也能在独处时感到平静自得。在社交需求和精力分配上较为弹性灵活。',
      strengths: ['社交自如，可静可动', '能根据不同场合自如流转角色', '适应力高，不易在人际交往中过度疲惫'],
      suggestions: ['根据当下的精力和情绪，有意识地安排社交和独处的比例', '在社交中不仅能融入，也能保持自省']
    },
    highTraits: {
      description: '极具活力、热情迷人，充满表达欲。热爱社交并在群体中常常充当活跃气氛的领导者，喜欢忙碌多变且充满新奇刺激的生活。',
      strengths: ['出众的社交与沟通技巧', '容易建立广泛的人脉网络', '乐观积极，常给团队注入能量', '在演讲、管理和公开场合中表现抢眼'],
      suggestions: ['注意给他人留出足够的表达和倾听空间', '合理管理精力，避免过度劳累和盲目追求外界刺激']
    }
  },
  A: {
    code: 'A',
    name: '宜人性',
    englishName: 'Agreeableness',
    subTraits: ['信任度', '坦诚度', '利他行为', '妥协让步', '谦逊谦虚', '同理移情'],
    description: '宜人性体现了一个人在人际交往中对待他人的宽厚、同理心、合作信任度与利他主义倾向。',
    lowTraits: {
      description: '行事理性务实，富有竞争精神。不易轻信他人，敢于直言和拒绝，坚守个人边界，重视自己的目标和利益。',
      strengths: ['客观理性，做事不拖泥带水', '敢于直接指出并批判问题所在', '竞争性强，适合需要硬性谈判和果断决策的岗位'],
      suggestions: ['在传达意见时，可试着包装一下用语以减少人际冲突', '多换位思考，理解他人对温度和情感的需求']
    },
    mediumTraits: {
      description: '人际态度柔韧。既乐于同他人合作和帮助别人，又能在涉及重大利益或原则问题时坚持原则，分寸感良好。',
      strengths: ['合作性与独立性并存', '能够平衡原则与通融', '为人平和，人际关系往往非常健康稳固'],
      suggestions: ['在重要的谈判或人际处理中，明确并写下自己的底线与期望', '在表达同情时保持理智的审视']
    },
    highTraits: {
      description: '高度富有利他心和同情心。真诚信任他人，追求和谐融洽的人际氛围，在面对冲突时擅长退让和妥协，深受信赖。',
      strengths: ['极强的团队协作和凝聚力', '天生充满包容心和亲和力', '是极佳的倾听者与情绪疏导者', '人际关系良好，不易结怨'],
      suggestions: ['学会设立边界，敢于说 “不” 以免被他人过度过度索取/道德绑架', '避免为了迎合他人而做违背客观事实的妥协']
    }
  },
  C: {
    code: 'C',
    name: '尽责性',
    englishName: 'Conscientiousness',
    subTraits: ['胜任感', '条理性', '尽职负责', '成就动机', '自律克己', '谨慎审慎'],
    description: '尽责性描述了一个人的自我控制、条理性、追求高标准完美、责任心以及对长期目标的坚持自律能力。',
    lowTraits: {
      description: '生性随性、自由，喜欢即兴发挥，不喜条条框框的条约限制。行事更重视当下的直觉体验而非刻板的长期规划。',
      strengths: ['极高的适应力与即兴创造力', '面对变化时心态轻松，抗沉没成本能力强', '不会给自己平添不必的气馁或完美主义焦虑'],
      suggestions: ['利用手机日历或提醒工具建立最基础的时间和 deadline 节点，防止严重跳票', '将庞大目标拆解为细小的可执行任务，避免半途而废']
    },
    mediumTraits: {
      description: '行事粗细有度。在关键、重要的学业或工作目标上能保持克己自律与有计划推进，而在非工作的生活领域则能放松保持随性。',
      strengths: ['工作时尽责高效，生活时懂得享受放松', '拥有健康的自我调节弹性，不易过度焦虑'],
      suggestions: ['在遇到庞大或极其枯竭周期的项目时，可刻意调高自己的尽职敏感度', '保持这种工作和生活的绝佳平衡']
    },
    highTraits: {
      description: '极具规则感、效率极高的实干家。做事井井有条、极度注重细节、信守诺言，能在压力下高标准地执行计划，并对自我期望深远。',
      strengths: ['极强的自律性与执行力，往往在专业领域表现极其可靠', '计划周全，能够预防并消解潜在风险', '高成就动机，做事一丝不苟，值得长久委以重任'],
      suggestions: ['警惕完美主义带来的过度焦虑或决策瘫痪，学会在“差不多好”的时候及时收舵', '在合作中，适当降低对不拘小节他人的苛刻要求']
    }
  },
  N: {
    code: 'N',
    name: '情绪不稳定性',
    englishName: 'Neuroticism',
    subTraits: ['焦虑感', '愤怒易激惹', '抑郁悲伤', '自我意识', '情绪冲动', '脆弱性'],
    description: '神经质反映了一个人在面对生活压力、负面事件或环境变迁时的情绪敏感度、起伏幅度以及心理承受力。得分高表示情绪较敏感起伏（情绪不稳定性高），得分低表示情绪沉稳理智（情绪稳定性高）。',
    lowTraits: {
      description: '情绪极为平稳、泰然自若。面对危急情况能够沉着冷静，不易产生无谓的焦虑、恐慌，复原力极强，对自我极有信心。',
      strengths: ['顶级的抗压和抗打击能力（情绪极为稳定）', '决策不易受情绪干扰，始终保持客观', '给周围人带来安全感、定力与信任度'],
      suggestions: ['警惕因自己过度泰然而忽视生活、学业或他人情绪发出的风险信号', '注意观察和体贴周围人因脆弱而产生的负面情绪需求']
    },
    mediumTraits: {
      description: '情绪敏感度适中。在日常普通琐事里能保持淡定从容，但在遇到重大的个人变故、高强度考核或持久挑战时会有波澜和焦虑。',
      strengths: ['情绪既能维持合理的稳定，又保持着对外界危险和细节的一定警觉'],
      suggestions: ['掌握有效的减压方法（运动、正念等），在压力激增时进行及时情绪释放', '多将精力从担忧转向具体事务的主动解决上']
    },
    highTraits: {
      description: '情绪极为丰富细腻，触觉敏锐。极易观察到环境和人际的微调，更容易受挫折影响，时常感受到忧伤、焦虑或人际评价的困扰。',
      strengths: ['对艺术、文学、音乐和情感有着超乎常人的灵敏体察和共鸣能力', '天生具备危机预警能力，能细微地洞察到被忽视的体验和问题'],
      suggestions: ['尝试通过写作、绘画、正念练习等健康渠道具象发泄自己的情绪积攒', '尝试将脑海中焦虑的“想法”与“事实真相”作区分，并在遇到严重崩溃时主动在心理老师和挚友处寻求疏导Support']
    }
  },
  O: {
    code: 'O',
    name: '开放性',
    englishName: 'Openness to Experience',
    subTraits: ['想象力', '艺术美感', '丰富情感', '行为创见', '求知欲', '价值观包容度'],
    description: '开放性指一个人对心智体验、探究未知事物、精神世界、艺术表达和打破传统生活常规的开明追求。',
    lowTraits: {
      description: '务实专注，习惯既定的、熟悉的生活与工作套路。在思想上相对保守稳定，更推崇传统价值观，做事遵循长久验证、保险的方式。',
      strengths: ['极高的现实落地操作与执行力', '生活节奏扎实，不易在虚幻、抽象的幻想中浪费大量心智', '稳定长久，最适合成为坚实的传承者'],
      suggestions: ['鼓励自己在面对突发局面时，试着不局限于原有的老经验，练习一两点微弱的试错小探索', '在多元小组探讨中保持开放性的倾听态']
    },
    mediumTraits: {
      description: '思想开明务实。既欣赏优秀的艺术和创新尝试，又能在现实生活中本分扎实，理性折中，对于空玄的事物能做出务实平衡。',
      strengths: ['能通高屋建瓴之妙处，又能守泥土砖瓦之稳健', '思维开阔的同时兼具杰出的现实生存、工作实操性'],
      suggestions: ['根据个人兴趣，去拓展一些小众的精神或者业余爱好，丰富人生厚度', '保持在创意和逻辑之间的桥梁作用']
    },
    highTraits: {
      description: '思想极其天马行空，求知欲和好奇心溢满。深切热爱艺术、哲学探求，对抽象思考、尖端课题和非常规生活极为渴望，崇尚打破沉疴。',
      strengths: ['卓越的创见、设计、突破思维及复杂逻辑思辨力', '审美直觉出类拔萃，乐于打破传统体制壁垒', '求学吸水和自学速度奇快，终身学习'],
      suggestions: ['注意将澎湃的想象力、设计愿景落地，并用强大的微细现实执行力去收尾它', '尊重普通生活规律和相对稳健的传统规则']
    }
  }
};
