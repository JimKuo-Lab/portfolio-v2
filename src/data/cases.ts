export type CaseStudy = {
  slug: string
  tags: string[]
  title: string
  shortTitle: string
  summary: string
  stats: { value: string; label: string }[]
  cover?: string
  background: string
  judgment: string[]
  pullQuote: string
  actions: string[]
  results: string[]
  reflection: string
}

export const cases: CaseStudy[] = [
  {
    slug: 'che-che-big-lemon',
    tags: ['B2B SaaS', '0-1', 'AI + Scrum'],
    title: '車車大檸檬:在組織複雜中啟動一個 0-1 產品',
    shortTitle: '車車大檸檬',
    summary: '在跨部門訊號混亂的集團裡,把模糊的 AI 想像收斂成一條可以驗證的產品路徑。',
    stats: [
      { value: '3 個月', label: 'MVP 上線' },
      { value: '+30%', label: '團隊協作效率' },
    ],
    cover: 'https://images.unsplash.com/photo-1517486430290-35657bdcef51?auto=format&fit=crop&w=1200&q=80',
    background: '集團內部對 AI 有強烈期待,但缺乏可落地的場景。我接手時,專案只有一句話的願景、四個各有立場的部門,和一個沒人說得清楚的截止日。',
    judgment: [
      '我選擇先不做產品,先做關係。前兩週幾乎沒寫一行規格,而是把每個部門的真實 KPI 和痛點攤開來談。',
      '我刻意把第一版做得「比預期還小」。比起證明 AI 多強,我更在意把回饋迴圈先建起來——讓最挑剔的客戶,變成共同設計者。',
      '在敏捷流程上,我沒有套用任何成熟框架,而是讓 Scrum 的形式服務於這個團隊現階段的成熟度,而不是反過來。',
    ],
    pullQuote: '在 0-1 階段,真正稀缺的不是想法,而是把不同立場的人,拉到同一張紙上的能力。',
    actions: [
      '建立每週兩次的跨部門 sync,讓 RD、營運、業務的訊號可以在同一時間被看見。',
      '把 AI 模型的不確定性轉譯成產品語言,讓非技術同事也能參與取捨。',
      '導入輕量的使用者訪談節奏,每個 Sprint 至少接觸三位真實用戶。',
    ],
    results: [
      'MVP 在三個月內上線,首批用戶留存高於原本內部預估兩倍。',
      '跨部門協作效率提升約 30%,後續產品決策的爭議顯著下降。',
      '建立了一套可以被其他 0-1 專案複用的「立場對齊」工作模板。',
    ],
    reflection: '這個案子讓我更確定一件事:0-1 產品的最大風險,從來不在技術,而在於人沒有對齊。AI 只是把這件事放大,讓對齊變得更難,但也更值得。',
  },
  {
    slug: 'micro-program-parking',
    tags: ['規模化', '數據建設', '敏捷'],
    title: '微程式智慧停車:從手動營運到數據驅動',
    shortTitle: '微程式智慧停車',
    summary: '把一套靠人工經驗運轉的停車營運系統,逐步轉換成可以用數據說話的產品。',
    stats: [
      { value: '-60%', label: '開發時間' },
      { value: '+40%', label: '用戶留存' },
    ],
    cover: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?auto=format&fit=crop&w=1200&q=80',
    background: '系統已經服務數十個場域,但每個場域的設定都靠工程師手動處理,任何小調整都會回到工程隊伍。產品成長被自己的彈性綁架。',
    judgment: [
      '我選擇先不重寫,而是把「哪些事不該再由工程做」一條條列出來,優先把這些介面化。',
      '在資料建設上,我沒有追求一次到位的儀表板,而是先把營運每天真的會看的三個數字穩定產出。',
      '面對「客戶要什麼就做什麼」的歷史慣性,我和 BD 一起重新設計了需求收斂的流程。',
    ],
    pullQuote: '規模化的真正瓶頸,常常不是程式碼,而是組織願不願意放下「個案處理」的快感。',
    actions: [
      '建立場域設定後台,讓營運可以在不寫程式的前提下完成 80% 的調整。',
      '導入結構化的需求單,把「客戶說想要 X」翻譯成「他真正在解的是 Y」。',
      '推動每月一次的數據回顧會,把產品決策從直覺逐步搬到資料上。',
    ],
    results: [
      '同類型新場域上線時間縮短約 60%。',
      '主動使用後台的活躍用戶留存提升 40%。',
      '產品團隊每週被打斷處理客製需求的時間,從約 12 小時降到 3 小時內。',
    ],
    reflection: '我學到一件很反直覺的事:規模化不是把事情做得更快,而是讓更多事情根本不需要再被做一次。',
  },
  {
    slug: 'ai-writing-assistant',
    tags: ['Side Project', 'AI', '寫作'],
    title: 'AI 寫作助手:幫自己思考,而不是代替自己思考',
    shortTitle: 'AI 寫作助手',
    summary: '一個給自己用的工具,後來變成一個關於「AI 應該長什麼樣子」的個人主張。',
    stats: [
      { value: '180+', label: '個人使用日' },
      { value: '12 篇', label: '長文產出' },
    ],
    cover: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    background: '我不喜歡市面上那種「幫你寫完一篇文章」的 AI 寫作工具——它們省掉的,正是我覺得最重要的那一段思考。',
    judgment: [
      '我刻意讓這個工具「不會直接給答案」,而是會反問。它的第一版幾乎只做一件事:幫我把模糊的句子拆解成更清楚的問題。',
      '我選擇用最樸素的介面——一個輸入框、一個對話流,不做任何花俏的功能。',
      '這是一個 Side Project,所以我允許自己不追指標,只追「我自己是不是真的每天打開它」。',
    ],
    pullQuote: 'AI 最危險的設計哲學,是讓使用者誤以為自己在思考,其實只是在按 Enter。',
    actions: [
      '用 OpenAI API 加上一層自訂的 prompt 系統,專門做「反問式回覆」。',
      '建立一個輕量的 Obsidian 整合,讓對話結果可以變成可被回查的筆記。',
      '每兩週做一次自我訪談,記錄這個工具有沒有真的改變我思考的方式。',
    ],
    results: [
      '已連續使用超過 180 天,產出 12 篇有結構的長文。',
      '形成了一套個人的「先反問再回答」AI 設計原則,後來也帶進工作中的產品決策。',
    ],
    reflection: '這個 side project 對我最大的價值,是讓我有一個沙盒去主張「AI 不是用來代替思考的」這件事。它不一定要給別人用,但它讓我說的話有了底氣。',
  },
]

export const getCase = (slug: string) => cases.find((c) => c.slug === slug)
