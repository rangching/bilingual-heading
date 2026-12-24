import type { SchoolPublicConfig } from '../types/analytics';
import { SITE_NAME } from './site';

/** 學習群組預設值。與示範學員資料分開，首頁引用時才不會帶進整包教材。 */
export const DEFAULT_SCHOOL_CONFIG: SchoolPublicConfig = {
  schoolName: SITE_NAME,
  eclPassThreshold: 70,
  reserveCutoff: 35,
  advancedCutoff: 65,
  cohorts: [
    '自學 A 班',
    '自學 B 班',
    '自學 C 班',
    '進修 A 班',
    '進修 B 班',
    'ECL 備考班',
  ],
};
