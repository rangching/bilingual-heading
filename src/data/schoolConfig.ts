import type { SchoolPublicConfig } from '../types/analytics';

/** 校方預設值。與示範學員資料分開，首頁引用時才不會帶進整包教材。 */
export const DEFAULT_SCHOOL_CONFIG: SchoolPublicConfig = {
  schoolName: '中華民國海軍軍官學校',
  eclPassThreshold: 70,
  reserveCutoff: 35,
  advancedCutoff: 65,
  cohorts: [
    '官校-115年班甲班',
    '官校-115年班乙班',
    '官校-116年班甲班',
    '技校-士官二專班',
    '技校-常備士官班',
    '赴美先修專班',
  ],
};
