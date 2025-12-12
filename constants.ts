import { Alumni, HistoryEvent } from "./types";

export const COLORS = {
  bg: '#1A1A2E',
  gold: '#D4AF37',
  cyan: '#A5F3FC',
  darkOverlay: 'rgba(26, 26, 46, 0.9)'
};

export const MOCK_HISTORY: HistoryEvent[] = [
  {
    year: 1907,
    title: "顺天中学堂建立",
    description: "北京四中的前身顺天中学堂正式建立，开启了百年名校的辉煌历程。",
    category: 'building',
    image: 'https://picsum.photos/400/200?grayscale'
  },
  {
    year: 1912,
    title: "更名为京师公立第四中学校",
    description: "民国元年，学校正式更名为京师公立第四中学校，确立了其在基础教育中的地位。",
    category: 'reform'
  },
  {
    year: 1949,
    title: "北京四中新篇章",
    description: "伴随新中国的成立，北京四中进入了全新的发展阶段，成为培养国家栋梁的摇篮。",
    category: 'reform'
  },
  {
    year: 1988,
    title: "王贵元校长提出新理念",
    description: "王贵元校长深化教育改革，强调培养学生的独立人格与科学精神。",
    category: 'people'
  },
  {
    year: 2007,
    title: "百年校庆",
    description: "北京四中迎来百年华诞，全球校友共襄盛举，回顾历史，展望未来。",
    category: 'honor'
  }
];

export const MOCK_ALUMNI: Alumni[] = [
  { id: '1', name: '张伟', graduationYear: 1985, industry: '航天科技', achievement: '参与神舟系列飞船设计' },
  { id: '2', name: '李敏', graduationYear: 1992, industry: '医学研究', achievement: '在神经科学领域取得突破性进展' },
  { id: '3', name: '王强', graduationYear: 2005, industry: '人工智能', achievement: '创立独角兽科技公司' },
  { id: '4', name: '赵艺', graduationYear: 1978, industry: '文学艺术', achievement: '著名当代作家，获茅盾文学奖提名' },
  { id: '5', name: '陈道明', graduationYear: 1971, industry: '表演艺术', achievement: '国家一级演员' }, // Conceptual mock
];

export const SPIRIT_QUOTES = [
  "不仅要学会学习，更要学会做人。",
  "独立人格，科学精神。",
  "家国情怀，世界眼光。",
  "宁静致远，脚踏实地。"
];