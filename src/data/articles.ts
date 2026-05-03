export type Article = {
  slug: string
  title: string
  date: string
  summary: string
  category: '產品思考' | '工具與 AI' | '生活觀察'
  body?: string
}

export const articles: Article[] = [
  {
    slug: 'product-death-valley',
    title: '產品死亡谷:從想法到執行的那段距離',
    date: '2026.04.18',
    summary: '我發現很多失敗的專案,問題不在想法不夠好,也不在團隊不夠強,而是中間那段沒有人願意承擔的翻譯工作沒有人在做。',
    category: '產品思考',
  },
  {
    slug: 'ai-as-a-thinking-partner',
    title: '把 AI 當成思考夥伴,而不是答案機器',
    date: '2026.03.29',
    summary: '比起讓 AI 幫我寫完一段話,我更常用它來反問我自己。最近重新整理了一份我自己的 prompt 習慣。',
    category: '工具與 AI',
  },
  {
    slug: 'on-being-in-a-mess',
    title: '為什麼我喜歡進入一個還很混亂的組織',
    date: '2026.03.10',
    summary: '混亂不是缺點,有時候是訊號。它代表這個組織還在長,還願意改變——這對 PM 來說,反而是養分。',
    category: '產品思考',
  },
  {
    slug: 'mountains-and-meetings',
    title: '在山上想到的會議設計',
    date: '2026.02.21',
    summary: '一次三天兩夜的縱走,讓我重新思考一場好會議,跟一條好路線,其實有著相同的結構。',
    category: '生活觀察',
  },
  {
    slug: 'small-team-ai-adoption',
    title: '中小團隊導入 AI,真正卡住的不是技術',
    date: '2026.02.05',
    summary: '從幾個我陪跑過的案子裡,我整理出三個會讓 AI 導入失敗的徵兆,而它們幾乎都跟模型本身無關。',
    category: '工具與 AI',
  },
  {
    slug: 'cafes-i-think-in',
    title: '我習慣思考的那幾間咖啡廳',
    date: '2026.01.12',
    summary: '不同問題我會去不同的咖啡廳。這篇是一份私心的清單,也是一份我對「思考環境」的理解。',
    category: '生活觀察',
  },
]

export const recentNote = {
  title: '最近在...',
  body: '在重新設計團隊的需求收斂流程,讀《The Hard Thing About Hard Things》第二次,週末在跑陽明山的 Trail。也開始把過去三年的 PM 筆記重新整理成一個對外的版本——這個網站算是其中一步。',
  date: '2026.04.28',
}
