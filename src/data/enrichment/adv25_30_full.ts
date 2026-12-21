import type { AdvancedBookUpgrade } from '../../types/curriculum';

export const UPGRADE_B25_30: AdvancedBookUpgrade[] = [
  // =========================================================================
  // BOOK 25: Marine Environment, Submarine Engineering & Nuclear Safety
  // =========================================================================
  {
    bookId: 25,
    dialogueTitle: 'Submerged Reactor Cooling & Thermal Layer Safety Brief',
    dialogueSettingZh:
      '左營潛艦技術訓練中心模擬艙室：潛艦輪機官、輻射防護官與環境監測士針對深海熱層環境下的冷卻系統檢修與安全值更標準進行簡報。',
    dialogue: [
      {
        speaker: 'Eng Officer',
        roleZh: '潛艦輪機官',
        lineEn:
          'Good afternoon, crew. Before the next deep-dive simulation, every primary coolant loop must have been inspected and logged by the watch team.',
        lineZh: '各位午安。在下一場深潛模擬開始前，每一條主冷卻劑迴路都必須由值更小組完成檢查並登記。',
      },
      {
        speaker: 'Rad Safety Off',
        roleZh: '輻射防護官',
        lineEn:
          'Roger that. A slight temperature spike was recorded during yesterday’s drill; consequently, our team added an extra shielding check around the aft bulkhead.',
        lineZh: '收到。昨日演練時記錄到些微溫升；因此，我們團隊在艦尾艙壁周圍加做了一次輻射屏蔽檢查。',
      },
      {
        speaker: 'Sonar Tech',
        roleZh: '聲納技術士',
        lineEn:
          'Due to the pronounced halocline off the eastern shelf, acoustic propagation models had to be recalibrated twice this morning.',
        lineZh: '由於東部陸棚外出現明顯的鹽度躍層，聲學傳播模型今天上午不得不重新校準了兩次。',
      },
      {
        speaker: 'Eng Officer',
        roleZh: '潛艦輪機官',
        lineEn:
          'Checked and approved. The valves damaged during last month’s pressure test have already been replaced, so the manifold is cleared for nominal flow.',
        lineZh: '已確認並核准。上個月壓力測試時受損的閥門已經更換完成，因此歧管獲准進行額定流量運轉。',
      },
      {
        speaker: 'Rad Safety Off',
        roleZh: '輻射防護官',
        lineEn:
          'Have the backup dosimeters assigned to the trainee squad been calibrated yet, or are they still waiting at the metrology lab?',
        lineZh: '配發給受訓分隊的備用輻射劑量計完成校準了嗎，還是仍在計量實驗室等待處理？',
      },
      {
        speaker: 'Sonar Tech',
        roleZh: '聲納技術士',
        lineEn:
          'They have already been cleared, ma’am, and we don’t have any uncertified meters onboard anymore.',
        lineZh: '長官，它們都已經通過核驗了，而且艦上不再有任何未經認證的儀表。',
      },
      {
        speaker: 'Eng Officer',
        roleZh: '潛艦輪機官',
        lineEn:
          'Outstanding. A great deal of thermal stress can be minimized as a result of steady pump sequencing rather than abrupt manual overrides.',
        lineZh: '非常好。透過穩定的幫浦啟停順序而非驟然的手動介入，可以大幅降低熱應力負荷。',
      },
      {
        speaker: 'Rad Safety Off',
        roleZh: '輻射防護官',
        lineEn:
          'Then we are ready to seal the compartment. Keep logged readings updated every thirty minutes while submerged.',
        lineZh: '那麼我們可以準備封艙了。潛航期間每三十分鐘更新一次紀錄讀數。',
      },
    ],
    lessons: [
      {
        id: 'b25-l1',
        lessonNumber: 1,
        titleEn: 'Complex Tenses & Modal Passive Voice',
        titleZh: '複雜時態與情態被動語態',
        focusZh: '熟練掌握情態動詞搭配完成式與被動語態的結構，精準表達潛艦工程審查期限、安全規定與核能防護要求。',
        objectivesEn: [
          'Form modal passive constructions accurately across present, past, and future deadline contexts.',
          'Distinguish obligation (must be / have to be) from deduction (must have been) in engineering briefs.',
          'Apply complex perfect passive structures to summarize maintenance verification status.',
        ],
        patterns: [
          {
            id: 'b25-l1-p1',
            titleEn: 'Modal Passive: Simple & Perfect Forms',
            titleZh: '情態被動語態：簡單式與完成式',
            tenseTag: 'Modal Passive Voice',
            formula: 'S + modal + be + V-pp / S + modal + have been + V-pp',
            affirmative:
              'All shielding panels must have been verified before the reactor simulation is energized.',
            negative:
              'Primary coolant valves should not be adjusted without authorization from the engineering watch officer.',
            question:
              'Could the fission sensor readings have been distorted by electromagnetic interference?',
            shortAnswer: 'Yes, they could have been. / No, they should have been shielded.',
            explanationZh:
              '情態被動簡單式（modal + be + V-pp）用於現行規定、能力或未來動作；情態被動完成式（modal + have been + V-pp）則用於推測或檢討過去已應完成之動作。',
            pitfallZh:
              'ECL 常漏掉 be 或 been，誤寫成 must have verified 或 can be verify。務必確認被動語態一定同時包含助動詞 be（或 been）與過去分詞 V-pp。',
          },
          {
            id: 'b25-l1-p2',
            titleEn: 'Progressive & Perfect Passive Sequencing',
            titleZh: '進行式與完成式被動時態銜接',
            tenseTag: 'Complex Passive Tenses',
            formula: 'S + is/was being + V-pp / S + has/had been + V-pp',
            affirmative:
              'By the time the safety inspector arrived, the containment seal had already been pressure-tested twice.',
            negative:
              'The backup turbine is not being operated today because routine bearing alignment is underway.',
            question:
              'Had the marine sample been analyzed before the vessel left the eastern trench?',
            shortAnswer: 'Yes, it had been. / No, it was still being processed.',
            explanationZh:
              '複合時態被動語態可清楚呈現工程作業的時間層次：being + V-pp 強調「當下正在執行中」，had been + V-pp 強調「在另一過去時間點前早已完成」。',
            pitfallZh:
              '使用過去完成被動 had been + V-pp 時，句中應有明確的過去參照事件（如 by the time... arrived）；若無參照點，通常應改用現在完成被動 has/have been + V-pp。',
          },
        ],
      },
      {
        id: 'b25-l2',
        lessonNumber: 2,
        titleEn: 'Causal Transition Connectors & Prepositions',
        titleZh: '因果邏輯連接詞與介係詞片語',
        focusZh: '區分副詞子句連接詞、轉折副詞（consequently / therefore）與介係詞片語（due to / as a result of）的句法位置與標點規範。',
        objectivesEn: [
          'Punctuate conjunctive adverbs (therefore, consequently) correctly between independent clauses.',
          'Contrast clause-taking connectors (because, since) with noun-phrase connectors (due to, as a result of).',
          'Compose concise cause-and-effect assessments for environmental and propulsion logs.',
        ],
        patterns: [
          {
            id: 'b25-l2-p1',
            titleEn: 'Consequently & Therefore (Result Adverbs)',
            titleZh: '結果轉折副詞：consequently / therefore',
            tenseTag: 'Logical Connectors',
            formula: 'Clause 1; consequently / therefore, Clause 2.',
            affirmative:
              'Trace contaminants were detected in the ballast intake; consequently, the flushing procedure was extended by two hours.',
            negative:
              'The thermal layer did not shift overnight; therefore, our acoustic baseline remained valid.',
            question:
              'Did salinity drop sharply near the estuary, and therefore require a trim adjustment?',
            shortAnswer: 'Yes, it did; consequently, we rebalanced the tanks.',
            explanationZh:
              'consequently 與 therefore 屬於連接副詞，用以引導合乎邏輯的結果。兩者前接獨立子句時須用分號或句號分隔，後方加逗號。',
            pitfallZh:
              '不可直接用逗號將兩個完整子句以 therefore 連接（逗號拼接錯誤），也不能把 therefore 當作介係詞後直接加名詞。',
          },
          {
            id: 'b25-l2-p2',
            titleEn: 'Due to / As a Result of + Noun Phrase',
            titleZh: '因果介係詞片語：due to / as a result of',
            tenseTag: 'Causal Prepositions',
            formula: 'Due to / As a result of + NP / V-ing, S + V',
            affirmative:
              'Due to the steep thermal gradient below two hundred meters, sonar returns bent downward unexpectedly.',
            negative:
              'As a result of rigorous filtration protocols, no airborne particulates exceeded safety limits.',
            question:
              'Was the dive delayed due to excessive current shear along the continental slope?',
            shortAnswer: 'Yes, it was due to the strong subsurface current.',
            explanationZh:
              'due to 與 as a result of 皆為介係詞片語，後面必須接名詞片語或動名詞，不可直接接主詞加動詞的完整子句。',
            pitfallZh:
              '若後方要保留完整子句，須改寫成 because / since + S + V，或加上 the fact that（due to the fact that + S + V）。',
          },
        ],
      },
      {
        id: 'b25-l3',
        lessonNumber: 3,
        titleEn: 'Past Participle Phrases & Reduced Clauses',
        titleZh: '過去分詞片語作形容詞與減縮子句',
        focusZh: '精煉技術報告句構，學會將被動關係子句與被動副詞子句簡化為過去分詞片語（V-pp），並精準辨識情緒類分詞形容詞。',
        objectivesEn: [
          'Reduce passive adjective clauses accurately into post-modifying past participle phrases.',
          'Position participial modifiers cleanly without creating dangling modifiers.',
          'Contrast active present participles (-ing) with passive past participles (-ed) in technical descriptions.',
        ],
        patterns: [
          {
            id: 'b25-l3-p1',
            titleEn: 'Reduced Passive Relative Clauses (V-pp Modifier)',
            titleZh: '被動關係子句減縮為過去分詞片語',
            tenseTag: 'Reduced Relative Clause',
            formula: 'NP + (which/that + be) + V-pp + modifier',
            affirmative:
              'The coolant sample collected from Loop B showed normal mineral levels.',
            negative:
              'Meters not calibrated within the past six months must remain tagged out of service.',
            question:
              'Are the sonar arrays mounted along the lower hull ready for calibration?',
            shortAnswer: 'Yes, all mounted arrays passed continuity checks.',
            explanationZh:
              '當關係代名詞在子句中作主詞且後面為被動語態時，可省略關係代名詞與 be 動詞，直接保留 V-pp 片語放在名詞後方作為後位修飾，使技令敘述更俐落。',
            pitfallZh:
              '先判斷名詞與動作之間的關係：若是主動（正在運作的幫浦）用 V-ing；若是被動（被安裝於艦底的陣列）才用 V-pp。',
          },
          {
            id: 'b25-l3-p2',
            titleEn: 'Introductory Past Participle Phrases (Passive Focus)',
            titleZh: '句首過去分詞構句（表達原因或條件）',
            tenseTag: 'Participial Reduction',
            formula: '(When/If/Because) V-pp + modifier, S + V',
            affirmative:
              'Sealed inside reinforced lead casks, the spent elements pose minimal exposure risk during transit.',
            negative:
              'Left unchecked for several weeks, minor salinity buildup can corrode external valve stems.',
            question:
              'Tested under simulated deep-sea pressure, did the submerged housing hold its seal?',
            shortAnswer: 'Yes, tested at full depth, it showed zero leakage.',
            explanationZh:
              '句首過去分詞片語可濃縮被動狀態的條件或原因子句，並要求逗號後方的主句主詞就是該動作的承受對象。',
            pitfallZh:
              '切忌出現懸垂分詞（dangling modifier），例如 Sealed inside lead casks, the technicians moved the rods（被密封的是燃料棒而非技師）。',
          },
        ],
      },
      {
        id: 'b25-l4',
        lessonNumber: 4,
        titleEn: 'Present Perfect Adverbs & Quantifier Expressions',
        titleZh: '現在完成式（already/yet/still/anymore）與計量表達',
        focusZh: '精準運用時間狀態副詞追蹤潛航整備進度，並搭配正確的量詞（a great deal of / several / much of）區分可數與不可數技術名詞。',
        objectivesEn: [
          'Place already, yet, still, and anymore accurately in affirmative, negative, and interrogative sentences.',
          'Select appropriate quantifiers for uncountable technical nouns (radiation, coolant, equipment) vs. countable units.',
          'Report operational readiness status clearly without tense-adverb mismatches.',
        ],
        patterns: [
          {
            id: 'b25-l4-p1',
            titleEn: 'Already, Yet, Still & Anymore Contrast',
            titleZh: 'already / yet / still / anymore 位置與語意對比',
            tenseTag: 'Present Perfect Adverbs',
            formula: 'already (aff.) / yet (neg./Q.) / still (before neg. aux.) / anymore (end of neg.)',
            affirmative:
              'The engineering crew has already completed the pressure-hull thickness survey.',
            negative:
              'The lab still has not returned the water-quality report, and old analog gauges are not used anymore.',
            question:
              'Have the cadets reviewed the halocline attenuation charts yet?',
            shortAnswer: 'Yes, they already have. / No, not yet.',
            explanationZh:
              'already 表「已經（比預期早）」，多用於肯定句；yet 用於否定與疑問句句尾表「尚未／已經……了嗎」；still 置於否定助動詞前強調「依然沒」；anymore 放否定句尾表「不再」。',
            pitfallZh:
              'ECL 常混淆 still 與 yet 的位置：still not 要寫在助動詞前（still has not arrived），不可寫成 has not arrived still。',
          },
          {
            id: 'b25-l4-p2',
            titleEn: 'Advanced Quantifiers with Technical Nouns',
            titleZh: '技術名詞與計量表達（可數／不可數辨析）',
            tenseTag: 'Quantifiers',
            formula: 'a great deal of / much / little + U.N. | several / a number of / few + Pl. C.N.',
            affirmative:
              'A great deal of shielding concrete was poured around the training vault last year.',
            negative:
              'There is little coolant remaining in Reserve Tank 2, and very few spare seals are in stock.',
            question:
              'How much acoustic interference did the crew encounter along the ridge?',
            shortAnswer: 'Only a little, far less than expected.',
            explanationZh:
              '科技與環境文本大量使用不可數名詞（如 radiation、interference、equipment、contamination），必須搭配 a great deal of、much、a little；可數複數名詞則搭配 several、a number of 或 a few。',
            pitfallZh:
              '注意 a few / a little 帶有「還有一些（足夠）」的肯定意味，而少了 a 的 few / little 則強調「幾乎沒有（不足）」。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b25-v13',
        bookId: 25,
        lessonNumber: 1,
        word: 'fission',
        pos: 'n.',
        ipa: '/ˈfɪʃən/',
        meaningZh: '核分裂',
        definitionEn:
          'The physical process in which a heavy atomic nucleus splits into smaller parts, releasing substantial thermal energy.',
        category: 'Maintenance & Tech',
        collocations: ['nuclear fission', 'fission reaction'],
        exampleEn:
          'Modern naval propulsion courses explain how controlled fission generates steam without consuming onboard oxygen.',
        exampleZh: '現代海軍推進課程講解受控核分裂如何在不消耗艙內氧氣的情況下產生蒸汽。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v14',
        bookId: 25,
        lessonNumber: 1,
        word: 'shielding',
        pos: 'n.',
        ipa: '/ˈʃiːldɪŋ/',
        meaningZh: '輻射屏蔽層；防護結構',
        definitionEn:
          'Protective material designed to absorb or block radiation, heat, or electromagnetic interference.',
        category: 'Maintenance & Tech',
        collocations: ['radiation shielding', 'lead shielding'],
        exampleEn:
          'Inspectors confirmed that the protective shielding met every attenuation specification.',
        exampleZh: '檢查人員確認防護屏蔽層符合各項衰減規格標準。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v15',
        bookId: 25,
        lessonNumber: 2,
        word: 'contaminant',
        pos: 'n.',
        ipa: '/kənˈtæmɪnənt/',
        meaningZh: '污染物；雜質',
        definitionEn:
          'An unwanted chemical, biological, or physical substance that pollutes water, air, or mechanical fluid.',
        category: 'Naval & Maritime',
        collocations: ['trace contaminant', 'remove contaminants'],
        exampleEn:
          'Water sampling detected a trace contaminant near the shipyard drainage channel.',
        exampleZh: '水質採樣在船廠排水水道附近檢測出微量污染物。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v16',
        bookId: 25,
        lessonNumber: 2,
        word: 'thermal',
        pos: 'adj.',
        ipa: '/ˈθɜːrməl/',
        meaningZh: '熱能的；溫層的',
        definitionEn:
          'Relating to heat, temperature variations, or energy generated by temperature differences.',
        category: 'Maintenance & Tech',
        collocations: ['thermal layer', 'thermal stress'],
        exampleEn:
          'Submarine tacticians frequently use a deep thermal layer to bend hostile active sonar waves.',
        exampleZh: '潛艦戰術人員經常利用深海溫層折射敵方主動聲納波。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v17',
        bookId: 25,
        lessonNumber: 3,
        word: 'submerged',
        pos: 'adj.',
        ipa: '/səbˈmɜːrdʒd/',
        meaningZh: '潛航中的；水下的',
        definitionEn:
          'Completely below the surface of the water during underwater transit or operations.',
        category: 'Naval & Maritime',
        collocations: ['submerged transit', 'remain submerged'],
        exampleEn:
          'The crew rehearsed silent running drills while remaining submerged at training depth.',
        exampleZh: '艦員在訓練深度維持潛航狀態下，反覆演練靜音航行課目。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v18',
        bookId: 25,
        lessonNumber: 3,
        word: 'isotope',
        pos: 'n.',
        ipa: '/ˈaɪsətoʊp/',
        meaningZh: '同位素',
        definitionEn:
          'A variant of a chemical element that has the same number of protons but differs in atomic mass and stability.',
        category: 'Maintenance & Tech',
        collocations: ['radioactive isotope', 'stable isotope'],
        exampleEn:
          'Environmental technicians screened seawater samples for any unusual isotope signatures near the pier.',
        exampleZh: '環境技術人員篩檢海水樣本，以確認碼頭附近是否有任何異常的同位素訊跡。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v19',
        bookId: 25,
        lessonNumber: 4,
        word: 'dosimeter',
        pos: 'n.',
        ipa: '/doʊˈsɪmɪtər/',
        meaningZh: '輻射劑量計',
        definitionEn:
          'A portable device worn by personnel to measure accumulated exposure to ionizing radiation.',
        category: 'Uniform & Gear',
        collocations: ['personal dosimeter', 'read a dosimeter'],
        exampleEn:
          'Every trainee entering the nuclear safety lab must clip a calibrated dosimeter to the collar.',
        exampleZh: '每位進入核能安全實驗室的學員，都必須在衣領別上經校準的輻射劑量計。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v20',
        bookId: 25,
        lessonNumber: 4,
        word: 'halocline',
        pos: 'n.',
        ipa: '/ˈhæloʊklaɪn/',
        meaningZh: '鹽度躍層',
        definitionEn:
          'An ocean layer in which water salinity changes rapidly with depth, altering buoyancy and sound speed.',
        category: 'Naval & Maritime',
        collocations: ['strong halocline', 'seasonal halocline'],
        exampleEn:
          'The oceanographer plotted a sharp halocline created by heavy monsoon runoff along the coast.',
        exampleZh: '海洋官繪製出沿岸豪雨徑流所造成的明顯鹽度躍層。',
        isNavySpecial: true,
      },
    ],
  },

  // =========================================================================
  // BOOK 26: Defense Finance, Media Literacy & Aviation Safety Law
  // =========================================================================
  {
    bookId: 26,
    dialogueTitle: 'Defense Budget Audit, Public Release & Airspace Clearance',
    dialogueSettingZh:
      '國防管理學院與艦隊政戰聯席會議：預算主管、新聞聯絡官與飛安法規官針對採購審計報告、媒體報導偏頗與空域航管規定進行協調。',
    dialogue: [
      {
        speaker: 'Comptroller',
        roleZh: '主計財務長',
        lineEn:
          'Before this morning’s hearing, our office had already reconciled three years of appropriation ledgers for the maritime patrol upgrade.',
        lineZh: '在今早聽證會開始前，我們單位已經核對完海上巡邏機升級計畫三年的預算撥款總帳。',
      },
      {
        speaker: 'PAO',
        roleZh: '新聞聯絡官',
        lineEn:
          'Good thing you did. An editorial published yesterday carried a strong bias against our procurement timeline even though the official audit found no waste.',
        lineZh: '幸好你們先完成了。昨天刊出的一篇社論對我們的採購時程帶有強烈偏見，儘管正式審計並未發現任何浪費。',
      },
      {
        speaker: 'Safety Legal',
        roleZh: '飛安法規官',
        lineEn:
          'I was reviewing the revised airspace clearance rules when the reporter called; I could scarcely hear her questions over the hangar test noise.',
        lineZh: '記者打來時我正在審閱修訂後的空域許可規定；棚廠測試噪音太大，我幾乎聽不清楚她的提問。',
      },
      {
        speaker: 'Comptroller',
        roleZh: '主計財務長',
        lineEn:
          'Did the article mention that the coastal radar fund was approved last fiscal year, whereas the harbor pier extension remained under review?',
        lineZh: '那篇文章有提到岸基雷達經費已於上一會計年度核准，而港區碼頭擴建案仍在審查中嗎？',
      },
      {
        speaker: 'PAO',
        roleZh: '新聞聯絡官',
        lineEn:
          'No, the writer relied on sensational headlines instead. Despite the misleading tone, our command decided to release a factual timeline with plain-language figures.',
        lineZh: '沒有，作者反而依賴聳動的標題。儘管報導語氣誤導視聽，本單位決定公開附帶淺顯數據的事實時程表。',
      },
      {
        speaker: 'Safety Legal',
        roleZh: '飛安法規官',
        lineEn:
          'That shows transparent governance. Meanwhile, every test flight must obtain written clearance before entering the coastal corridor.',
        lineZh: '這展現了透明的治理態度。同時，每趟測試飛行在進入沿岸走廊前都必須取得書面許可。',
      },
      {
        speaker: 'Comptroller',
        roleZh: '主計財務長',
        lineEn:
          'Agreed. We have maintained full compliance since January, and we barely encountered any documentation gaps during the random check.',
        lineZh: '同意。自一月以來我們都維持完全合規，抽查時幾乎沒有出現任何文件缺漏。',
      },
      {
        speaker: 'PAO',
        roleZh: '新聞聯絡官',
        lineEn:
          'I will finalize the Q&A sheet before 1600 so leadership can brief the press accurately.',
        lineZh: '我會在 1600 時前定稿問答資料，好讓長官們能精準向媒體說明。',
      },
    ],
    lessons: [
      {
        id: 'b26-l1',
        lessonNumber: 1,
        titleEn: 'Present Perfect vs. Past Perfect vs. Past Simple',
        titleZh: '現在完成式 vs. 過去完成式與過去簡單式',
        focusZh: '以精確時間軸區辨單一過去事件、持續至現在之審計狀態，以及發生於另一過去事件之前的先後關係。',
        objectivesEn: [
          'Distinguish finished past events (past simple) from ongoing or unspecified-time results (present perfect).',
          'Sequence two past administrative actions clearly using past perfect (had + V-pp).',
          'Identify ECL time-marker traps such as since, last fiscal year, already, and by the time.',
        ],
        patterns: [
          {
            id: 'b26-l1-p1',
            titleEn: 'Past Simple vs. Present Perfect in Audits',
            titleZh: '審計報告中的過去簡單式與現在完成式對比',
            tenseTag: 'Perfect vs. Past Simple',
            formula: 'S + V-ed (specific past time) vs. S + have/has + V-pp (since/so far)',
            affirmative:
              'The committee approved the appropriation last October, and the depot has spent forty percent of it so far.',
            negative:
              'Our wing has not received any revised aviation directives since the March summit.',
            question:
              'Have the auditors finished reviewing the procurement ledger yet?',
            shortAnswer: 'Yes, they closed the review yesterday.',
            explanationZh:
              '出現明確過去時間點（last October, yesterday, in 2024）時必用過去簡單式；強調從過去延續至今的狀態或累計成果（since, so far, yet）則使用現在完成式。',
            pitfallZh:
              '絕對不可把明確過去時間詞放進現在完成式，例如誤寫成 We have audited the ledger last Tuesday。',
          },
          {
            id: 'b26-l1-p2',
            titleEn: 'Past Perfect for Earlier Past Actions',
            titleZh: '過去完成式標記「過去的過去」',
            tenseTag: 'Past Perfect',
            formula: 'S + had + V-pp + before / by the time + S + V-ed',
            affirmative:
              'The legal team had verified every airspace restriction before the helicopter squadron filed its flight plan.',
            negative:
              'The reporter had not read the official appendix when she drafted the controversial commentary.',
            question:
              'Had the finance officer signed the ledger before the quarterly inspection began?',
            shortAnswer: 'Yes, she had signed it an hour earlier.',
            explanationZh:
              '過去完成式（had + V-pp）專用於兩件「過去事件」存在明確先後順序時，標記較早發生的動作；較晚的動作則使用過去簡單式。',
            pitfallZh:
              '若句中只有單一過去動作且沒有參照點，不需要使用過去完成式，直接用過去簡單式即可。',
          },
        ],
      },
      {
        id: 'b26-l2',
        lessonNumber: 2,
        titleEn: 'Noun & Adjective Suffixes (-y/-ous/-ment/-ion/-ance)',
        titleZh: '名詞與形容詞衍生字尾（-y/-ous/-ment/-ion/-ance）',
        focusZh: '建立軍事公文與媒體識讀的構詞能力，快速判斷詞性並破解 ECL 字彙詞形填空題。',
        objectivesEn: [
          'Convert base verbs and nouns accurately using -ment, -ion, -ance (nouns) and -y, -ous (adjectives).',
          'Recognize common spelling shifts such as maintain to maintenance and continue to continuous.',
          'Select the grammatically correct word form inside formal defense policy sentences.',
        ],
        patterns: [
          {
            id: 'b26-l2-p1',
            titleEn: 'Noun-Forming Suffixes: -ment / -ion / -ance',
            titleZh: '名詞字尾構詞：-ment / -ion / -ance',
            tenseTag: 'Word Formation (Nouns)',
            formula: 'V + -ment / -ion / -ance -> Noun (subject / object / prep. object)',
            affirmative:
              'Full compliance with procurement regulations strengthens public trust in defense management.',
            negative:
              'Without proper documentation, reimbursement cannot be authorized by the comptroller.',
            question:
              'Which amendment clarifies the clearance deadline for civilian charter flights?',
            shortAnswer: 'Section Four provides the clearest explanation.',
            explanationZh:
              '動詞加上 -ment（amendment, procurement, assessment）、-ion（appropriation, regulation, distortion）或 -ance（compliance, clearance, guidance）後會成為名詞，常見於冠詞、形容詞或介係詞後方。',
            pitfallZh:
              '拼字陷阱：maintain 變成名詞是 maintenance（不是 maintainance）；explain 變成名詞是 explanation（省略 i）。',
          },
          {
            id: 'b26-l2-p2',
            titleEn: 'Adjective-Forming Suffixes: -y / -ous',
            titleZh: '形容詞字尾構詞：-y / -ous',
            tenseTag: 'Word Formation (Adjectives)',
            formula: 'N/V + -y / -ous -> Adjective (modifying nouns or after linking verbs)',
            affirmative:
              'Rigorous verification prevents erroneous headlines from undermining crew morale.',
            negative:
              'The weather was not hazy enough to justify cancelling the routine patrol.',
            question:
              'Are journalists legally cautious when citing unverified defense sources?',
            shortAnswer: 'Credible outlets are; sensational ones often are not.',
            explanationZh:
              '名詞加上 -y（hazy, faulty, noisy）或 -ous（rigorous, cautious, continuous, ambiguous）通常構成形容詞，用於修飾名詞或放在 be / seem / remain 等連綴動詞後作主詞補語。',
            pitfallZh:
              '勿將形容詞誤當副詞修飾一般動詞，例如應寫 read cautiously，而非 read cautious。',
          },
        ],
      },
      {
        id: 'b26-l3',
        lessonNumber: 3,
        titleEn: 'Interrupted Past Progressive & Negative Degree Adverbs',
        titleZh: '過去進行式中斷句型與否定程度副詞',
        focusZh: '運用 when/while 精準描述航管與新聞突發中斷事件，並掌握 hardly/scarcely/barely 等半否定副詞的語意與文法陷阱。',
        objectivesEn: [
          'Combine ongoing background actions (was/were V-ing) with sudden interrupting events (V-ed).',
          'Use hardly, scarcely, and barely properly without introducing double negatives.',
          'Paraphrase negative degree expressions accurately in reading and listening tests.',
        ],
        patterns: [
          {
            id: 'b26-l3-p1',
            titleEn: 'Past Progressive Interrupted by Past Simple',
            titleZh: '過去進行式中斷句型（when / while）',
            tenseTag: 'Interrupted Past Progressive',
            formula: 'S + was/were + V-ing + when + S + V-ed',
            affirmative:
              'The controller was briefing the incoming pilot when the emergency beacon activated.',
            negative:
              'The spokesperson was not fielding live questions when the press wire issued the retraction.',
            question:
              'Were the inspectors still checking the budget binders when the power blinked out?',
            shortAnswer: 'Yes, they were. / No, they had already stepped out.',
            explanationZh:
              '背景持續動作（較長）用過去進行式（was/were + V-ing）；突然打斷該動作的瞬間事件（較短）用過去簡單式（V-ed）。',
            pitfallZh:
              '不要把 when 子句也寫成進行式（除非兩件事同時持續進行，此時通常改用 while）。',
          },
          {
            id: 'b26-l3-p2',
            titleEn: 'Negative Degree Adverbs: Hardly / Scarcely / Barely',
            titleZh: '否定程度副詞：hardly / scarcely / barely',
            tenseTag: 'Negative Adverbs',
            formula: 'S + aux + hardly / scarcely / barely + V (no extra "not")',
            affirmative:
              'The ground crew could barely hear the clearance call over the jet blast.',
            negative:
              'The committee had scarcely begun its opening remarks before the fire alarm rang.',
            question:
              'Could anyone honestly claim the article was balanced when it scarcely cited a single fact?',
            shortAnswer: 'No, it barely met basic journalism standards.',
            explanationZh:
              'hardly、scarcely、barely 本身即帶有「幾乎不」的否定含意，語氣上等同於 almost not，可用來修飾動詞或形容詞。',
            pitfallZh:
              'ECL 最大陷阱為雙重否定！絕對不可寫成 couldn’t hardly hear 或 didn’t barely pass，也不可把 hardly 與努力地（hard）混淆。',
          },
        ],
      },
      {
        id: 'b26-l4',
        lessonNumber: 4,
        titleEn: 'Concession & Contrast Clauses (Even Though / Whereas / Despite)',
        titleZh: '讓步與對比子句（even though / whereas / despite）',
        focusZh: '高階社論、法規辯論與預算比較中，精準切換子句型與名詞片語型的讓步與對比連接結構。',
        objectivesEn: [
          'Distinguish clause connectors (even though, although, whereas) from preposition despite / in spite of.',
          'Express sharp factual contrast between two fiscal or legal policies using whereas.',
          'Eliminate the classic although... but double-conjunction error.',
        ],
        patterns: [
          {
            id: 'b26-l4-p1',
            titleEn: 'Even Though vs. Despite / In Spite of',
            titleZh: '讓步表達：even though 與 despite / in spite of',
            tenseTag: 'Concession',
            formula: 'Even though + S + V, S + V  vs.  Despite + NP / V-ing, S + V',
            affirmative:
              'Even though the procurement review took longer than planned, it eliminated duplicate hardware orders.',
            negative:
              'Despite the sensational media coverage, the public affairs office did not alter the verified facts.',
            question:
              'Did the flight proceed safely despite crosswinds exceeding twenty knots?',
            shortAnswer: 'Yes, it landed smoothly despite the gusts.',
            explanationZh:
              'even though（語氣強於 although）後接完整子句；despite 與 in spite of 為介係詞，後僅能接名詞片語或動名詞。',
            pitfallZh:
              '切記兩個高頻錯誤：(1) despite 後不可加 of（不可寫 despite of）；(2) 使用 even though / although 時，主句不可再出現 but。',
          },
          {
            id: 'b26-l4-p2',
            titleEn: 'Direct Contrast with Whereas',
            titleZh: '對比副詞子句：whereas',
            tenseTag: 'Contrast Clause',
            formula: 'Clause 1, whereas + Clause 2',
            affirmative:
              'Civilian aviation regulations prioritize commercial throughput, whereas military air rules emphasize tactical safety margins.',
            negative:
              'The preliminary ledger lacked vendor receipts, whereas the final audit included every itemized voucher.',
            question:
              'Does Section A cover domestic flights, whereas Section B governs international airspace?',
            shortAnswer: 'Yes, that is the exact division.',
            explanationZh:
              'whereas 用以並列對照兩組性質相反或截然不同的事實，語體正式，常見於國防法規條文、預算比較表與新聞評論。',
            pitfallZh:
              'whereas 後須接完整子句，且前置逗號；勿與時間從屬連接詞 while 混淆，while 同時有時間與對比用法，whereas 專表對比。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b26-v13',
        bookId: 26,
        lessonNumber: 1,
        word: 'appropriation',
        pos: 'n.',
        ipa: '/əˌproʊpriˈeɪʃən/',
        meaningZh: '預算撥款；專款核定',
        definitionEn:
          'A sum of public money formally authorized by a legislature for a designated government or defense purpose.',
        category: 'Finance & Admin',
        collocations: ['defense appropriation', 'annual appropriation'],
        exampleEn:
          'The defense appropriation covers three years of coastal radar modernization.',
        exampleZh: '這項國防預算撥款涵蓋三年期的岸基雷達現代化作業。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v14',
        bookId: 26,
        lessonNumber: 1,
        word: 'ledger',
        pos: 'n.',
        ipa: '/ˈledʒər/',
        meaningZh: '帳簿；收支總帳',
        definitionEn:
          'A formal record or accounting book where all financial transactions and balances are logged.',
        category: 'Finance & Admin',
        collocations: ['procurement ledger', 'reconcile the ledger'],
        exampleEn:
          'Auditors cross-checked every fuel invoice against the squadron’s monthly ledger.',
        exampleZh: '審計人員將每張燃油發票與中隊的月度收支總帳逐一交叉核對。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v15',
        bookId: 26,
        lessonNumber: 2,
        word: 'partisanship',
        pos: 'n.',
        ipa: '/ˈpɑːrtɪzənʃɪp/',
        meaningZh: '黨派偏見；立場傾向',
        definitionEn:
          'Strong, often uncritical loyalty to one political faction or viewpoint at the expense of objectivity.',
        category: 'Classroom & Study',
        collocations: ['avoid partisanship', 'media partisanship'],
        exampleEn:
          'Cadets learn to separate verifiable defense facts from overt partisanship in daily commentary.',
        exampleZh: '官校生學習在每日評論中區分可查證的國防事實與明顯的黨派立場。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v16',
        bookId: 26,
        lessonNumber: 2,
        word: 'sensational',
        pos: 'adj.',
        ipa: '/senˈseɪʃənəl/',
        meaningZh: '聳動煽情的；過度渲染的',
        definitionEn:
          'Intended to provoke intense public excitement or shock, often at the expense of strict accuracy.',
        category: 'Classroom & Study',
        collocations: ['sensational headline', 'sensational tone'],
        exampleEn:
          'Analysts ignored the sensational tabloid claim and waited for the verified press release.',
        exampleZh: '分析人員忽略了聳動的小報說法，轉而等待經查證的正式新聞稿。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v17',
        bookId: 26,
        lessonNumber: 3,
        word: 'airworthiness',
        pos: 'n.',
        ipa: '/ˈerˌwɜːrðinəs/',
        meaningZh: '適航性；飛安適航標準',
        definitionEn:
          'The official certification that an aircraft meets all safety and maintenance standards required for flight.',
        category: 'Operations & Routine',
        collocations: ['airworthiness certificate', 'verify airworthiness'],
        exampleEn:
          'Inspectors suspended the test sortie until updated airworthiness documents were filed.',
        exampleZh: '檢查人員暫停了測試飛行，直到補齊更新後的適航文件為止。',
        isNavySpecial: true,
      },
      {
        id: 'b26-v18',
        bookId: 26,
        lessonNumber: 3,
        word: 'airspace',
        pos: 'n.',
        ipa: '/ˈerspeɪs/',
        meaningZh: '空域',
        definitionEn:
          'The portion of the atmosphere controlled by a nation or designated air traffic authority.',
        category: 'Operations & Routine',
        collocations: ['restricted airspace', 'coastal airspace'],
        exampleEn:
          'Training sorties stayed clear of commercial airspace during peak afternoon arrivals.',
        exampleZh: '訓練架次在下午民航機抵離尖峰期間避開了商業空域。',
        isNavySpecial: true,
      },
      {
        id: 'b26-v19',
        bookId: 26,
        lessonNumber: 4,
        word: 'retraction',
        pos: 'n.',
        ipa: '/rɪˈtrækʃən/',
        meaningZh: '撤稿聲明；公開更正',
        definitionEn:
          'A formal public statement withdrawing an inaccurate claim, quote, or published news story.',
        category: 'Classroom & Study',
        collocations: ['issue a retraction', 'publish a retraction'],
        exampleEn:
          'The newspaper printed a brief retraction after official records disproved the budget figure.',
        exampleZh: '在官方紀錄駁斥該項預算數字後，報社刊登了一則簡短的更正撤稿聲明。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v20',
        bookId: 26,
        lessonNumber: 4,
        word: 'voucher',
        pos: 'n.',
        ipa: '/ˈvaʊtʃər/',
        meaningZh: '核銷憑證；付款傳票',
        definitionEn:
          'An official itemized receipt or accounting document proving that a defense expenditure was authorized and paid.',
        category: 'Finance & Admin',
        collocations: ['payment voucher', 'itemized voucher'],
        exampleEn:
          'Every emergency repair voucher must carry both a division signature and an audit code.',
        exampleZh: '每一份緊急維修核銷憑證都必須具備部門簽核與審計代碼。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 27: Readiness Directives, High-Voltage Safety & Tech Manuals
  // =========================================================================
  {
    bookId: 27,
    dialogueTitle: 'High-Voltage Switchboard Lockout & Readiness Directive',
    dialogueSettingZh:
      '驅逐艦電機廠與配電室：電工長、戰備督導官與技令助教針對高壓匯流排上鎖斷電（LOTO）程序與即將發布的戰備訓令進行操作覆誦。',
    dialogue: [
      {
        speaker: 'Readiness Off',
        roleZh: '戰備督導官',
        lineEn:
          'Attention on deck. Per fleet headquarters, all electrical divisions are to complete high-voltage grounding tests before 1500 tomorrow.',
        lineZh: '甲板注意。依據艦隊司令部指示，所有電機部門須於明日 1500 時前完成高壓接地測試。',
      },
      {
        speaker: 'Chief Elec',
        roleZh: '電工士官長',
        lineEn:
          'Understood, sir. The aft circuit breaker wouldn’t latch earlier because the mechanical interlock refused to engage properly.',
        lineZh: '了解，長官。艦尾斷路器剛才無法扣合，因為機械安全連鎖裝置拒不正確接合。',
      },
      {
        speaker: 'Tech Instructor',
        roleZh: '技令助教',
        lineEn:
          'Follow the lockout checklist just as the manual illustrates it; never skip the zero-voltage verification step regardless of how urgent the sortie is.',
        lineZh: '請完全照技令圖示執行上鎖斷電檢點表；不論出勤有多緊迫，絕不可跳過零電壓驗證步驟。',
      },
      {
        speaker: 'Chief Elec',
        roleZh: '電工士官長',
        lineEn:
          'Copy that. Whoever removes the warning tag without signing the master log will answer directly to the executive officer.',
        lineZh: '收到。無論是誰在未簽署主日誌的情況下移除警示牌，都將直接向副艦長說明。',
      },
      {
        speaker: 'Readiness Off',
        roleZh: '戰備督導官',
        lineEn:
          'Make sure your junior technicians cross-check one another’s insulation gloves before opening the 440-volt cabinet.',
        lineZh: '請確保資淺技術士在打開 440 伏特配電櫃前彼此交叉檢查對方的絕緣手套。',
      },
      {
        speaker: 'Tech Instructor',
        roleZh: '技令助教',
        lineEn:
          'If an arc flash occurred during a live diagnostic, severe burns would result; hence, full protective gear is mandatory.',
        lineZh: '如果在帶電診斷時發生電弧閃絡，將會造成嚴重燒傷；因此必須強制穿戴全套防護裝備。',
      },
      {
        speaker: 'Chief Elec',
        roleZh: '電工士官長',
        lineEn:
          'I will double-check the technical manual and have the faulty interlock swapped out before liberty call.',
        lineZh: '我會再次核對技術手冊，並在放假哨音前把故障的安全連鎖裝置更換完畢。',
      },
      {
        speaker: 'Readiness Off',
        roleZh: '戰備督導官',
        lineEn:
          'Great discipline. Since electrical safety is critical to ship survivability, submit the signed completion sheet directly to my desk.',
        lineZh: '紀律非常好。由於用電安全對艦艇存活率至關重要，請將簽署後的完成單直接送交我桌上。',
      },
    ],
    lessons: [
      {
        id: 'b27-l1',
        lessonNumber: 1,
        titleEn: 'Be + To-Infinitive for Directives & Schedules',
        titleZh: 'be + to-infinitive 軍事指令與排程',
        focusZh: '掌握正式訓令與作戰命令中最常出現的 be + to V 結構，精確區分強制指令、官方排程與禁令語氣。',
        objectivesEn: [
          'Apply am/is/are + to-infinitive to convey formal military orders and official timetables.',
          'Form negative prohibitions (are not to + V) clearly without sounding conversational.',
          'Distinguish official be to V orders from personal plans using be going to.',
        ],
        patterns: [
          {
            id: 'b27-l1-p1',
            titleEn: 'Official Orders & Prohibited Actions (be + to V)',
            titleZh: '正式軍事訓令與禁令（be + (not) to V）',
            tenseTag: 'Formal Directive',
            formula: 'S + am/is/are + (not) to + base V',
            affirmative:
              'All engineering watchstanders are to wear arc-rated face shields while opening energized panels.',
            negative:
              'No trainee is to bypass an interlock switch under any operational circumstance.',
            question:
              'Are the visiting cadets to assemble beside Pier 4 before the safety briefing?',
            shortAnswer: 'Yes, they are to report there at 0745.',
            explanationZh:
              'be + to-infinitive 是美軍及國際公文表達「奉令必須……／不得……」的正式句型，語氣嚴謹且具制度權威性。',
            pitfallZh:
              '注意不可省略 be 動詞，也不可接 V-ing；否定禁令直接在 be 動詞後加 not（is not to enter），不可用 don’t is to。',
          },
          {
            id: 'b27-l1-p2',
            titleEn: 'Scheduled Inspections & Past Unfulfilled Arrangements',
            titleZh: '排定檢驗時程與過去未實現之排程（was/were to V）',
            tenseTag: 'Scheduled Infinitive',
            formula: 'S + is/are to be + V-pp / S + was/were to have + V-pp',
            affirmative:
              'The main transformer is to be isolated and tagged out by 0900 sharp.',
            negative:
              'The generator was not to be restarted until every grounding clamp was accounted for.',
            question:
              'Was the inspection team to have arrived before noon?',
            shortAnswer: 'Yes, they were to have, but fog delayed the boat.',
            explanationZh:
              'be to be + V-pp 表排定接受某項動作；was/were to have + V-pp 則常用於檢討「原本排定要完成但後來沒發生」的勤務計畫。',
            pitfallZh:
              '閱讀測驗出現 was to have V-pp 時，隱含意思通常是否定的（實際並未如期完成），作答推論題時務必留意。',
          },
        ],
      },
      {
        id: 'b27-l2',
        lessonNumber: 2,
        titleEn: 'Willingness/Refusal (Will/Won’t/Wouldn’t) & Manner Clauses',
        titleZh: '意願／拒絕（will/won’t/wouldn’t）與方式副詞子句',
        focusZh: '理解設備故障與人員配合語境中 won’t/wouldn’t 的擬人化拒絕語意，並以 as / just as 精確描述技令操作方式。',
        objectivesEn: [
          'Interpret won’t and wouldn’t accurately as refusal or mechanical failure in troubleshooting reports.',
          'Build precise manner adverbial clauses using as and just as to align actions with technical manuals.',
          'Differentiate manner as (如同) from causal as (因為) in multi-clause instructions.',
        ],
        patterns: [
          {
            id: 'b27-l2-p1',
            titleEn: 'Mechanical Refusal & Willingness (Won’t / Wouldn’t)',
            titleZh: '設備故障「拒絕動作」與意願表達（won’t / wouldn’t）',
            tenseTag: 'Volition & Refusal',
            formula: 'S + will / won’t / wouldn’t + base V',
            affirmative:
              'The standby technician will gladly assist the division with the midnight breaker check.',
            negative:
              'The auxiliary circuit breaker wouldn’t reset yesterday, and the backup relay still won’t engage today.',
            question:
              'Will the voltage regulator hold steady once the load switches to shore power?',
            shortAnswer: 'Yes, it will once we clear the ground fault.',
            explanationZh:
              '在工程英語中，won’t（現在）與 wouldn’t（過去）常用來擬人化描述機械或開關「怎麼弄都不肯運作」，與單純未來否定語意不同。',
            pitfallZh:
              '聽力測驗聽到 The hatch wouldn’t close 時，代表「艙門故障關不起來」，不是單純未來推測；務必配合時態判斷。',
          },
          {
            id: 'b27-l2-p2',
            titleEn: 'Adverb Clauses of Manner (As / Just As)',
            titleZh: '方式副詞子句（as / just as）',
            tenseTag: 'Manner Clause',
            formula: 'S + V + (just) as + S + V',
            affirmative:
              'Attach the warning padlock just as Section 4 of the technical manual directs.',
            negative:
              'Do not splice insulated cable casually as someone might wrap low-voltage speaker wire.',
            question:
              'Did the apprentice record the voltage drop just as the chief demonstrated?',
            shortAnswer: 'Yes, she logged every reading in the exact same order.',
            explanationZh:
              'as 或 just as 引導方式副詞子句，表達「依照／完全如同某人或某規範所示的方式」執行動作；just 增強「完全一致」的強調效果。',
            pitfallZh:
              '注意 as 後須接完整子句（just as the manual shows），不可混用 like（標準正式書面語應避用 like 引導完整子句）。',
          },
        ],
      },
      {
        id: 'b27-l3',
        lessonNumber: 3,
        titleEn: '-ever Compound Relatives & Reciprocal Pronouns',
        titleZh: '-ever 複合關係代名詞／副詞與相互代名詞',
        focusZh: '學會以 whoever / whatever / whichever / whenever / wherever 撰寫滴水不漏的安全規定，並正確區分 each other 與 one another。',
        objectivesEn: [
          'Use -ever compound words correctly as noun-clause subjects/objects or concessive adverbials.',
          'Differentiate who/what/which from whoever/whatever/whichever by scope (specific vs. unrestricted).',
          'Apply reciprocal pronouns (each other, one another) accurately in teamwork SOPs.',
        ],
        patterns: [
          {
            id: 'b27-l3-p1',
            titleEn: '-ever Compound Pronouns & Adverbs',
            titleZh: '複合關係詞：whoever / whatever / whichever / wherever',
            tenseTag: 'Compound Relatives',
            formula: 'Whoever/Whatever/Whichever + V (no matter who/what/which)',
            affirmative:
              'Whoever discovers a frayed grounding strap must immediately isolate the unit and notify the watch.',
            negative:
              'Technicians may not energize the panel whenever an active lockout tag remains visible.',
            question:
              'Whichever checklist you pull from the binder, does it include the zero-voltage test?',
            shortAnswer: 'Yes, every version begins with that check.',
            explanationZh:
              '加上 -ever 後強調「無論哪一個／任何人／任何時刻」，在名詞子句中作主詞或受詞，或在讓步子句中等同 no matter who/what/when。',
            pitfallZh:
              '辨析：whoever 作主詞時搭配單數動詞（Whoever removes the tag is...）；不可寫成 Whoever he removes the tag 多出重複主詞。',
          },
          {
            id: 'b27-l3-p2',
            titleEn: 'Reciprocal Pronouns: Each Other & One Another',
            titleZh: '相互代名詞：each other 與 one another',
            tenseTag: 'Reciprocal Pronouns',
            formula: 'Plural S + V + each other / one another (+ possessive ’s)',
            affirmative:
              'Pair up and verify each other’s insulation gloves before approaching the cabinet.',
            negative:
              'Watchstanders must not interrupt one another while reciting high-voltage switching steps.',
            question:
              'Did the three repair teams update one another after testing each feeder line?',
            shortAnswer: 'Yes, they confirmed clearance across all decks.',
            explanationZh:
              '傳統與正式測驗常區分兩人之間用 each other、三人以上團隊用 one another，且所有格皆加在後方（each other’s / one another’s）。',
            pitfallZh:
              '不可將相互代名詞誤寫為反身代名詞（themselves）。They inspected each other（互相檢查對方）與 They inspected themselves（各自檢查自己）語意截然不同。',
          },
        ],
      },
      {
        id: 'b27-l4',
        lessonNumber: 4,
        titleEn: 'Conditional/Causal Adverb Clauses & -ic/-ical Adjectives',
        titleZh: '條件／因果副詞子句與 -ic/-ical 形容詞字尾',
        focusZh: '結合條件／因果從屬子句解讀安全邏輯，並辨析技術手冊高頻 -ic / -ical 字尾形容詞的細微語意差異。',
        objectivesEn: [
          'Construct precise conditional and causal clauses using unless, provided that, since, and now that.',
          'Distinguish subtle meaning pairs such as electric vs. electrical and historic vs. historical.',
          'Maintain proper verb tense inside conditional clauses (no will after unless/provided that).',
        ],
        patterns: [
          {
            id: 'b27-l4-p1',
            titleEn: 'Provided That / Unless / Now That Clauses',
            titleZh: '高階條件與因果子句：provided that / unless / now that',
            tenseTag: 'Adverb Clauses',
            formula: 'Provided that / Unless / Now that + S + present V, S + modal/future V',
            affirmative:
              'Provided that the insulation resistance exceeds minimum limits, the feeder may return to service.',
            negative:
              'Unless every breaker is locked out, maintenance crews will not open the rear enclosure.',
            question:
              'Can we close the readiness report now that every shipboard test has passed?',
            shortAnswer: 'Yes, now that the final signature is logged.',
            explanationZh:
              'provided that 表「只要（嚴格條件）」；unless 等同 if... not（「除非」）；now that 表「既然（已達成之新事實）」。',
            pitfallZh:
              'unless 子句內不可再加 not（避免雙重否定），且條件子句內用現在式代替未來式，不可寫成 unless it will stop。',
          },
          {
            id: 'b27-l4-p2',
            titleEn: 'Adjective Suffix Pairs: -ic vs. -ical',
            titleZh: '技術形容詞字尾區辨：-ic 與 -ical',
            tenseTag: 'Word Formation (-ic/-ical)',
            formula: 'electric/electrical | economic/economical | technic/technical | historic/historical',
            affirmative:
              'An electrical engineer designed the electronic circuit protection inside the main console.',
            negative:
              'It is not economical to run uncalibrated diagnostic units during peak power loads.',
            question:
              'Does the periodic test differ from the standard operational checklist?',
            shortAnswer: 'Yes, periodic checks go far deeper.',
            explanationZh:
              '部分 -ic/-ical 詞組存在明顯語意分工：electric 指「帶電／電動的」（electric shock），electrical 指「與電學／電力系統相關的」（electrical safety）；economic 指「經濟上的」，economical 指「省錢節儉的」。',
            pitfallZh:
              '閱讀測驗與字彙填空常考成對詞誤植，務必搭配固定詞組記憶（electrical hazard、economic policy、economical operation）。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b27-v13',
        bookId: 27,
        lessonNumber: 1,
        word: 'dielectric',
        pos: 'n.',
        ipa: '/ˌdaɪɪˈlektrɪk/',
        meaningZh: '介電絕緣材',
        definitionEn:
          'A non-conducting material able to resist electrical breakdown when exposed to high-voltage fields.',
        category: 'Maintenance & Tech',
        collocations: ['dielectric test', 'dielectric barrier'],
        exampleEn:
          'Rubber mats must pass an annual dielectric test before use beside 440-volt switchboards.',
        exampleZh: '絕緣橡膠墊必須通過年度介電測試，方可用於 440 伏特配電盤旁。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v14',
        bookId: 27,
        lessonNumber: 1,
        word: 'bonding',
        pos: 'n.',
        ipa: '/ˈbɑːndɪŋ/',
        meaningZh: '等電位跨接；導電搭接',
        definitionEn:
          'The intentional electrical connection of separate metallic enclosures to keep them at equal potential.',
        category: 'Maintenance & Tech',
        collocations: ['bonding strap', 'electrical bonding'],
        exampleEn:
          'Technicians cleaned corrosion off the bonding strap to prevent static sparks near fuel tanks.',
        exampleZh: '技術人員清除跨接線上的鏽蝕，以防油艙附近產生靜電火花。',
        isNavySpecial: true,
      },
      {
        id: 'b27-v15',
        bookId: 27,
        lessonNumber: 2,
        word: 'amperage',
        pos: 'n.',
        ipa: '/ˈæmpərɪdʒ/',
        meaningZh: '安培數；電流強度',
        definitionEn:
          'The strength of an electric current measured in amperes passing through a circuit or load.',
        category: 'Maintenance & Tech',
        collocations: ['peak amperage', 'rated amperage'],
        exampleEn:
          'Check the motor nameplate for rated amperage before selecting a replacement fuse.',
        exampleZh: '挑選替換保險絲前，請先查看馬達銘牌上的額定安培數。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v16',
        bookId: 27,
        lessonNumber: 2,
        word: 'arc flash',
        pos: 'n.',
        ipa: '/ˈɑːrk flæʃ/',
        meaningZh: '電弧閃絡',
        definitionEn:
          'A dangerous electrical explosion producing intense light and heat when current leaps across an air gap.',
        category: 'Maintenance & Tech',
        collocations: ['arc flash boundary', 'arc flash protection'],
        exampleEn:
          'The updated directive expanded the arc flash boundary around the main switchboard.',
        exampleZh: '更新後的訓令擴大了主配電盤周圍的電弧閃絡安全界線。',
        isNavySpecial: true,
      },
      {
        id: 'b27-v17',
        bookId: 27,
        lessonNumber: 3,
        word: 'lockout',
        pos: 'n.',
        ipa: '/ˈlɑːkaʊt/',
        meaningZh: '上鎖斷電隔離程序',
        definitionEn:
          'A formal safety procedure that locks an energy source in the off position during maintenance.',
        category: 'Operations & Routine',
        collocations: ['lockout tag', 'lockout procedure'],
        exampleEn:
          'Nobody may clear a lockout tag until the assigned supervisor verifies reassembly.',
        exampleZh: '在指派督導官確認重新組裝完成前，任何人都不得移除上鎖斷電警示牌。',
        isNavySpecial: true,
      },
      {
        id: 'b27-v18',
        bookId: 27,
        lessonNumber: 3,
        word: 'circuit breaker',
        pos: 'n.',
        ipa: '/ˈsɜːrkɪt ˌbreɪkər/',
        meaningZh: '斷路器',
        definitionEn:
          'An automatically operated electrical switch designed to stop current flow during an overload or fault.',
        category: 'Maintenance & Tech',
        collocations: ['trip a circuit breaker', 'main circuit breaker'],
        exampleEn:
          'The circuit breaker tripped immediately after moisture entered the junction box.',
        exampleZh: '水氣進入接線盒後，斷路器隨即跳脫。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v19',
        bookId: 27,
        lessonNumber: 4,
        word: 'interlock',
        pos: 'n.',
        ipa: '/ˈɪntərlɑːk/',
        meaningZh: '安全連鎖裝置',
        definitionEn:
          'A mechanical or electronic safeguard that prevents one component from operating unless another is in a safe state.',
        category: 'Maintenance & Tech',
        collocations: ['safety interlock', 'mechanical interlock'],
        exampleEn:
          'The cabinet interlock automatically cuts power whenever the steel door swings open.',
        exampleZh: '每當鋼製櫃門打開時，機櫃安全連鎖裝置會自動切斷電源。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v20',
        bookId: 27,
        lessonNumber: 4,
        word: 'checklist',
        pos: 'n.',
        ipa: '/ˈtʃeklɪst/',
        meaningZh: '檢點表；查核清單',
        definitionEn:
          'A sequenced list of mandatory tasks or safety items used to verify nothing is overlooked.',
        category: 'Operations & Routine',
        collocations: ['safety checklist', 'complete a checklist'],
        exampleEn:
          'Read each step of the pre-energizing checklist aloud before throwing the switch.',
        exampleZh: '在扳動開關之前，請大聲覆誦送電前檢點表的每一個步驟。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 28: Strategic Navigation, Meteorology Ops & Coalition Briefings
  // =========================================================================
  {
    bookId: 28,
    dialogueTitle: 'Typhoon-Skirt Rendezvous & Coalition Weather Brief',
    dialogueSettingZh:
      '海上聯合指揮艦戰情室（CIC）：航行官、氣象官與聯軍聯絡官針對颱風外圍環流下的戰略航路點調整、會合點時間與聯軍簡報規範進行討論。',
    dialogue: [
      {
        speaker: 'Nav Officer',
        roleZh: '航行官',
        lineEn:
          'By 0600 tomorrow, the task group will have been steaming around the southern squall line for nearly eighteen continuous hours.',
        lineZh: '到明天 0600 時，特遣艦隊將已經連續繞行南部颮線將近十八個小時。',
      },
      {
        speaker: 'Meteorologist',
        roleZh: '氣象官',
        lineEn:
          'Indeed. The barometric ridge along which the storm tracks is weakening, so we recommend shifting Waypoint Delta fifteen miles east.',
        lineZh: '確實如此。導引風暴路徑的氣壓脊正在減弱，因此我們建議將 Delta 航路點向東移動十五海浬。',
      },
      {
        speaker: 'Liaison Off',
        roleZh: '聯軍聯絡官',
        lineEn:
          'Our partner frigates, for whom visibility updates are essential, will be conducting deck-landing drills throughout the morning window.',
        lineZh: '對我們極為仰賴能見度更新的友軍巡防艦而言，他們整個上午時段都將進行甲板起降演練。',
      },
      {
        speaker: 'Nav Officer',
        roleZh: '航行官',
        lineEn:
          'Not only must we maintain tight gyrocompass alignment, but we also recommend that every bridge team confirm the new rendezvous coordinates twice.',
        lineZh: '我們不僅必須維持精確的電羅經校準，也建議每個艦橋團隊將新的會合點座標雙重確認。',
      },
      {
        speaker: 'Meteorologist',
        roleZh: '氣象官',
        lineEn:
          'Seldom do we observe two competing pressure troughs over the same strait. The cartographer is updating the digital sea chart right now.',
        lineZh: '我們極少在同一條海峽上同時觀測到兩股互相牽制的低壓槽。海圖製圖師此刻正在更新數位海圖。',
      },
      {
        speaker: 'Liaison Off',
        roleZh: '聯軍聯絡官',
        lineEn:
          'First, circulate the revised waypoint overlay to all coalition ships; subsequently, hold a five-minute voice check on Channel 16.',
        lineZh: '首先，將修訂後的航路點圖層分發給所有聯軍艦艇；隨後，在第十六頻道進行五分鐘的語音通聯測試。',
      },
      {
        speaker: 'Nav Officer',
        roleZh: '航行官',
        lineEn:
          'Copy that. I urge that the officer of the deck keep a secondary chart table ready in case satellite feeds degrade under heavy cloud cover.',
        lineZh: '收到。我強烈建議值更官預備一張副海圖桌，以防厚雲層導致衛星訊號衰減。',
      },
      {
        speaker: 'Meteorologist',
        roleZh: '氣象官',
        lineEn:
          'Meanwhile, our forecasting team will continue monitoring barometric drops every hour until the fleet clears the strait.',
        lineZh: '同時，我們的預報小組會持續每小時監測氣壓驟降情形，直到艦隊安全通過海峽。',
      },
    ],
    lessons: [
      {
        id: 'b28-l1',
        lessonNumber: 1,
        titleEn: 'Future Perfect Progressive & Future Progressive',
        titleZh: '未來完成進行式（will have been V-ing）與未來進行式',
        focusZh: '精確掌握長時間航行任務中的持續時間預測（will have been V-ing）與未來特定時刻進行中行動（will be V-ing）。',
        objectivesEn: [
          'Use future perfect progressive to express duration continuing up to a future operational milestone.',
          'Contrast ongoing future actions (will be V-ing) with completed future milestones (will have V-pp).',
          'Interpret by + future time + for + duration markers accurately on ECL tests.',
        ],
        patterns: [
          {
            id: 'b28-l1-p1',
            titleEn: 'Future Perfect Progressive (Duration to a Future Point)',
            titleZh: '未來完成進行式（持續至未來時間點）',
            tenseTag: 'Future Perfect Progressive',
            formula: 'By + future time, S + will have been + V-ing + for + duration',
            affirmative:
              'By midnight, the bridge crew will have been monitoring the approaching squall line for twelve straight hours.',
            negative:
              'The survey vessel will not have been operating in that sector long enough to map the entire ridge by Friday.',
            question:
              'How long will the task group have been steaming eastward by the time it reaches the rendezvous?',
            shortAnswer: 'It will have been steaming for nearly twenty hours.',
            explanationZh:
              '未來完成進行式用來強調「某項持續性動作到未來某個時間點為止，總共已經持續了多久」，句型常同時搭配 by + 未來時間 與 for + 一段時間。',
            pitfallZh:
              '狀態動詞（如 know, own, belong, understand）通常不適用於進行式；此時應退回未來完成式 will have + V-pp。',
          },
          {
            id: 'b28-l1-p2',
            titleEn: 'Future Progressive for Planned Concurrent Operations',
            titleZh: '未來進行式描繪未來特定時刻的同步行動',
            tenseTag: 'Future Progressive',
            formula: 'S + will + (not) + be + V-ing (+ at future time)',
            affirmative:
              'At 0900 tomorrow, the coalition liaison officers will be conducting the joint weather briefing.',
            negative:
              'Our helicopters will not be launching during the peak squall passage tonight.',
            question:
              'Will the hydrographic team be sounding the outer channel when the cruiser enters port?',
            shortAnswer: 'Yes, they will be. / No, they will have wrapped up.',
            explanationZh:
              '未來進行式用於描繪未來特定時刻「正在進行中」的例行任務或演練時程，語氣也比單純的 will + V 更客觀委婉。',
            pitfallZh:
              '切勿遺漏 be 動詞（誤寫成 will monitoring）；若表達的是「在該時刻之前就已經結束」，須改用 will have + V-pp。',
          },
        ],
      },
      {
        id: 'b28-l2',
        lessonNumber: 2,
        titleEn: 'Non-Restrictive & Prepositional Relative Clauses',
        titleZh: '非限定與介係詞關係子句（in which / by whom / of which）',
        focusZh: '在聯軍簡報與正式報告中，正確運用逗號區分補充資訊與限定資訊，並掌握介係詞提前的正式關係子句結構。',
        objectivesEn: [
          'Differentiate restrictive (no comma) and non-restrictive (with commas) relative clauses cleanly.',
          'Move prepositions before relative pronouns (in which, by whom, of which) in formal writing.',
          'Avoid using that after a comma or immediately after a preposition.',
        ],
        patterns: [
          {
            id: 'b28-l2-p1',
            titleEn: 'Non-Restrictive Relative Clauses (Extra Information)',
            titleZh: '非限定關係子句（逗號補充說明）',
            tenseTag: 'Non-Restrictive Clauses',
            formula: 'Specific Noun, which / who / whose + clause, main V',
            affirmative:
              'The Kuroshio Current, which flows northward along the eastern coast, strongly influences our transit speed.',
            negative:
              'Captain Lin, who has never missed a multinational brief, chaired this morning’s weather sync.',
            question:
              'Did you review the updated track chart, which the cartographer uploaded at dawn?',
            shortAnswer: 'Yes, I reviewed the version with the new waypoints.',
            explanationZh:
              '專有名詞或已被明確界定的名詞後方，若僅為「額外補充說明」，關係子句前後須加逗號，拿掉後仍不影響主句指涉對象。',
            pitfallZh:
              '非限定關係子句（逗號後方）絕對不可使用 that，必須使用 which（事物）或 who/whom（人）。',
          },
          {
            id: 'b28-l2-p2',
            titleEn: 'Preposition + Which / Whom / Of Which',
            titleZh: '介係詞提前之正式關係子句',
            tenseTag: 'Prepositional Relatives',
            formula: 'NP + prep + which / whom (+ S + V)',
            affirmative:
              'The forecasting cell designed a corridor through which allied vessels can bypass the fiercest swells.',
            negative:
              'The senior officer to whom the liaison reported did not alter the departure order.',
            question:
              'Was that the coalition directive in which the alternate rendezvous point was listed?',
            shortAnswer: 'Yes, it appeared in Annex B.',
            explanationZh:
              '介係詞前置於關係代名詞之前（in which, by whom, for which, of which）是高階軍事與學術英語常見寫法，能消除句尾懸掛介係詞的口語感。',
            pitfallZh:
              '介係詞後方指人必須用受格 whom（不可用 who），指物必須用 which（不可用 that）。',
          },
        ],
      },
      {
        id: 'b28-l3',
        lessonNumber: 3,
        titleEn: 'Formal Subjunctive Mood & Negative Adverb Inversion',
        titleZh: '正式假設法與否定副詞倒裝（Rarely / Seldom / Not Only）',
        focusZh: '強化高階簡報的正式語體：掌握建議／要求動詞後之原形假設法，以及將否定或限定副詞移至句首時的助動詞倒裝結構。',
        objectivesEn: [
          'Apply the mandative subjunctive (recommend/urge/insist that S + base V) without -s or past tense drift.',
          'Invert subject and auxiliary verb correctly after sentence-initial rarely, seldom, and not only.',
          'Combine not only... but also... with parallel grammatical structures in strategic briefings.',
        ],
        patterns: [
          {
            id: 'b28-l3-p1',
            titleEn: 'Mandative Subjunctive (Base Verb After That)',
            titleZh: '正式命令／建議假設法（that 子句原形動詞）',
            tenseTag: 'Subjunctive Mood',
            formula: 'S + recommend/insist/urge/require + that + S + (not) + base V',
            affirmative:
              'The fleet meteorologist recommended that every ship reduce speed before entering the heavy trough.',
            negative:
              'Headquarters insisted that no surface unit cross the warning radius without updated barometric data.',
            question:
              'Is it essential that the liaison officer be briefed before the joint call begins?',
            shortAnswer: 'Yes, it is essential that he attend.',
            explanationZh:
              '在正式英語中，recommend、urge、insist、require 或 essential、vital 等詞彙所引導的 that 子句，不論主詞單複數或主句時態，動詞一律使用原形（be 動詞維持 be），否定直接在原形前加 not。',
            pitfallZh:
              'ECL 最常誘答加上第三人稱單數 -s 或過去式（如 recommended that she attends / attended），務必一律選原形動詞。',
          },
          {
            id: 'b28-l3-p2',
            titleEn: 'Negative Adverb Inversion (Rarely / Seldom / Not Only)',
            titleZh: '否定副詞句首倒裝句型',
            tenseTag: 'Negative Inversion',
            formula: 'Rarely / Seldom / Not only + aux + S + V',
            affirmative:
              'Not only did the coalition adjust its waypoints, but it also synchronized refueling windows overnight.',
            negative:
              'Seldom has our squadron encountered such rapidly shifting crosswinds along the southern cape.',
            question:
              'Why is it rare that rarely starts a question yet still uses question word order?',
            shortAnswer: 'Because initial negative adverbs trigger emphatic inversion.',
            explanationZh:
              '將 rarely、seldom、never、not only、little 等帶有否定意義的副詞置於句首以強調語氣時，後方主要子句必須比照疑問句語序，將助動詞（do/does/did/has/have/can/must）移到主詞前。',
            pitfallZh:
              '若原句無現成助動詞（如普通動詞過去式），必須補出 did 並把實義動詞還原為原形（Not only did they verify...，不可寫 Not only verified they...）。',
          },
        ],
      },
      {
        id: 'b28-l4',
        lessonNumber: 4,
        titleEn: 'Agent Suffixes (-ist/-or/-er) & Sequencing Transition Adverbs',
        titleZh: '專業人物字尾（-ist/-or/-er）與時間順序連接副詞',
        focusZh: '辨識海事與氣象領域專業人員名詞字尾，並運用順序連接副詞將多階段聯軍簡報串聯得條理分明。',
        objectivesEn: [
          'Distinguish occupation nouns ending in -ist, -or, and -er accurately (meteorologist, navigator, cartographer).',
          'Sequence briefing phases cleanly with initially, subsequently, meanwhile, and ultimately.',
          'Apply proper semicolon/comma punctuation around transition adverbs.',
        ],
        patterns: [
          {
            id: 'b28-l4-p1',
            titleEn: 'Agent Nouns: -ist / -or / -er Suffixes',
            titleZh: '專業人物名詞字尾：-ist / -or / -er',
            tenseTag: 'Word Formation (Agents)',
            formula: 'root + -ist / -or / -er -> specialist or operator noun',
            affirmative:
              'The meteorologist, navigator, and radio operator reviewed the squall track side by side.',
            negative:
              'Neither the cartographer nor the analyst spotted any missing depth soundings on Chart 14.',
            question:
              'Which specialist advises the bridge team on drifting barometric fronts?',
            shortAnswer: 'The duty meteorologist does.',
            explanationZh:
              '學術與科學領域常以 -ist 命名專家（meteorologist, strategist, oceanographer）；來自拉丁語源的動詞多加 -or（navigator, operator, coordinator, inspector）；一般動作執行者多加 -er（cartographer, briefer, observer）。',
            pitfallZh:
              '拼字提醒：inspector、navigator、coordinator 結尾皆是 -or 而非 -er；在正式軍事職稱文件拼寫時要特別留意。',
          },
          {
            id: 'b28-l4-p2',
            titleEn: 'Time-Sequence Conjunctive Adverbs',
            titleZh: '時間順序連接副詞：initially / subsequently / meanwhile',
            tenseTag: 'Sequencing Transitions',
            formula: 'Initially, S + V. Subsequently, S + V. Meanwhile, S + V.',
            affirmative:
              'Initially, the fleet steered north of the front; subsequently, it pivoted east toward the rendezvous point.',
            negative:
              'The sea state did not calm immediately; meanwhile, deck crews secured all loose tie-downs.',
            question:
              'Should we release the weather overlay first, or hold it until after the roll call?',
            shortAnswer: 'Release it initially; subsequently, confirm receipt on voice net.',
            explanationZh:
              '高階簡報依賴精確的順序轉折副詞引導聽眾：initially（起初）、subsequently（隨後）、meanwhile（與此同時）、ultimately（最終），能讓多艦聯動敘述具邏輯層次。',
            pitfallZh:
              '與 therefore 相同，這類副詞不可單獨用逗號連接兩個完整子句；須搭配句號或分號使用。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b28-v13',
        bookId: 28,
        lessonNumber: 1,
        word: 'dead reckoning',
        pos: 'n.',
        ipa: '/ˌded ˈrekənɪŋ/',
        meaningZh: '推算航法',
        definitionEn:
          'A navigation method that calculates current position from a known prior fix, heading, speed, and elapsed time.',
        category: 'Naval & Maritime',
        collocations: ['dead reckoning plot', 'rely on dead reckoning'],
        exampleEn:
          'When satellite signals jammed briefly, quartermasters transitioned smoothly to dead reckoning.',
        exampleZh: '當衛星訊號短暫受干擾時，舵工順暢地切換為推算航法。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v14',
        bookId: 28,
        lessonNumber: 1,
        word: 'barometric',
        pos: 'adj.',
        ipa: '/ˌbærəˈmetrɪk/',
        meaningZh: '氣壓計的；大氣壓力的',
        definitionEn:
          'Relating to atmospheric pressure and its measurement for weather forecasting.',
        category: 'Weather & Travel',
        collocations: ['barometric pressure', 'barometric drop'],
        exampleEn:
          'A rapid barometric drop usually signals the approach of severe winds and rough seas.',
        exampleZh: '氣壓急劇下降通常預示著強風與惡劣海象即將來臨。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v15',
        bookId: 28,
        lessonNumber: 2,
        word: 'isobar',
        pos: 'n.',
        ipa: '/ˈaɪsoʊbɑːr/',
        meaningZh: '等壓線',
        definitionEn:
          'A line on a weather map connecting points that share the same atmospheric pressure at a given time.',
        category: 'Weather & Travel',
        collocations: ['tight isobar', 'surface isobar'],
        exampleEn:
          'Tightly packed isobars across the strait warned the bridge team of gale-force crosswinds.',
        exampleZh: '海峽上空密集的等壓線向艦橋團隊發出強風側風警告。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v16',
        bookId: 28,
        lessonNumber: 2,
        word: 'gyrocompass',
        pos: 'n.',
        ipa: '/ˈdʒaɪroʊˌkʌmpəs/',
        meaningZh: '電羅經；陀螺羅盤',
        definitionEn:
          'A non-magnetic shipboard compass that uses a spinning gyroscope to point steadily toward true north.',
        category: 'Naval & Maritime',
        collocations: ['gyrocompass alignment', 'gyrocompass repeater'],
        exampleEn:
          'Quartermasters cross-check the gyrocompass against celestial bearings during long transits.',
        exampleZh: '舵工在長途航行期間會將電羅經與天文方位進行交叉核對。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v17',
        bookId: 28,
        lessonNumber: 3,
        word: 'interagency',
        pos: 'adj.',
        ipa: '/ˌɪntərˈeɪdʒənsi/',
        meaningZh: '跨部會的；跨單位協調的',
        definitionEn:
          'Involving joint planning, communication, or action among two or more government or defense agencies.',
        category: 'Operations & Routine',
        collocations: ['interagency briefing', 'interagency coordination'],
        exampleEn:
          'An interagency team aligned coast guard, navy, and aviation search corridors ahead of the typhoon.',
        exampleZh: '跨單位小組在颱風來襲前整合了海巡、海軍與航空搜救走廊。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v18',
        bookId: 28,
        lessonNumber: 3,
        word: 'rendezvous',
        pos: 'n.',
        ipa: '/ˈrɑːndeɪvuː/',
        meaningZh: '會合點；海上集結會合',
        definitionEn:
          'A prearranged location and time where vessels, aircraft, or operational teams meet.',
        category: 'Operations & Routine',
        collocations: ['rendezvous point', 'confirm the rendezvous'],
        exampleEn:
          'All escort vessels arrived at the dawn rendezvous precisely on schedule.',
        exampleZh: '所有護衛艦艇都準時抵達破曉會合點。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v19',
        bookId: 28,
        lessonNumber: 4,
        word: 'oceanographer',
        pos: 'n.',
        ipa: '/ˌoʊʃəˈnɑːɡrəfər/',
        meaningZh: '海洋學家；海洋官',
        definitionEn:
          'A scientist or naval specialist who studies ocean currents, acoustics, salinity, and seafloor conditions.',
        category: 'Ranks & Personnel',
        collocations: ['naval oceanographer', 'senior oceanographer'],
        exampleEn:
          'The naval oceanographer briefed the task group on current drift along the eastern shelf.',
        exampleZh: '海軍海洋官向特遣艦隊簡報東部陸棚沿線的海流漂移狀況。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v20',
        bookId: 28,
        lessonNumber: 4,
        word: 'cartographer',
        pos: 'n.',
        ipa: '/kɑːrˈtɑːɡrəfər/',
        meaningZh: '海圖製圖師；地圖繪製專家',
        definitionEn:
          'A specialist responsible for compiling, verifying, and drawing accurate maps or nautical charts.',
        category: 'Ranks & Personnel',
        collocations: ['naval cartographer', 'hydrographic cartographer'],
        exampleEn:
          'The cartographer incorporated the latest buoy relocation into the coastal chart.',
        exampleZh: '海圖製圖師將最新的浮標移位資料納入沿岸海圖。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 29: Joint Supply Chain, Fleet Maneuvers & Combat Medical Care
  // =========================================================================
  {
    bookId: 29,
    dialogueTitle: 'Underway Replenishment & Deck Trauma Stabilization Drill',
    dialogueSettingZh:
      '油彈補給艦與護衛艦海上整補（UNREP）甲板協調會：後勤官、機動協調官與戰傷醫療官針對棧板吊掛、護航編隊與止血後送演練進行檢視。',
    dialogue: [
      {
        speaker: 'Logistics Off',
        roleZh: '後勤補給官',
        lineEn:
          'Good morning. We will have the deck crew inspect every supply pallet and get the manifest signed before the replenishment line crosses over.',
        lineZh: '早安。我們會讓甲板組員檢查每一個補給棧板，並在補給纜繩拋接前將載貨清單簽核完成。',
      },
      {
        speaker: 'Maneuver Coord',
        roleZh: '艦隊機動協調官',
        lineEn:
          'Roger. Our escort convoy is more disciplined and considerably faster at holding station than during last quarter’s exercise.',
        lineZh: '收到。我們的護航船團在維持編隊位置方面，比上一季演習時更具紀律，速度也明顯更快。',
      },
      {
        speaker: 'Medical Off',
        roleZh: '戰傷醫療官',
        lineEn:
          'My corpsmen are committed to shortening response times. Yesterday they practiced going running down the narrow passageway with tourniquet kits and hemostatic dressings.',
        lineZh: '我的醫務士官兵致力於縮短應變時間。昨天他們練習帶著止血帶包與止血敷料快速跑過狹窄通道。',
      },
      {
        speaker: 'Logistics Off',
        roleZh: '後勤補給官',
        lineEn:
          'Great work. Please make the new deckhands wear full flotation vests while pallets are swinging overhead.',
        lineZh: '做得很好。當棧板在頭頂上方吊掛移動時，請務必讓新進甲板兵穿好全套救生浮力背心。',
      },
      {
        speaker: 'Medical Off',
        roleZh: '戰傷醫療官',
        lineEn:
          'Already done, sir. The chief corpsman said that once the simulated evacuee was stabilized, the team would hoist the litter cleanly to the flight deck.',
        lineZh: '已經完成了，長官。醫務士官長表示，模擬後送人員一旦穩定傷勢，小組就會平穩地將擔架吊運至飛行甲板。',
      },
      {
        speaker: 'Maneuver Coord',
        roleZh: '艦隊機動協調官',
        lineEn:
          'Standardizing our signal flags helped formalize the transfer sequence and simplify bridge-to-bridge handoffs.',
        lineZh: '標準化我們的信號旗作業，有助於制度化轉運順序並簡化艦橋對艦橋的交接程序。',
      },
      {
        speaker: 'Logistics Off',
        roleZh: '後勤補給官',
        lineEn:
          'And we are far more capable of maintaining sustained operations now that backup pumps are staged on Deck 2.',
        lineZh: '而且既然備用幫浦已部署在二層甲板，我們維持持續作戰補給的能力也大幅提升了。',
      },
      {
        speaker: 'Medical Off',
        roleZh: '戰傷醫療官',
        lineEn:
          'Agreed. Let’s notify the bridge that both the supply station and triage bay are fully operational.',
        lineZh: '同意。讓我們通知艦橋，補給站與傷患檢傷區都已完全就緒。',
      },
    ],
    lessons: [
      {
        id: 'b29-l1',
        lessonNumber: 1,
        titleEn: 'Active & Passive Causative Structures (Have / Make / Get)',
        titleZh: '主動與被動使役結構（have / make / get）',
        focusZh: '精準區分指揮下屬執行任務的主動使役動詞搭配，以及委託外部或技師檢修完成的被動使役結構。',
        objectivesEn: [
          'Choose correct verb forms after active causatives: have/make + O + base V vs. get + O + to-V.',
          'Form passive causatives (have/get + object + V-pp) cleanly for logistics and maintenance tasks.',
          'Distinguish compulsion (make), delegation (have), and persuasion (get) in operational commands.',
        ],
        patterns: [
          {
            id: 'b29-l1-p1',
            titleEn: 'Active Causatives: Have / Make / Get Someone Act',
            titleZh: '主動使役動詞：have / make / get + 人 + 動作',
            tenseTag: 'Active Causative',
            formula: 'have / make + person + base V  vs.  get + person + to + base V',
            affirmative:
              'The supply officer had the storekeeper verify the manifest, and got the contractor to expedite the spare pallet.',
            negative:
              'Do not make exhausted watchstanders operate the crane without an adequate relief crew.',
            question:
              'Did you get the junior medic to demonstrate the tourniquet sequence before the drill?',
            shortAnswer: 'Yes, I had her walk the whole squad through it.',
            explanationZh:
              '主動使役中，make（強迫）與 have（指派）後接受詞與原形動詞；唯有 get（說服／設法請人）後接不定詞 to + V。',
            pitfallZh:
              'ECL 高頻考點：不可寫 have him to check 或 get him check；務必記牢 have/make 原形、get 加 to。',
          },
          {
            id: 'b29-l1-p2',
            titleEn: 'Passive Causatives: Have / Get Something Done',
            titleZh: '被動使役：have / get + 事物 + V-pp',
            tenseTag: 'Passive Causative',
            formula: 'S + have / get + object + V-pp',
            affirmative:
              'Before entering the strait, the flagship had all replenishment winches inspected and greased.',
            negative:
              'We could not get the damaged stretcher frame welded before the convoy sailed.',
            question:
              'When will the medical bay get its hemostatic inventory restocked?',
            shortAnswer: 'We will have it restocked during tomorrow’s port call.',
            explanationZh:
              '當焦點放在「讓某件物品被完成／被檢修」而非「由誰執行」時，使用 have/get + 物 + 過去分詞 V-pp。',
            pitfallZh:
              '切記檢查受詞與動詞之間的被動關係：補給清單是「被簽核」，所以要寫 get the manifest signed，而非 get the manifest sign。',
          },
        ],
      },
      {
        id: 'b29-l2',
        lessonNumber: 2,
        titleEn: 'Go + V-ing & BE + Adjective + Preposition + V-ing',
        titleZh: 'go + V-ing 與 BE + adj + prep + V-ing 結構',
        focusZh: '精熟常見動態活動慣用語以及形容詞＋介係詞後接動名詞的高頻測驗陷阱（特別是介係詞 to 後接 V-ing 的例外）。',
        objectivesEn: [
          'Use go + V-ing appropriately for recurring recreational or patrol-style activities.',
          'Apply gerunds (V-ing) correctly after BE + adjective + preposition combinations.',
          'Master the critical distinction between infinitive to and prepositional to (committed to, accustomed to).',
        ],
        patterns: [
          {
            id: 'b29-l2-p1',
            titleEn: 'Go + V-ing Activity Pattern',
            titleZh: '活動慣用句型：go + V-ing',
            tenseTag: 'Gerund Activity Pattern',
            formula: 'S + go / went / have gone + V-ing (swimming, diving, training, jogging)',
            affirmative:
              'After docking at Zuoying, the off-duty engineers went jogging along the seawall to stay sharp.',
            negative:
              'The rescue swimmers did not go diving yesterday because heavy swells closed the cove.',
            question:
              'Do cadets usually go swimming early in the morning during summer term?',
            shortAnswer: 'Yes, they go swimming twice a week.',
            explanationZh:
              'go + V-ing 用來表示從事某項體能、水上或戶外活動（go diving, go sailing, go jogging, go snorkeling），無須在中間加入 to 或 for。',
            pitfallZh:
              '不可寫成 go to swimming 或 go to sailing；時態變化只需要改動 go（went / has gone / is going）。',
          },
          {
            id: 'b29-l2-p2',
            titleEn: 'BE + Adjective + Preposition + V-ing',
            titleZh: '形容詞介係詞動名詞：BE + adj + prep + V-ing',
            tenseTag: 'Adjective + Prep + Gerund',
            formula: 'S + be + adj + prep (of / in / for / at / to) + V-ing',
            affirmative:
              'Every fleet corpsman is committed to stabilizing trauma casualties within the golden hour.',
            negative:
              'The new crew is not accustomed to securing heavy pallets during high-angle night rolls.',
            question:
              'Are the escort ships capable of executing dual-ship replenishment simultaneously?',
            shortAnswer: 'Yes, they are fully capable of doing so.',
            explanationZh:
              '所有介係詞（of, in, for, at, with 以及屬於介係詞的 to）後面若接動詞，一律要轉為動名詞 V-ing。常見如 capable of, responsible for, accustomed to, committed to, skilled at。',
            pitfallZh:
              'ECL 最大陷阱是看到 to 就直覺填原形動詞！務必牢記 committed to、dedicated to、used to (習慣於)、look forward to 後方皆須接 V-ing。',
          },
        ],
      },
      {
        id: 'b29-l3',
        lessonNumber: 3,
        titleEn: 'Verb & Adjective Derivational Suffixes (-en/-ify/-ize & -al/-ial)',
        titleZh: '動詞與形容詞衍生字尾（-en/-ify/-ize 與 -al/-ial）',
        focusZh: '透過構詞規則快速擴充後勤與戰傷醫療高階字彙，精準區分動詞化字尾與形容詞化字尾。',
        objectivesEn: [
          'Derive action verbs accurately using -en (strengthen), -ify (simplify), and -ize (stabilize).',
          'Apply adjective suffixes -al and -ial to describe logistical, tactical, and medical concepts.',
          'Spot part-of-speech mismatches inside reading cloze and ECL vocabulary questions.',
        ],
        patterns: [
          {
            id: 'b29-l3-p1',
            titleEn: 'Verb-Forming Suffixes: -en / -ify / -ize',
            titleZh: '動詞化字尾：-en / -ify / -ize',
            tenseTag: 'Word Formation (Verbs)',
            formula: 'Adj/N + -en / -ify / -ize -> Verb (to make / become ...)',
            affirmative:
              'Quick tourniquet placement can stabilize blood loss and simplify downstream surgical evacuation.',
            negative:
              'Poorly strapped cargo does not strengthen convoy safety; it jeopardizes the entire deck.',
            question:
              'How should headquarters modernize and standardize its inter-fleet manifest software?',
            shortAnswer: 'First clarify the fields, then standardize every code.',
            explanationZh:
              '字尾 -en（tighten, shorten, strengthen）、-ify（simplify, verify, clarify）與 -ize（stabilize, standardize, mobilize, prioritize）均表達「使成為……／使……化」，為技術報告核心動詞來源。',
            pitfallZh:
              '注意名詞後不可直接接形容詞充當動詞，例如應寫 stabilize the patient，不可寫 stable the patient。',
          },
          {
            id: 'b29-l3-p2',
            titleEn: 'Adjective-Forming Suffixes: -al / -ial',
            titleZh: '形容詞化字尾：-al / -ial',
            tenseTag: 'Word Formation (-al/-ial)',
            formula: 'N + -al / -ial -> Adjective (logistical, operational, arterial, partial)',
            affirmative:
              'Rapid arterial bleeding demands immediate hemostatic intervention before helicopter lift.',
            negative:
              'A partial inventory check is insufficient for a multi-week operational deployment.',
            question:
              'Did the logistics chief approve the sequential transfer schedule?',
            shortAnswer: 'Yes, the official schedule is posted.',
            explanationZh:
              '名詞加上 -al（operational, logistical, tactical, structural）或 -ial（arterial, partial, essential, sequential）會成為形容詞，用於界定專業領域與性質。',
            pitfallZh:
              '某些 -al 字尾詞同時也是名詞（如 arrival, survival, approval, proposal），判斷詞性時務必看它在句子中的語法位置。',
          },
        ],
      },
      {
        id: 'b29-l4',
        lessonNumber: 4,
        titleEn: 'Advanced Reported Speech & Multi-Modifier Comparatives',
        titleZh: '進階間接引述與多重修飾比較級',
        focusZh: '精準轉述戰傷醫療與後勤長官的多層次指令（時態退位、人稱與時間詞切換），並以多重修飾語強化比較強度。',
        objectivesEn: [
          'Backshift tenses, pronouns, and time expressions cleanly in complex indirect statements and questions.',
          'Preserve modal nuance (would, could, had to, might) when reporting operational orders.',
          'Intensify comparisons accurately using much, far, considerably, slightly, and by far.',
        ],
        patterns: [
          {
            id: 'b29-l4-p1',
            titleEn: 'Advanced Indirect Speech & Backshifting',
            titleZh: '進階間接引述與時態退位',
            tenseTag: 'Reported Speech',
            formula: 'S + stated / confirmed + that + S + backshifted V',
            affirmative:
              'The medical officer confirmed that the evacuee had been stabilized before the helicopter arrived.',
            negative:
              'The depot chief explained that the replacement pallets would not reach the pier until the following morning.',
            question:
              'Did the commander ask whether the convoy had cleared the narrow channel?',
            shortAnswer: 'Yes, she asked if we had cleared it safely.',
            explanationZh:
              '主要動詞為過去式（said, stated, explained, asked）時，引述子句通常需往過去退一階：now -> then、will -> would、past simple -> past perfect；間接疑問句須改回「主詞＋動詞」的肯定語序。',
            pitfallZh:
              '間接問句絕不可保留助動詞倒裝（不可寫 asked where did the convoy go，應寫 asked where the convoy had gone）。',
          },
          {
            id: 'b29-l4-p2',
            titleEn: 'Modified Comparatives & Emphatic Superlatives',
            titleZh: '多重修飾比較級與最高級強調',
            tenseTag: 'Comparatives & Modifiers',
            formula: 'considerably / far / slightly + comparative | by far + the + superlative',
            affirmative:
              'The updated hemostatic bandage is considerably more effective and far easier to apply in wet conditions.',
            negative:
              'Night replenishment is not nearly as forgiving as calm-water daylight transfers.',
            question:
              'Is the northern route slightly shorter than the coastal track for our convoy?',
            shortAnswer: 'Yes, and it is by far the safest option today.',
            explanationZh:
              '在正式軍事評估中，避免重複使用單調的 very，改以 considerably、significantly、far、much（大幅）、slightly（些微）修飾比較級，或用 by far 強化最高級。',
            pitfallZh:
              '切勿用 very 修飾比較級（不可寫 very faster）；very 只能修飾原級，比較級必須搭配 much / far / considerably。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b29-v13',
        bookId: 29,
        lessonNumber: 1,
        word: 'jackstay',
        pos: 'n.',
        ipa: '/ˈdʒæksteɪ/',
        meaningZh: '海上補給高線纜繩',
        definitionEn:
          'A tensioned steel wire or rope rigged between two ships underway to transfer cargo or personnel safely.',
        category: 'Naval & Maritime',
        collocations: ['highline jackstay', 'rig the jackstay'],
        exampleEn:
          'Deck teams maintained steady tension on the jackstay while moving medical crates between hulls.',
        exampleZh: '甲板組員在雙艦之間轉運醫療箱時，維持補給高線纜繩的穩定張力。',
        isNavySpecial: true,
      },
      {
        id: 'b29-v14',
        bookId: 29,
        lessonNumber: 1,
        word: 'pallet',
        pos: 'n.',
        ipa: '/ˈpælɪt/',
        meaningZh: '貨運棧板；裝運托盤',
        definitionEn:
          'A flat portable platform used to stack and move heavy supply loads with forklifts or deck cranes.',
        category: 'Operations & Routine',
        collocations: ['supply pallet', 'strap down a pallet'],
        exampleEn:
          'Deckhands wrapped each pallet tightly in weather-resistant netting prior to hoisting.',
        exampleZh: '甲板兵在吊掛前將每個棧板用防風雨網牢牢包裹固定。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v15',
        bookId: 29,
        lessonNumber: 2,
        word: 'flotilla',
        pos: 'n.',
        ipa: '/floʊˈtɪlə/',
        meaningZh: '輕型艦隊；護衛分隊',
        definitionEn:
          'A compact tactical fleet or formation made up of smaller warships or escort vessels.',
        category: 'Naval & Maritime',
        collocations: ['patrol flotilla', 'escort flotilla'],
        exampleEn:
          'The coastal flotilla kept tight protective spacing around the oiler throughout the night.',
        exampleZh: '沿岸護衛分隊整夜在油彈補給艦周圍維持嚴密的防護編隊間距。',
        isNavySpecial: true,
      },
      {
        id: 'b29-v16',
        bookId: 29,
        lessonNumber: 2,
        word: 'manifest',
        pos: 'n.',
        ipa: '/ˈmænɪfest/',
        meaningZh: '載貨清單；人員名冊',
        definitionEn:
          'An official itemized document listing all cargo, equipment, or passengers aboard a vessel or aircraft.',
        category: 'Finance & Admin',
        collocations: ['cargo manifest', 'sign the manifest'],
        exampleEn:
          'Check every medical crate against the signed manifest before lowering it into the storeroom.',
        exampleZh: '將醫療箱吊入庫房前，請逐箱核對已簽署的載貨清單。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v17',
        bookId: 29,
        lessonNumber: 3,
        word: 'splint',
        pos: 'n.',
        ipa: '/splɪnt/',
        meaningZh: '固定夾板',
        definitionEn:
          'A rigid medical support strapped along a fractured limb to immobilize it before transport.',
        category: 'Medical & Fitness',
        collocations: ['apply a splint', 'padded splint'],
        exampleEn:
          'Medics secured the injured sailor’s forearm with a padded splint prior to vertical hoist.',
        exampleZh: '醫務人員在垂直吊掛前，以軟墊夾板固定了受傷官兵的前臂。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v18',
        bookId: 29,
        lessonNumber: 3,
        word: 'resuscitate',
        pos: 'v.',
        ipa: '/rɪˈsʌsɪteɪt/',
        meaningZh: '復甦急救；搶救生命徵象',
        definitionEn:
          'To revive a casualty from unconsciousness, cardiac arrest, or severe shock using emergency care.',
        category: 'Medical & Fitness',
        collocations: ['resuscitate a casualty', 'rapidly resuscitate'],
        exampleEn:
          'The deck trauma team trained tirelessly to resuscitate shock patients in cramped spaces.',
        exampleZh: '甲板戰傷小組不知疲倦地演練在狹窄空間內搶救休克傷患。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v19',
        bookId: 29,
        lessonNumber: 4,
        word: 'hemostatic',
        pos: 'adj.',
        ipa: '/ˌhiːməˈstætɪk/',
        meaningZh: '止血的；促進凝血的',
        definitionEn:
          'Designed to stop bleeding quickly, often referring to specialized combat gauze or medical agents.',
        category: 'Medical & Fitness',
        collocations: ['hemostatic dressing', 'hemostatic gauze'],
        exampleEn:
          'Every individual first-aid pouch now carries sealed hemostatic gauze for deep wounds.',
        exampleZh: '現在每個個人急救包都配有密封的止血紗布，供深層創傷急救使用。',
        isNavySpecial: true,
      },
      {
        id: 'b29-v20',
        bookId: 29,
        lessonNumber: 4,
        word: 'evacuee',
        pos: 'n.',
        ipa: '/ɪˌvækjuˈiː/',
        meaningZh: '後送人員；撤離者',
        definitionEn:
          'A person who has been removed from a hazardous zone or transported for urgent medical care.',
        category: 'Medical & Fitness',
        collocations: ['medical evacuee', 'prioritize evacuees'],
        exampleEn:
          'The triage team tagged each evacuee clearly to speed handover at the shore hospital.',
        exampleZh: '檢傷小組為每位後送人員貼上清楚標籤，以加快岸上醫院的交接流程。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 30: Hydrofoil Engineering, Strategic Contingency & Constitutional Governance
  // =========================================================================
  {
    bookId: 30,
    dialogueTitle: 'Hydrofoil Sea-Trial, Strategic Option & Civic Accountability',
    dialogueSettingZh:
      '海軍官校高年級綜合專題簡報室：輪機教授、艦隊戰略教官與法政講座針對新型水翼快艇進水閥測試、戰略機動決策與國防憲政問責進行總結對話。',
    dialogue: [
      {
        speaker: 'Prof. Chen',
        roleZh: '輪機教授',
        lineEn:
          'It is essential to stick by our inspection standards on deck carefully today. Keep an eye on the starboard microphone feed while the engineering crew praises the new test team.',
        lineZh: '今天在甲板上確實精準地堅守我們的檢驗標準至關重要。工程組稱讚新測試團隊時，請密切留意右舷麥克風回傳訊號。',
      },
      {
        speaker: 'LCDR Wu',
        roleZh: '戰略教官',
        lineEn:
          'Before launching the hydrofoil, engineers still had to confirm whether to invert the intake valve linkage or crank the mechanized actuator manually.',
        lineZh: '在水翼艇下水前，工程師仍需確認究竟是要反轉進水閥連桿，還是手動搖轉機械化致動器。',
      },
      {
        speaker: 'Prof. Chen',
        roleZh: '輪機教授',
        lineEn:
          'High-speed mobility, rather than sheer hull weight, gives the hydrofoil a decisive edge over conventional patrol craft—but not without strict intake pressure limits.',
        lineZh: '高速機動力而非單純的艦體重量，賦予水翼艇勝過傳統巡邏艦的決定性優勢——但前提是不能超出嚴格的進水口壓力限制。',
      },
      {
        speaker: 'Civic Lecturer',
        roleZh: '國防憲政講座',
        lineEn:
          'Shall we review the strategic policy brief next? Remember that neither the ambiguous guideline nor the outdated drafts define clear priority against a flexible opponent.',
        lineZh: '我們接著審閱戰略政策簡報好嗎？請記住，無論是模稜兩可的準則或過時的草案，都沒有明確界定面對靈活對手時的優先順序。',
      },
      {
        speaker: 'LCDR Wu',
        roleZh: '戰略教官',
        lineEn:
          'Good point. The briefing news about the joint tactic was surprisingly clear, and none of the coastal commanders—accompanied by their deputies—hesitated to endorse it.',
        lineZh: '說得好。關於聯合作戰戰術的簡報消息出人意料地清楚，而且沿海各指揮官在其副手陪同下，無一人猶豫便表示支持。',
      },
      {
        speaker: 'Civic Lecturer',
        roleZh: '國防憲政講座',
        lineEn:
          'Having been tested by a tragic maritime accident years ago, the service earned deep public sympathy and appears to have rebuilt lasting trust.',
        lineZh: '在數年前經歷一場悲劇性的海難考驗後，軍種贏得了社會深切的同情，並且似乎已重建起長久信任。',
      },
      {
        speaker: 'Prof. Chen',
        roleZh: '輪機教授',
        lineEn:
          'I was astonished to see how well cadets care for the wounded and the innocent during disaster-relief drills; they truly deserve full recognition.',
        lineZh: '看到官校生在救災演練中如此妥善地照護傷者與無辜民眾，我感到非常驚訝與讚佩；他們真的值得充分肯定。',
      },
      {
        speaker: 'Civic Lecturer',
        roleZh: '國防憲政講座',
        lineEn:
          'And when retired officers decide to run for public office, remembering to have upheld constitutional neutrality keeps civil-military relations strong.',
        lineZh: '而當退役軍官決定競選公職時，銘記自己曾維護憲政中立，正是維繫健全軍民關係的基石。',
      },
    ],
    lessons: [
      {
        id: 'b30-l1',
        lessonNumber: 1,
        titleEn: 'Dummy It Subjects, End-Position Adverbs & That Noun Clauses',
        titleZh: '虛主詞 It、尾位副詞順序與 that 名詞子句',
        focusZh: '對齊 BK30 L1：掌握 It + be + adj + to-V/V-ing 平衡句構、地點→方式→時間之尾位副詞順序，以及表達評價與回報之 that 名詞子句（stick by / keep an eye on / praise / microphone）。',
        objectivesEn: [
          'Construct balanced statements using preparatory It + infinitive or gerund subjects.',
          'Order end-position adverbs accurately in Place -> Manner -> Time sequence.',
          'Embed factual reports cleanly using that noun clauses after adjectives and reporting verbs.',
        ],
        patterns: [
          {
            id: 'b30-l1-p1',
            titleEn: 'Preparatory It Subject + Infinitive / Gerund',
            titleZh: '虛主詞 It＋不定詞／動名詞結構',
            tenseTag: 'Dummy It Subject',
            formula: 'It + be + adj/noun (+ for sb) + to + base V / V-ing',
            affirmative:
              'It is vital for junior officers to stick by core safety ethics during high-pressure sea trials.',
            negative:
              'It is no use complaining into a dead microphone when you can switch directly to the backup handset.',
            question:
              'Is it difficult to keep an eye on both surface contacts and radio traffic simultaneously?',
            shortAnswer: 'It is at first, though drills make it manageable.',
            explanationZh:
              '為避免句首主詞過長造成頭重腳輕，正式英語常用虛主詞 It 佔據主詞位置，將真正主詞（to + V 或特定搭配如 It is no use + V-ing）後置。',
            pitfallZh:
              '搭配固定句型要分清：It is important to V（用不定詞）；It is no use / no good V-ing（用動名詞）。不可混用為 It is no use to complain。',
          },
          {
            id: 'b30-l1-p2',
            titleEn: 'End-Position Adverb Order (Place -> Manner -> Time) & That Clauses',
            titleZh: '尾位副詞順序（地點→方式→時間）與 that 名詞子句',
            tenseTag: 'Adverb Order & Noun Clause',
            formula: 'S + V + [Place] + [Manner] + [Time]  |  S + praise/confirm + that + S + V',
            affirmative:
              'The cadets assembled on the parade deck sharply at 0700, and the superintendent praised the team that they had stayed disciplined.',
            negative:
              'It is not surprising that the lookout missed no signal while monitoring the mast carefully yesterday.',
            question:
              'Did the instructor note that the speaker tested the microphone in the auditorium clearly before noon?',
            shortAnswer: 'Yes, she confirmed that everything sounded crisp.',
            explanationZh:
              '英文句尾同時出現多個副詞片語時，標準順序為「地點（Place）→ 方式（Manner）→ 時間（Time）」（動詞若為來去動詞 go/arrive，地點更必須緊接動詞）。名詞子句 that + S + V 則可作主詞補語或受詞完整陳述事實。',
            pitfallZh:
              '中式英語常把時間副詞搶先放在地點之前（如 yesterday on the deck worked）；請務必調整為地點→方式→時間。另注意不可將 that 名詞子句省略主詞或重複受詞。',
          },
        ],
      },
      {
        id: 'b30-l2',
        lessonNumber: 2,
        titleEn: 'Wh- + Infinitive, Correlative Contrast & Hydrofoil Reduction',
        titleZh: '間接問句簡化不定詞、對比連接語與水翼艦減縮子句',
        focusZh: '對齊 BK30 L2：精通 whether to / how to 簡化結構、but not / as well as / rather than 平行語構，並透過同位語／分詞減縮精準闡述水翼艦工學（hydrofoil / crank / intake / invert / mechanized / valve）。',
        objectivesEn: [
          'Reduce embedded wh- and whether questions accurately into wh- + to-infinitive phrases.',
          'Maintain strict parallelism and subject-verb agreement with as well as, rather than, and but not.',
          'Use appositives and participial reductions to explain hydrofoil mechanics concisely.',
        ],
        patterns: [
          {
            id: 'b30-l2-p1',
            titleEn: 'Reduced Embedded Questions (Whether / How + to-V)',
            titleZh: '間接問句簡化為 wh- + to-infinitive',
            tenseTag: 'Wh- + Infinitive',
            formula: 'S + V + whether / how / when / where + to + base V',
            affirmative:
              'Technicians debated whether to invert the intake housing or replace the pressurized valve entirely.',
            negative:
              'The rookie mechanic did not know how to crank the backup mechanized linkage without binding the gear.',
            question:
              'Could you clarify where to mount the forward hydrofoil sensor before dry-docking?',
            shortAnswer: 'Yes, mount it just aft of the water intake grate.',
            explanationZh:
              '當主要子句主詞（或間接問句語意對象）與嵌入問句相同時，可將「whether/how/when + 主詞 + should + V」濃縮成「wh- + to + 原形 V」，表達選項猶豫或操作方法。',
            pitfallZh:
              '絕對不可寫成 if to do；表達「是否要做……」的不定詞簡化結構只能用 whether to V，不能用 if to V。',
          },
          {
            id: 'b30-l2-p2',
            titleEn: 'As Well As / Rather Than / But Not & Appositive Reduction',
            titleZh: 'as well as / rather than / but not 與同位語／分詞減縮',
            tenseTag: 'Contrast & Reduction',
            formula: 'A, as well as B, + V (agrees with A) | NP, appositive/V-ing/V-pp, + V',
            affirmative:
              'The chief engineer, as well as two junior cadets, tests the hydrofoil valve by lifting the bow rather than pushing extra drag.',
            negative:
              'Stable lift requires laminar intake flow, not abrupt cavitation, to protect the submerged strut.',
            question:
              'Does the vessel rely on submerged foil lift rather than conventional hull buoyancy at cruising speed?',
            shortAnswer: 'Yes, foil lift cuts drag dramatically.',
            explanationZh:
              'as well as、rather than 與 but not 引導的片語不會改變主詞單複數（動詞一律配合前方主詞 A）；同時搭配同位語（the hydrofoil, a mechanized high-speed vessel, ...）或分詞減縮，可寫出高度精煉的工學句子。',
            pitfallZh:
              'ECL 主動詞一致高頻陷阱：The hydrofoil, as well as its auxiliary pumps, IS ready（動詞跟主詞 the hydrofoil 配合用單數，不可被 pumps 誤導用 are）。',
          },
        ],
      },
      {
        id: 'b30-l3',
        lessonNumber: 3,
        titleEn: 'Shall Offers, Adjective Suffixes & Subject-Verb Agreement Traps',
        titleZh: 'Shall 正式提議、九大形容詞字尾與主動詞一致陷阱',
        focusZh: '對齊 BK30 L3：運用 Shall I / Shall we 提出正式建議，整理 -ward/-ish/-ative/-able/-ible/-ary/-ive/-ical/-less 字尾，並徹底破解五大主動詞一致考題（ambiguous / conventional / mobility / opponent / priority / tactic）。',
        objectivesEn: [
          'Use Shall I and Shall we correctly for formal proposals and collaborative briefings.',
          'Identify meaning patterns across adjective suffixes (-ward, -ish, -ative, -able, -ible, -ary, -ive, -ical, -less).',
          'Solve high-frequency ECL agreement traps involving accompanied by, neither...nor, the news, none of, and the deer.',
        ],
        patterns: [
          {
            id: 'b30-l3-p1',
            titleEn: 'Shall I / Shall We Offers & Adjective Suffix System',
            titleZh: 'Shall I / Shall we 正式提議與高階形容詞字尾總整理',
            tenseTag: 'Modal Offer & Suffixes',
            formula: 'Shall I / we + base V? | -ward/-ish/-ative/-able/-ible/-ary/-ive/-ical/-less',
            affirmative:
              'Shall we set tactical mobility as our top priority before facing a flexible opponent?',
            negative:
              'Do not issue ambiguous or careless orders when a decisive conventional plan is already available.',
            question:
              'Shall I revise the rearward perimeter tactic so it remains defensible and adaptable?',
            shortAnswer: 'Yes, please draft a clear, actionable update.',
            explanationZh:
              'Shall I / Shall we 在正式簡報與會議中用來禮貌詢問「要不要我／我們……？」。九大形容詞字尾各有線索：-ward（向……方向）、-ish（略帶……）、-able/-ible（可……的）、-ative/-ive（具……傾向的）、-ary/-ical（屬……性質的）、-less（缺乏／無……的）。',
            pitfallZh:
              '現代美式英語中，Shall I / Shall we 幾乎僅用於第一人稱問句（提議或徵詢指示），不要在日常陳述句濫用 Shall 取代 will。',
          },
          {
            id: 'b30-l3-p2',
            titleEn: 'Five Classic Subject-Verb Agreement Traps',
            titleZh: '五大主動詞一致陷阱（accompanied by / neither...nor / news / none / deer）',
            tenseTag: 'Subject-Verb Agreement',
            formula: 'A, accompanied by B -> V agrees with A | Neither A nor B -> V agrees with B',
            affirmative:
              'The commander, accompanied by her aides, reports that the news is encouraging and the deer remain safe near the base ridge.',
            negative:
              'Neither the outdated manual nor the ambiguous drafts offer a viable tactic, and none of the fuel is contaminated.',
            question:
              'Do neither the old plans nor the new mobility tactic address sudden night threats?',
            shortAnswer: 'No, neither does yet—priority updates are pending.',
            explanationZh:
              '五大必考陷阱：(1) accompanied by 屬插入片語，動詞跟前方主詞；(2) neither...nor 採就近原則跟靠近動詞之主詞；(3) the news 雖有 s 卻永遠是單數；(4) none of + 不可數名詞用單數、+ 複數名詞可單可複（正式多偏單數）；(5) the deer / sheep / aircraft 單複數同形，須看上下文與指示詞判斷。',
            pitfallZh:
              '看到 the news are 或 The captain accompanied by three pilots are 就是典型干擾選項；劃掉插入語並確認名詞本質單複數，就能避開 95% 陷阱。',
          },
        ],
      },
      {
        id: 'b30-l4',
        lessonNumber: 4,
        titleEn: 'Perfect Infinitives, Perfect Gerunds & Collective Adjectives',
        titleZh: '完成不定詞、完成動名詞與集合形容詞作名詞',
        focusZh: '對齊 BK30 L4：精熟表示「發生於主句動作之前」的完成不定詞與完成動名詞（含被動式），並正確運用 the + 形容詞 泛指族群（astonished / deserve / hesitate / sympathy / tragic / run for）。',
        objectivesEn: [
          'Distinguish active and passive perfect infinitives (to have V-pp / to have been V-pp).',
          'Construct active and passive perfect gerunds (having V-pp / having been V-pp) cleanly.',
          'Treat collective adjectives (the wounded, the blind, the homeless, the innocent, the living) as plural nouns.',
        ],
        patterns: [
          {
            id: 'b30-l4-p1',
            titleEn: 'Perfect Infinitive & Perfect Gerund (Active & Passive)',
            titleZh: '完成不定詞與完成動名詞（主動與被動）',
            tenseTag: 'Perfect Non-Finite Forms',
            formula: 'to have (been) + V-pp  |  having (been) + V-pp',
            affirmative:
              'The senator seems to have earned wide sympathy after having been tested by a tragic coastal crisis.',
            negative:
              'The veteran did not hesitate to admit having overlooked an early report before deciding to run for office.',
            question:
              'Are we astonished to have been praised for completing the relief airlift without delay?',
            shortAnswer: 'Yes, everyone agrees the crews truly deserve it.',
            explanationZh:
              '當不定詞或動名詞所表達的動作「明顯早於」主要動詞時，須改用完成形態：主動用 to have V-pp / having V-pp，被動用 to have been V-pp / having been V-pp，精確傳達時間先後與主被動關係。',
            pitfallZh:
              '若句中有明確表示先後或「現在推測過去」（seems to have left）的線索，不可退回一般不定詞（to leave）；同時別漏掉被動形態不可或缺的 been。',
          },
          {
            id: 'b30-l4-p2',
            titleEn: 'Collective Adjectives Used as Plural Nouns (the + adj)',
            titleZh: '集合形容詞作複數名詞（the wounded / the blind / the living）',
            tenseTag: 'Collective Adjectives',
            formula: 'the + adj (wounded / blind / homeless / innocent / living) + plural V',
            affirmative:
              'Both the wounded and the homeless deserve rapid protection, and the living must remember those who sacrificed.',
            negative:
              'Constitutional courts must never let the innocent suffer for tragic errors they did not commit.',
            question:
              'How do rescue units ensure the blind and the wounded are evacuated safely from damaged zones?',
            shortAnswer: 'Dedicated medics guide them directly to priority transport.',
            explanationZh:
              '定冠詞 the 加上特定性質形容詞（the wounded 傷者、the blind 視障者、the homeless 無家可歸者、the innocent 無辜民眾、the living 生還者／生者）用於泛指該「整個族群」，永遠視作複數概念並搭配複數動詞。',
            pitfallZh:
              '切勿在形容詞後方加 s（不可寫 the woundeds、the innocents 指整體族群時亦應留意），也不可搭配單數動詞（應寫 the wounded ARE receiving care）。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b30-v13',
        bookId: 30,
        lessonNumber: 1,
        word: 'stick by',
        pos: 'phr. v.',
        ipa: '/stɪk baɪ/',
        meaningZh: '堅守；忠誠支持（人或原則）',
        definitionEn:
          'To remain loyal to a person, promise, or guiding principle even when facing criticism or difficulty.',
        category: 'Operations & Routine',
        collocations: ['stick by a principle', 'stick by your crew'],
        exampleEn:
          'Responsible leaders stick by safety rules even when tight schedules create heavy pressure.',
        exampleZh: '負責任的領導者即使在緊迫時程帶來沉重壓力時，依然堅守安全準則。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v14',
        bookId: 30,
        lessonNumber: 1,
        word: 'keep an eye on',
        pos: 'idiom',
        ipa: '/kiːp ən ˈaɪ ɑːn/',
        meaningZh: '密切留意；持續監看',
        definitionEn:
          'To watch or monitor someone, a gauge, or a developing situation carefully.',
        category: 'Operations & Routine',
        collocations: ['keep an eye on the radar', 'keep an eye on pressure'],
        exampleEn:
          'Please keep an eye on the microphone level and starboard intake gauge during the run.',
        exampleZh: '試航期間請密切留意麥克風音量與右舷進水口壓力錶。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v15',
        bookId: 30,
        lessonNumber: 2,
        word: 'hydrofoil',
        pos: 'n.',
        ipa: '/ˈhaɪdroʊfɔɪl/',
        meaningZh: '水翼（艦）；水中翼面',
        definitionEn:
          'A wing-like underwater surface or high-speed craft that lifts the hull above water to reduce drag.',
        category: 'Naval & Maritime',
        collocations: ['hydrofoil craft', 'submerged hydrofoil'],
        exampleEn:
          'A hydrofoil rises smoothly above choppy waves once forward thrust crosses its lift threshold.',
        exampleZh: '一旦前進推力越過升力門檻，水翼艇便會平穩抬升至破碎海浪上方。',
        isNavySpecial: true,
      },
      {
        id: 'b30-v16',
        bookId: 30,
        lessonNumber: 2,
        word: 'intake',
        pos: 'n.',
        ipa: '/ˈɪnteɪk/',
        meaningZh: '進水口；進氣口',
        definitionEn:
          'An opening or duct through which water, air, or fuel is drawn into an engine or propulsion system.',
        category: 'Maintenance & Tech',
        collocations: ['water intake', 'intake valve'],
        exampleEn:
          'Divers cleared sea debris from the port intake before engineers restarted the turbine.',
        exampleZh: '潛水人員清理完左舷進水口的海上雜物後，輪機人員才重啟渦輪機。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v17',
        bookId: 30,
        lessonNumber: 3,
        word: 'ambiguous',
        pos: 'adj.',
        ipa: '/æmˈbɪɡjuəs/',
        meaningZh: '模稜兩可的；語意含糊的',
        definitionEn:
          'Open to more than one interpretation and therefore lacking clear operational or legal precision.',
        category: 'Classroom & Study',
        collocations: ['ambiguous wording', 'ambiguous directive'],
        exampleEn:
          'Ambiguous rules of engagement increase confusion when ships must decide rapidly at night.',
        exampleZh: '模稜兩可的接戰規定會在艦艇必須於夜間迅速決策時加劇混亂。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v18',
        bookId: 30,
        lessonNumber: 3,
        word: 'mobility',
        pos: 'n.',
        ipa: '/moʊˈbɪləti/',
        meaningZh: '機動力；機動性',
        definitionEn:
          'The capacity of a military force or vessel to move rapidly and adapt flexibly across operational zones.',
        category: 'Operations & Routine',
        collocations: ['tactical mobility', 'high-speed mobility'],
        exampleEn:
          'Coastal patrol squadrons prize mobility and rapid reaction over bulky traditional tonnage.',
        exampleZh: '沿岸巡邏中隊重視機動力與快速反應，勝過笨重的傳統噸位。',
        isNavySpecial: true,
      },
      {
        id: 'b30-v19',
        bookId: 30,
        lessonNumber: 4,
        word: 'deserve',
        pos: 'v.',
        ipa: '/dɪˈzɜːrv/',
        meaningZh: '值得；應得',
        definitionEn:
          'To merit or be worthy of recognition, reward, sympathy, or accountability based on actions taken.',
        category: 'Classroom & Study',
        collocations: ['deserve praise', 'deserve protection'],
        exampleEn:
          'The wounded sailors and tireless medics deserve the nation’s lasting respect and care.',
        exampleZh: '受傷的官兵與不辭辛勞的醫務人員值得國家長久的敬重與照護。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v20',
        bookId: 30,
        lessonNumber: 4,
        word: 'run for',
        pos: 'phr. v.',
        ipa: '/ˈrʌn fɔːr/',
        meaningZh: '競選（公職）',
        definitionEn:
          'To stand as a candidate in a democratic election for public office.',
        category: 'Finance & Admin',
        collocations: ['run for office', 'run for legislature'],
        exampleEn:
          'A retired admiral who decides to run for office must resign active military ties cleanly.',
        exampleZh: '決定競選公職的退役將領必須明確切斷現役軍事職務關聯。',
        isNavySpecial: false,
      },
    ],
  },
];
