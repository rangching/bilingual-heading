export type LevelId = 1 | 2 | 3 | 4 | 5;

export type TrackTier = 'basic' | 'reserve' | 'advanced';

export type PlacementBreakdown = Record<TrackTier, { correct: number; total: number }>;

export type VocabCategory =
  | 'Classroom & Study'
  | 'Base Life & Facilities'
  | 'Ranks & Personnel'
  | 'Uniform & Gear'
  | 'Operations & Routine'
  | 'Medical & Fitness'
  | 'Weather & Travel'
  | 'Maintenance & Tech'
  | 'Finance & Admin'
  | 'Naval & Maritime';

export type QuizSkill = 'grammar' | 'tense' | 'vocabulary' | 'context';

export type SrsStatus = 'new' | 'learning' | 'mastered';

export type AppView =
  | 'dashboard'
  | 'curriculum'
  | 'videos'
  | 'news'
  | 'tenses'
  | 'vocab'
  | 'exam'
  | 'alcpt'
  | 'navy'
  | 'instructor';

export type SpeechRate = 0.8 | 1.0 | 1.2;

export interface SentencePattern {
  id: string;
  titleEn: string;
  titleZh: string;
  tenseTag: string;
  formula: string;
  affirmative: string;
  negative: string;
  question: string;
  shortAnswer: string;
  explanationZh: string;
  pitfallZh: string;
}

export interface VocabItem {
  id: string;
  bookId: number;
  lessonNumber: number;
  word: string;
  pos: string;
  ipa: string;
  meaningZh: string;
  definitionEn: string;
  category: VocabCategory;
  collocations: string[];
  exampleEn: string;
  exampleZh: string;
  isNavySpecial: boolean;
}

export interface DialogueTurn {
  speaker: string;
  roleZh: string;
  lineEn: string;
  lineZh: string;
}

export interface QuizQuestion {
  id: string;
  bookId: number;
  skill: QuizSkill;
  stemEn: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationEn: string;
  explanationZh: string;
}

export interface Lesson {
  id: string;
  lessonNumber: 1 | 2 | 3 | 4;
  titleEn: string;
  titleZh: string;
  focusZh: string;
  objectivesEn: string[];
  patterns: SentencePattern[];
}

export interface Book {
  id: number;
  level: 1 | 2;
  titleEn: string;
  titleZh: string;
  eclTarget: string;
  primaryTense: string;
  themeSummaryZh: string;
  navyNoteZh: string;
  dialogueTitle: string;
  dialogueSettingZh: string;
  lessons: [Lesson, Lesson, Lesson, Lesson];
  vocabulary: VocabItem[];
  dialogue: DialogueTurn[];
  quizzes: QuizQuestion[];
}

export interface AdvancedBook {
  id: number;
  level: 3 | 4 | 5;
  track: 'reserve' | 'advanced';
  titleEn: string;
  titleZh: string;
  eclTarget: string;
  primaryTense: string;
  themeSummaryZh: string;
  navyNoteZh: string;
  patterns: SentencePattern[];
  vocabulary: VocabItem[];
  quizzes: QuizQuestion[];
}

export interface TenseMatrixEntry {
  id: string;
  bookId: number;
  level: LevelId;
  lessonRef: string;
  category: 'Present' | 'Past' | 'Future' | 'Modals & Patterns' | 'Clauses & Perfect';
  tenseNameEn: string;
  tenseNameZh: string;
  formula: string;
  signalWords: string[];
  militaryExampleEn: string;
  militaryExampleZh: string;
  eclTipZh: string;
}

export interface TenseContrastPair {
  id: string;
  titleEn: string;
  titleZh: string;
  bookRefs: string;
  leftLabel: string;
  leftRuleZh: string;
  leftExampleEn: string;
  leftSignals: string;
  rightLabel: string;
  rightRuleZh: string;
  rightExampleEn: string;
  rightSignals: string;
  trapZh: string;
}

export interface NavyRankEntry {
  payGrade: string;
  group: 'officer' | 'enlisted';
  rocTitleZh: string;
  usTitleEn: string;
  usAbbrev: string;
  pronunciationHint: string;
  addressAs: string;
  roleSummaryZh: string;
}

export interface MilitaryAcronym {
  abbr: string;
  fullEn: string;
  meaningZh: string;
  domain: 'DLIELC' | 'Navy' | 'Joint' | 'Base Life';
  exampleEn: string;
}

export interface NavalCommandPhrase {
  id: string;
  phraseEn: string;
  phraseZh: string;
  contextZh: string;
}

export interface VocabProgress {
  status: SrsStatus;
  reviews: number;
  lastReviewedAt: string;
  nextReviewAt: string;
}

export interface ExamAttempt {
  id: string;
  mode: string;
  timestamp: string;
  totalQuestions: number;
  correctCount: number;
  eclEstimate: number;
  durationSec: number;
  skillBreakdown: Record<QuizSkill, { correct: number; total: number }>;
}

export interface AppProgressState {
  completedLessons: string[];
  vocabProgress: Record<string, VocabProgress>;
  wrongQuestionIds: string[];
  examHistory: ExamAttempt[];
  lastBookId: number;
  lastLessonNumber: 1 | 2 | 3 | 4;
  placementScore: number | null;
  assignedTrack: TrackTier | null;
  placementDate: string | null;
  placementBreakdown: PlacementBreakdown | null;
  completedReadings: string[];
  completedListeningIds: string[];
  completedDrillIds: string[];
  completedVideos: string[];
}

export interface GlossaryTerm {
  term: string;
  ipa: string;
  pos: string;
  meaningZh: string;
  noteZh: string;
}

export interface ReadingQuestion {
  id: string;
  type: 'main-idea' | 'detail' | 'inference' | 'vocab-in-context';
  stemEn: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationZh: string;
}

export interface ReadingPassage {
  id: string;
  bookId: number;
  titleEn: string;
  titleZh: string;
  genre: string;
  paragraphs: Array<{ en: string; zh: string }>;
  glossaryTerms: GlossaryTerm[];
  questions: ReadingQuestion[];
}

export interface ListeningItem {
  id: string;
  bookId: number;
  format: 'command' | 'statement' | 'short-dialogue' | 'announcement';
  scriptTurns: Array<{ speaker: string; textEn: string; textZh: string }>;
  questionEn: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  keySignal: string;
  explanationZh: string;
}

export interface GrammarDrillItem {
  id: string;
  bookId: number;
  drillType: 'fill-blank' | 'transform' | 'error-correction';
  promptZh: string;
  sentenceEn: string;
  acceptedAnswers: string[];
  hintEn: string;
  explanationZh: string;
}

export interface IdiomWordFamilyCard {
  id: string;
  bookId: number;
  phrase: string;
  meaningZh: string;
  synonyms: string[];
  wordFamily: string[];
  exampleEn: string;
  exampleZh: string;
}

export interface BookEnrichment {
  bookId: number;
  reading: ReadingPassage;
  listening: ListeningItem[];
  drills: GrammarDrillItem[];
  idioms: IdiomWordFamilyCard[];
}

/** 每冊一支的影片課。youtubeId 空白代表尚未上線，全站不顯示入口。 */
export interface VideoUnit {
  id: string;
  bookId: number;
  youtubeId: string;
  durationSec: number;
  titleEn: string;
  titleZh: string;
  summaryZh: string;
  quizzes: QuizQuestion[];
}

/** 小節與逐字稿，放在 public/video/，由 scripts/build-video-unit.py 從影片輸出產生；時事週報的在 public/news/。 */
export interface VideoTranscript {
  segments: Array<{ t: number; title: string }>;
  lines: Array<{ t: number; end: number; zh: string; en: string }>;
}

/** 看完影片的小測驗。時事週報的題目不屬於任何一冊，也沒有英文解說。 */
export type VideoQuizQuestion = Pick<
  QuizQuestion,
  'id' | 'stemEn' | 'options' | 'correctIndex' | 'explanationZh'
> & { explanationEn?: string };

export type NewsTopic = 'ship' | 'ally' | 'strait' | 'law' | 'protocol';

/** 時事週報列表用的摘要（src/data/news.json），由 scripts/build-news-unit.py 寫入。 */
export interface NewsItem {
  /** 週次＋主題，例如 2027-W01-law；也是網址與詳細資料的檔名 */
  id: string;
  /** ISO 週次，例如 2027-W01 */
  week: string;
  topic: NewsTopic;
  titleEn: string;
  titleZh: string;
  summaryZh: string;
  /** 資料期間；periodEnd 就是資料截止日（YYYY-MM-DD） */
  periodStart: string;
  periodEnd: string;
  youtubeId: string;
  durationSec: number;
}

export interface NewsSource {
  name: string;
  title: string;
  url: string;
  date: string;
  /** 只支援背景說明，不是本週新聞 */
  background: boolean;
}

/** 單支時事影片的詳細資料，放在 public/news/<id>.json，打開該頁才下載。 */
export interface NewsDetail extends VideoTranscript {
  id: string;
  /** 截止日的補充，例如「航線統計至 12/6」；沒有就是空字串 */
  dataNoteZh: string;
  terms: Array<{ en: string; zh: string }>;
  /** 重點句型與影片中的例句 */
  patterns: Array<{ en: string; zh: string; exampleEn: string; exampleZh: string }>;
  /** 「換你簡報」：依提示填空，再對照示範句 */
  briefs: Array<{ pattern: string; hint: string; answerEn: string; answerZh: string }>;
  quizzes: VideoQuizQuestion[];
  sources: NewsSource[];
}

export interface AdvancedBookUpgrade {
  bookId: number;
  dialogueTitle: string;
  dialogueSettingZh: string;
  dialogue: DialogueTurn[];
  lessons: [Lesson, Lesson, Lesson, Lesson];
  extraVocab: VocabItem[];
}
