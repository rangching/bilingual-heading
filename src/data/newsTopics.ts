import type { NewsTopic } from '../types/curriculum';

/** 時事週報的五個主題，依每週排列順序；trainingZh 是該主題的訓練重點。 */
export const NEWS_TOPICS: ReadonlyArray<{ id: NewsTopic; labelZh: string; trainingZh: string }> = [
  { id: 'ship', labelZh: '國艦國造與性能提升', trainingZh: '技術描述、被動語態、規格數字唸法' },
  { id: 'ally', labelZh: '印太戰略報告與盟邦合作', trainingZh: '摘要、轉述動詞、簡報開場' },
  { id: 'strait', labelZh: '咽喉水道與海上安全', trainingZh: '地圖簡報、方位與航行用語' },
  { id: 'law', labelZh: '國際海洋法與人道議題', trainingZh: '正反觀點、委婉與限定說法' },
  { id: 'protocol', labelZh: '國際交流與禮儀', trainingZh: '情境對話、稱謂與應對' },
];
