import type { ContentItem, FaqItem, HeroBanner } from '@/types/content';

export const heroBanners: HeroBanner[] = [
  {
    title: 'Dogtor Stray 線上學習村',
    subtitle: '犬貓行為、正向教養、寵物照護一次打包，陪你和毛孩一起長大。',
    ctaLabel: '開始探索',
    ctaTo: '/programs',
    secondaryLabel: '查看課程方案',
    secondaryTo: '/program-packages',
  },
];

export const programs: ContentItem[] = [
  {
    id: '4d3f3edc-c8d0-457c-818a-c1a4ad7e4c3b',
    title: '幼犬正向教養 101',
    description: '從日常互動建立安全感與信任，包含基本口令、社會化與生活作息。',
    category: 'Program',
    price: '$1,280',
    tags: ['幼犬', '正向', '基礎'],
  },
  {
    id: '7dbe4ff6-8c0c-4fc1-883b-43f6d62c0e5b',
    title: '貓咪情緒觀察與環境豐富化',
    description: '用遊戲與環境配置降低壓力，讓貓咪更親人也更健康。',
    category: 'Program',
    price: '$980',
    tags: ['貓咪', '環境豐富化'],
  },
  {
    id: 'fa5874a0-ca5c-4738-8126-95b76c8e2285',
    title: '焦慮犬的舒緩訓練',
    description: '漸進式單獨留置、放鬆技巧與作業練習，陪你一起拆解分離焦慮。',
    category: 'Program',
    price: '$1,480',
    tags: ['焦慮', '正向'],
  },
];

export const programPackages: ContentItem[] = [
  {
    id: '208eba69-df07-4da7-8403-18331ce7c649',
    title: '新手毛爸媽入門包',
    description: '包含幼犬/幼貓基礎、生活照護、居家安全，三門課打包優惠。',
    category: 'Package',
    price: '$2,499',
    tags: ['套組', '入門'],
  },
  {
    id: '6de3513b-77d6-42bf-81d5-d2ce1520c076',
    title: '犬貓行為專題包',
    description: '進階行為調整、情緒管理與案例剖析，適合進階飼主。',
    category: 'Package',
    price: '$3,180',
    tags: ['進階', '行為調整'],
  },
];

export const activities: ContentItem[] = [
  {
    id: '704c6435-fc96-447b-9609-4d12700d70ce',
    title: '線上直播 QA 夜',
    description: '邀請行為訓練師解答常見飼養問題，開放即時提問。',
    category: 'Activity',
    tags: ['直播', 'QA'],
    meta: '每月更新',
  },
  {
    id: '7824cefb-eb96-42b5-8b1e-abef91f214d2',
    title: '實體工作坊：放鬆與散步禮儀',
    description: '小班制實作，練習鬆繩散步、環境脈絡的回呼與等待。',
    category: 'Activity',
    tags: ['工作坊', '實體'],
    meta: '台北 / 雙周',
  },
];

export const projects: ContentItem[] = [
  {
    id: '1fca7003-04b9-434e-8144-83cff9a4fb4b',
    title: '浪浪中途合作計畫',
    description: '與浪浪救援組織合作，建立送養前的行為安置訓練流程。',
    category: 'Project',
    tags: ['合作', '送養'],
  },
  {
    id: 'fa325e73-854b-41a7-a983-6c42af1703be',
    title: '社區友善犬貓推廣',
    description: '共學、講座與示範，降低社區衝突，提升飼養知識。',
    category: 'Project',
    tags: ['社區', '倡議'],
  },
];

export const podcastAlbums: ContentItem[] = [
  {
    id: 'ff46d85f-21aa-41be-ac37-3cae1259411f',
    title: '行為小教室',
    description: '短篇分享，10 分鐘帶你理解一個行為概念。',
    category: 'Podcast Album',
    tags: ['Podcast', '短篇'],
  },
];

export const podcasts: ContentItem[] = [
  {
    id: 'podcast-1',
    title: 'EP12 | 散步禮儀的核心思路',
    description: '如何在吵雜街道維持鬆繩？先教會等待與轉移注意力。',
    category: 'Podcast',
    tags: ['散步', '鬆繩'],
    date: '2024-10-08',
  },
  {
    id: 'podcast-2',
    title: 'EP10 | 貓咪打架怎麼辦',
    description: '用分區與嗅覺交換建立安全感，避免衝突升級。',
    category: 'Podcast',
    tags: ['貓咪', '同住'],
    date: '2024-09-20',
  },
];

export const merchandises: ContentItem[] = [
  {
    id: '9bbd5986-5ebf-4d03-850c-1163e58ef31e',
    title: '放鬆練習香氛噴霧',
    description: '以獸醫師安全比例調製，輔助放鬆與環境轉換。',
    category: 'Merchandise',
    price: '$420',
    tags: ['香氛', '放鬆'],
  },
  {
    id: '74aaefc6-57e3-468a-9700-686cc2060561',
    title: '訓練零食套組',
    description: '低脂小塊乾乾，方便高頻率獎勵，適合基礎訓練。',
    category: 'Merchandise',
    price: '$360',
    tags: ['零食', '訓練'],
  },
];

export const posts: ContentItem[] = [
  {
    id: 'c6391bc1-906e-49bd-9a0d-03160fdda60a',
    title: '如何開始鬆繩散步',
    description: '從環境選擇、裝備到步驟，帶你拆解鬆繩散步的實作。',
    category: 'Blog',
    tags: ['散步', '教學'],
    date: '2024-11-12',
  },
  {
    id: '10b51836-cbd9-44b3-99d0-66ce13ac9a05',
    title: '貓咪打架的緩和方法',
    description: '多貓家庭建立儀式與隔離重建，避免衝突升級。',
    category: 'Blog',
    tags: ['貓咪', '同住'],
    date: '2024-10-02',
  },
];

export const creators: ContentItem[] = [
  {
    id: '27b88de5-29cb-4042-94d2-89999a42a430',
    title: 'Ada 訓練師',
    description: 'APDT 認證訓練師，專長犬隻行為調整與親子共學。',
    category: 'Creator',
    tags: ['犬', '正向訓練'],
  },
  {
    id: 'c2b75a15-26a0-4eb8-a2fd-9618d2b9ac8d',
    title: 'Lynn 獸醫師',
    description: '小動物內科與疼痛管理，關注高齡犬貓生活品質。',
    category: 'Creator',
    tags: ['獸醫', '疼痛管理'],
  },
];

export const faqs: FaqItem[] = [
  {
    question: '購課後多久可以開始上課？',
    answer: '結帳後立即開通，可在會員中心查看已購課程，沒有觀看期限。',
  },
  {
    question: '可以退款或轉讓嗎？',
    answer: '課程購買後 7 天內未觀看可申請退款；實體活動依活動頁規則為準。',
  },
  {
    question: '需要準備什麼設備？',
    answer: '建議使用筆電或平板觀看，搭配安靜環境；直播活動需穩定網路。',
  },
];

export const villagersHighlights: ContentItem[] = [
  {
    id: 'villager-1',
    title: '社群共學圈',
    description: '每月作業回饋與案例討論，跟著教練與同學一起進步。',
    tags: ['社群', '回饋'],
  },
  {
    id: 'villager-2',
    title: '每週挑戰題',
    description: '循序漸進的小任務，讓練習變得更有趣。',
    tags: ['挑戰', '習慣養成'],
  },
];
