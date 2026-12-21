import type {
  AdvancedBookUpgrade,
  BookEnrichment,
  GrammarDrillItem,
  IdiomWordFamilyCard,
  ListeningItem,
  ReadingPassage,
  VocabItem,
} from '../../types/curriculum';
import { UPGRADE_B13_18 } from './adv13_18_full';
import { UPGRADE_B19_24 } from './adv19_24_full';
import { UPGRADE_B25_30 } from './adv25_30_full';
import { ENRICHMENT_B01_06 } from './b01_06';
import { ENRICHMENT_B07_12 } from './b07_12';
import { ENRICHMENT_B13_18 } from './b13_18';
import { ENRICHMENT_B19_24 } from './b19_24';
import { ENRICHMENT_B25_30 } from './b25_30';

export const ALL_ENRICHMENTS: BookEnrichment[] = [
  ...ENRICHMENT_B01_06,
  ...ENRICHMENT_B07_12,
  ...ENRICHMENT_B13_18,
  ...ENRICHMENT_B19_24,
  ...ENRICHMENT_B25_30,
];

export const ALL_ADVANCED_UPGRADES: AdvancedBookUpgrade[] = [
  ...UPGRADE_B13_18,
  ...UPGRADE_B19_24,
  ...UPGRADE_B25_30,
];

export const EXTRA_ADVANCED_VOCAB: VocabItem[] = ALL_ADVANCED_UPGRADES.flatMap(
  (u) => u.extraVocab
);

export const ALL_READINGS: ReadingPassage[] = ALL_ENRICHMENTS.map((e) => e.reading);
export const ALL_LISTENING_ITEMS: ListeningItem[] = ALL_ENRICHMENTS.flatMap(
  (e) => e.listening
);
export const ALL_DRILL_ITEMS: GrammarDrillItem[] = ALL_ENRICHMENTS.flatMap(
  (e) => e.drills
);
export const ALL_IDIOMS: IdiomWordFamilyCard[] = ALL_ENRICHMENTS.flatMap(
  (e) => e.idioms
);

export function getBookEnrichment(bookId: number): BookEnrichment | undefined {
  return ALL_ENRICHMENTS.find((e) => e.bookId === bookId);
}

export function getAdvancedUpgrade(bookId: number): AdvancedBookUpgrade | undefined {
  return ALL_ADVANCED_UPGRADES.find((u) => u.bookId === bookId);
}
