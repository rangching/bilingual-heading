import type { AdvancedBookUpgrade } from '../../types/curriculum';

export const UPGRADE_B19_24: AdvancedBookUpgrade[] = [
  // =========================================================================
  // BOOK 19: Joint Operations & Intelligence Analysis
  // =========================================================================
  {
    bookId: 19,
    dialogueTitle: 'After-Action Review: Strait Transit & Track Discrepancy',
    dialogueSettingZh:
      '聯合行動中心（JOC）晨間事後檢討會（AAR）：作戰官、情報官與艦隊副參謀長針對昨夜海峽監偵任務中的航跡誤判進行客觀覆盤。',
    dialogue: [
      {
        speaker: 'DCOS Ops',
        roleZh: '作戰副參謀長',
        lineEn:
          'Good morning, team. Let’s walk through last night’s transit track discrepancy objectively. What actually drove the delayed interception call?',
        lineZh: '各位早安。讓我們客觀檢視昨夜通行航跡的差異。究竟是什麼因素導致攔截指令延誤？',
      },
      {
        speaker: 'Intel Chief (J2)',
        roleZh: '聯參情報處長',
        lineEn:
          'If our watch desk had completed cross-domain fusion before 0200, we would have flagged the spoofing pattern twenty minutes sooner.',
        lineZh: '如果我們的值勤台在 0200 時前完成跨領域情資融合，就能提早二十分鐘標記出訊號欺騙模式。',
      },
      {
        speaker: 'Watch Officer',
        roleZh: '戰情值更官',
        lineEn:
          'Understood, sir. The surface contact dropped its transponder near the chokepoint, so my team initially treated it as a sensor anomaly.',
        lineZh: '了解，長官。該水面目標在咽喉要道附近關閉了詢答機，因此我的團隊起初將它視為感測器異常。',
      },
      {
        speaker: 'Air Liaison (J3)',
        roleZh: '空中聯絡官',
        lineEn:
          'To be fair, the drone feed couldn’t have confirmed hull markings through that heavy cloud deck. A low-altitude pass was the only reliable check.',
        lineZh: '公允來說，無人機影像在如此厚的雲層下不可能確認艦身編號。低空偵照才是唯一可靠的查證方式。',
      },
      {
        speaker: 'DCOS Ops',
        roleZh: '作戰副參謀長',
        lineEn:
          'Then a coastal relay must have echoed our radar return and masked the real heading. I wish our joint SOP had required dual-sensor confirmation at chokepoints.',
        lineZh: '那麼必定是某處岸基中繼站反射了我們的雷達回波並掩蓋了真實航向。我希望聯合作戰標準作業程序當時就已規定咽喉要道必須採雙感測器確認。',
      },
      {
        speaker: 'Intel Chief (J2)',
        roleZh: '聯參情報處長',
        lineEn:
          'If only the deconfliction log had been updated in real time! That simple oversight cost us a clear positive ID before sunrise.',
        lineZh: '要是當時能即時更新行動防撞與協調紀錄就好了！這個單純的疏漏讓我們錯失了在日出前明確識別目標的機會。',
      },
      {
        speaker: 'Watch Officer',
        roleZh: '戰情值更官',
        lineEn:
          'Had the task group shifted to passive tracking earlier, could the intruder have realized we had locked onto its acoustic signature?',
        lineZh: '如果特遣艦隊當時更早切換為被動追蹤，闖入者是否可能會察覺我們已鎖定它的聲紋特徵？',
      },
      {
        speaker: 'DCOS Ops',
        roleZh: '作戰副參謀長',
        lineEn:
          'It might have, though unlikely at that range. Document every finding without redaction in the internal after-action brief so we tighten the loop before next week’s sortie.',
        lineZh: '有可能，但在該距離下機率不高。請在內部事後檢討簡報中不加刪節地記錄每項發現，以便我們在下週出勤前強化作業閉環。',
      },
    ],
    lessons: [
      {
        id: 'b19-l1',
        lessonNumber: 1,
        titleEn: 'Type 3 Conditionals in After-Action Briefings',
        titleZh: '事後檢討中的第三類過去非真實條件句',
        focusZh: '精準運用 If + had + V-pp 搭配 would / could / might have + V-pp，以客觀還原聯合作戰決策因果鏈。',
        objectivesEn: [
          'Distinguish between certain hypothetical outcomes (would have), capability (could have), and possibility (might have) in AAR statements.',
          'Construct accurate negative Type 3 conditional clauses describing avoided operational failures.',
          'Deliver concise debrief answers addressing counterfactual intelligence scenarios.',
        ],
        patterns: [
          {
            id: 'b19-l1-p1',
            titleEn: 'Type 3 Conditional: Would Have vs. Could Have',
            titleZh: '第三類條件句：結果必然性與可能性區辨',
            tenseTag: 'Past Unreal Conditional',
            formula: 'If + S + had + V-pp, S + would / could / might + have + V-pp',
            affirmative:
              'If J2 had finalized the intelligence fusion package on time, the strike cell could have verified the target coordinates before launch.',
            negative:
              'If the air wing had not coordinated airspace deconfliction, the reconnaissance flight would not have received clearance.',
            question:
              'Might the frigate have detected the submarine earlier if the sea state had stayed calm?',
            shortAnswer: 'Yes, it might have. / No, it still might not have.',
            explanationZh:
              '在軍事覆盤中，主句選用 would have 表示邏輯上「就會發生」的結果；could have 表示「本來有能力／有機會」；might have 則保留不確定性，避免過度武斷。',
            pitfallZh:
              'ECL 常把 if 子句寫成 If we would have known...。務必記住：標準條件子句內不可使用 would have，必須用過去完成式 had + V-pp。',
          },
          {
            id: 'b19-l1-p2',
            titleEn: 'But For / Without + Noun Phrase (Implied Type 3)',
            titleZh: 'But for / Without 代替過去非真實條件子句',
            tenseTag: 'Implied Past Conditional',
            formula: 'But for / Without + NP, S + would / could + have + V-pp',
            affirmative:
              'But for the timely relay from the patrol aircraft, the surface group would have lost contact in the strait.',
            negative:
              'Without dual-source corroboration, the command staff would not have authorized the intercept sortie.',
            question:
              'Would the task force have completed the transit safely without the deconfliction corridor?',
            shortAnswer: 'No, it likely would not have.',
            explanationZh:
              '在高階簡報與書面報告中，But for 或 Without 加上名詞片語可濃縮整個 If it had not been for... 子句，使因果陳述更簡潔有力。',
            pitfallZh:
              'But for 與 Without 後方必須接名詞或動名詞，不可直接接完整子句。主句仍須維持 would / could have + V-pp。',
          },
        ],
      },
      {
        id: 'b19-l2',
        lessonNumber: 2,
        titleEn: 'Expressing Regret & Lessons Learned (Wish / If Only)',
        titleZh: '懊悔與經驗教訓陳述（Wish / If Only）',
        focusZh: '掌握 wish 與 if only 在過去檢討與現行制度落差間的時態對比，並學會搭配 should have 表達專業建議。',
        objectivesEn: [
          'Contrast wish + past simple (present regret) with wish + past perfect (past regret) in debriefings.',
          'Use if only accurately to emphasize critical intelligence or coordination oversights.',
          'Paraphrase past regrets into constructive SOP recommendations using should have + V-pp.',
        ],
        patterns: [
          {
            id: 'b19-l2-p1',
            titleEn: 'Wish + Past Perfect vs. Present Regret Contrast',
            titleZh: 'wish 接過去完成式與過去式之時間對比',
            tenseTag: 'Unreal Wish Contrast',
            formula: 'S + wish(es) + S + had + V-pp (past) / S + V-ed (present)',
            affirmative:
              'The commander wishes the liaison officer had caught the redaction error before distributing the brief.',
            negative:
              'Analysts wish they had not relied on a single transponder feed during last night’s watch.',
            question:
              'Do you wish our division had a larger unmanned surveillance fleet right now?',
            shortAnswer: 'Yes, we certainly wish we did.',
            explanationZh:
              '對「過去」已發生的疏失表遺憾，wish 後必須用 had + V-pp；對「現在」缺乏的資源或狀態表遺憾，wish 後才用過去式（be 動詞通常用 were）。',
            pitfallZh:
              '切勿看到 wish 就一律填過去式。先檢查句子有無 last night、during the exercise、earlier 等過去時間詞，若有則必選 had + V-pp。',
          },
          {
            id: 'b19-l2-p2',
            titleEn: 'If Only & Should Have for Constructive Critique',
            titleZh: 'if only 強調遺憾與 should have 檢討建議',
            tenseTag: 'Past Critique & Regret',
            formula: 'If only + S + had + V-pp / S + should (not) have + V-pp',
            affirmative:
              'If only the watch team had logged the oversight immediately, headquarters could have adjusted the flight plan.',
            negative:
              'The detachment should not have transmitted unencrypted coordinates over an open tactical net.',
            question:
              'Should the intelligence cell have escalated the anomaly to the duty admiral before 0400?',
            shortAnswer: 'Yes, they definitely should have.',
            explanationZh:
              'If only 與 I wish 語法相同，但語氣更強烈；在正式軍事簡報中，建議未來改善做法時，should (not) have + V-pp 比情緒化的 If only 更具專業感。',
            pitfallZh:
              'should have + V-pp 表達「過去應該做卻沒做」，與表推測的 must have + V-pp 語意完全不同，作答時須分辨是「責任檢討」還是「證據推理」。',
          },
        ],
      },
      {
        id: 'b19-l3',
        lessonNumber: 3,
        titleEn: 'Past Modals of Deduction & Evidence Weighting',
        titleZh: '過去情態推測與證據強度分級',
        focusZh: '依據情報可靠度精準選用 must have、may/might/could have 與 couldn’t have，避免過度推論或語意錯誤。',
        objectivesEn: [
          'Rank past modal deductions from near-certainty to impossibility based on technical intelligence.',
          'Differentiate couldn’t have (impossibility) from must not have (rare negative deduction) and didn’t need to.',
          'Formulate hedged intelligence assessments during live command briefings.',
        ],
        patterns: [
          {
            id: 'b19-l3-p1',
            titleEn: 'High-Certainty Deduction: Must Have vs. Couldn’t Have',
            titleZh: '高確定度過去推測：must have 與 couldn’t have',
            tenseTag: 'Past Modal Deduction',
            formula: 'S + must / couldn’t / can’t + have + V-pp',
            affirmative:
              'The foreign vessel must have deactivated its transponder before entering the outer surveillance zone.',
            negative:
              'A commercial trawler couldn’t have maintained twenty-eight knots against that headwind.',
            question:
              'Can that acoustic spike have originated from a routine fishing fleet?',
            shortAnswer: 'No, it definitely couldn’t have.',
            explanationZh:
              '有確鑿證據支持肯定推論時用 must have + V-pp；有物理或情報反證排除某可能時，一律用 couldn’t have 或 can’t have + V-pp。',
            pitfallZh:
              '美軍 ECL 測驗最常考的陷阱是用 mustn’t have 作為 must have 的否定推測。請牢記：過去否定推測務必選 couldn’t have 或 can’t have。',
          },
          {
            id: 'b19-l3-p2',
            titleEn: 'Hedged Deduction: May / Might / Could Have',
            titleZh: '保留性過去推測：may / might / could have',
            tenseTag: 'Hedged Past Deduction',
            formula: 'S + may / might / could + (not) + have + V-pp',
            affirmative:
              'A thermal duct near the strait might have bent the sonar return away from our primary array.',
            negative:
              'The night patrol may not have spotted the low-profile craft in the coastal clutter.',
            question:
              'Could an atmospheric anomaly have triggered the false radar echo?',
            shortAnswer: 'Yes, it easily could have.',
            explanationZh:
              '證據尚未完全閉合時，情報官會以 may have / might have / could have 表達「有此可能」，保留其他假設成立的空間。',
            pitfallZh:
              '注意 could not have（絕不可能發生）與 might not have（有可能沒發生）意思截然不同，閱讀推論題時切忌混淆兩者強度。',
          },
        ],
      },
      {
        id: 'b19-l4',
        lessonNumber: 4,
        titleEn: 'Progressive Deductions & Integrated Intelligence Briefs',
        titleZh: '過去進行推測與綜合軍情簡報整合',
        focusZh: '結合過去完成進行概念（must have been V-ing）與多句因果整合，提升情報評估與覆盤報告流暢度。',
        objectivesEn: [
          'Use modal + have been + V-ing to deduce ongoing actions occurring at a specific past timestamp.',
          'Integrate Type 3 conditionals, wishes, and past deductions into a unified executive AAR paragraph.',
          'Identify subtle modal attitude cues in fast-paced DLIELC listening transcripts.',
        ],
        patterns: [
          {
            id: 'b19-l4-p1',
            titleEn: 'Continuous Past Deduction (Modal + Have Been + V-ing)',
            titleZh: '過去進行狀態推測（情態動詞 + have been + V-ing）',
            tenseTag: 'Past Continuous Deduction',
            formula: 'S + must / might / couldn’t + have been + V-ing',
            affirmative:
              'The hostile platform must have been spoofing GPS signals while transiting the narrow channel.',
            negative:
              'Our shore operator couldn’t have been monitoring the backup channel when the alert sounded.',
            question:
              'Might the reconnaissance aircraft have been flying below radar coverage at that moment?',
            shortAnswer: 'Yes, it very well might have been.',
            explanationZh:
              '當推測焦點是過去「某個時間點正在進行的動作或狀態」時，在 modal + have 後加入 been + V-ing，可更生動精確地還原當時態勢。',
            pitfallZh:
              '注意不可省略 been（不可寫成 must have spoofing），且被動進行式在軍事文本中亦偶爾出現，但 ECL 幾乎集中考主動式 have been V-ing。',
          },
          {
            id: 'b19-l4-p2',
            titleEn: 'Passive Past Modals in Formal Intel Reports',
            titleZh: '正式情報報告中的過去情態被動式',
            tenseTag: 'Passive Past Modal',
            formula: 'S + must / might / should / couldn’t + have been + V-pp',
            affirmative:
              'The classified annex must have been compromised before the courier reached the command bunker.',
            negative:
              'The unverified track should not have been circulated in the morning after-action summary.',
            question:
              'Could the sensor drift have been caused by an unscheduled firmware patch?',
            shortAnswer: 'Yes, it could have been.',
            explanationZh:
              '情報與稽核報告通常聚焦「受影響的系統或文件」而非個人，因此極常使用 modal + have been + V-pp 來維持客觀與正式的被動語氣。',
            pitfallZh:
              '主動式（have + V-pp）與被動式（have been + V-pp）在聽力弱讀時容易混淆；解題時務必先判斷主詞是動作發出者還是承受者。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b19-v13',
        bookId: 19,
        lessonNumber: 1,
        word: 'deconfliction',
        pos: 'n.',
        ipa: '/ˌdiːkənˈflɪkʃən/',
        meaningZh: '行動防撞與空海協調',
        definitionEn:
          'The process of coordinating overlapping military operations, airspace, or routes to prevent friendly interference or collisions.',
        category: 'Naval & Maritime',
        collocations: ['airspace deconfliction', 'deconfliction corridor'],
        exampleEn:
          'Effective deconfliction kept the patrol aircraft and surface combatants clear of each other during night drills.',
        exampleZh: '有效的行動協調確保巡邏機與水面作戰艦在夜間操演期間互不干擾。',
        isNavySpecial: true,
      },
      {
        id: 'b19-v14',
        bookId: 19,
        lessonNumber: 1,
        word: 'fusion',
        pos: 'n.',
        ipa: '/ˈfjuːʒən/',
        meaningZh: '多源情資融合',
        definitionEn:
          'The systematic integration of intelligence data from multiple sensors and agencies into a unified operational picture.',
        category: 'Operations & Routine',
        collocations: ['intelligence fusion', 'cross-domain fusion'],
        exampleEn:
          'The fusion center combined radar, imagery, and open-source feeds to confirm the vessel route.',
        exampleZh: '情資融合中心整合雷達、影像與公開來源情資，確認了該艦航線。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v15',
        bookId: 19,
        lessonNumber: 2,
        word: 'oversight',
        pos: 'n.',
        ipa: '/ˈoʊvərsaɪt/',
        meaningZh: '疏漏；監管（依語境區分）',
        definitionEn:
          'An unintentional failure to notice or perform something required, or official supervision of an activity.',
        category: 'Operations & Routine',
        collocations: ['administrative oversight', 'minor oversight'],
        exampleEn:
          'The delayed log entry turned out to be a procedural oversight rather than a hardware fault.',
        exampleZh: '延遲的紀錄項目後來證實是程序疏漏，而非硬體故障。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v16',
        bookId: 19,
        lessonNumber: 2,
        word: 'redaction',
        pos: 'n.',
        ipa: '/rɪˈdækʃən/',
        meaningZh: '機密遮蔽；刪節處理',
        definitionEn:
          'The censoring or removal of sensitive information from a document prior to broader distribution or release.',
        category: 'Finance & Admin',
        collocations: ['source redaction', 'prior to redaction'],
        exampleEn:
          'Intelligence officers completed strict redaction before sharing the briefing deck with partner observers.',
        exampleZh: '情報官員在將簡報提供給友盟觀察員之前，完成了嚴格的機密刪節處理。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v17',
        bookId: 19,
        lessonNumber: 3,
        word: 'anomaly',
        pos: 'n.',
        ipa: '/əˈnɑːməli/',
        meaningZh: '異常訊跡；航跡異狀',
        definitionEn:
          'Something that deviates from standard, expected, or normal patterns on a sensor or analytical report.',
        category: 'Maintenance & Tech',
        collocations: ['acoustic anomaly', 'detect an anomaly'],
        exampleEn:
          'Analysts flagged an acoustic anomaly three nautical miles west of the designated transit lane.',
        exampleZh: '分析人員在指定航道以西三海浬處標記了一處聲學異常訊跡。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v18',
        bookId: 19,
        lessonNumber: 3,
        word: 'transponder',
        pos: 'n.',
        ipa: '/trænˈspɑːndər/',
        meaningZh: '詢答機；船舶與航空識別發報器',
        definitionEn:
          'An electronic device that automatically emits an identifying signal in response to an incoming interrogation signal.',
        category: 'Naval & Maritime',
        collocations: ['AIS transponder', 'deactivate a transponder'],
        exampleEn:
          'The unidentified freighter went dark after shutting off its transponder outside the harbor approach.',
        exampleZh: '那艘不明貨輪在港區進港航道外關閉詢答機後便從系統中消失。',
        isNavySpecial: true,
      },
      {
        id: 'b19-v19',
        bookId: 19,
        lessonNumber: 4,
        word: 'after-action',
        pos: 'adj.',
        ipa: '/ˌæftər ˈækʃən/',
        meaningZh: '事後檢討的；任務覆盤的',
        definitionEn:
          'Relating to a structured post-operation review designed to evaluate execution and capture lessons learned.',
        category: 'Operations & Routine',
        collocations: ['after-action review', 'after-action report'],
        exampleEn:
          'Every division submitted its after-action assessment within forty-eight hours of mooring.',
        exampleZh: '各部門都在靠泊後四十八小時內提交了事後檢討評估報告。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v20',
        bookId: 19,
        lessonNumber: 4,
        word: 'spoofing',
        pos: 'n.',
        ipa: '/ˈspuːfɪŋ/',
        meaningZh: '訊號欺騙；假目標干擾',
        definitionEn:
          'The deliberate transmission of deceptive navigation, radar, or identity signals to mislead sensors or operators.',
        category: 'Naval & Maritime',
        collocations: ['GPS spoofing', 'electronic spoofing'],
        exampleEn:
          'Counter-electronic teams confirmed that repeated GPS spoofing skewed the initial bearing reports.',
        exampleZh: '反電戰小組證實，反覆的 GPS 訊號欺騙導致初期方位回報出現偏差。',
        isNavySpecial: true,
      },
    ],
  },

  // =========================================================================
  // BOOK 20: Naval Engineering & Propulsion
  // =========================================================================
  {
    bookId: 20,
    dialogueTitle: 'Dry-Dock Propulsion Inspection & Shaft Alignment Brief',
    dialogueSettingZh:
      '左營軍港乾船塢內，輪機長、船塢技師與艦艇長針對推進軸系震動、液壓系統公差與腐蝕防護檢修進行進度簡報。',
    dialogue: [
      {
        speaker: 'Commanding Officer',
        roleZh: '艦長',
        lineEn:
          'Chief, walk me through the propulsion work remaining before we flood the dry-dock on Friday.',
        lineZh: '輪機長，請向我說明週五注水出塢前還剩下哪些推進系統工程。',
      },
      {
        speaker: 'Chief Engineer',
        roleZh: '輪機長',
        lineEn:
          'Sir, the starboard shafting examined yesterday showed slight bearing wear caused by micro-vibration at high RPM.',
        lineZh: '艦長，昨天檢查的右舷傳動軸系顯示出因高轉速微震所造成的輕微軸承磨損。',
      },
      {
        speaker: 'Dockyard Lead',
        roleZh: '船廠技術領班',
        lineEn:
          'We already had the alignment lasers calibrated to naval tolerance specs, and neither of the backup couplings requires replacement.',
        lineZh: '我們已請人員將對心雷射校準至海軍公差規範，且兩具備用聯軸器都不需要更換。',
      },
      {
        speaker: 'Chief Engineer',
        roleZh: '輪機長',
        lineEn:
          'In addition, a significant amount of the piping running beneath the aft bilge showed early salt corrosion, so we got those sections stripped and recoated.',
        lineZh: '此外，位於後艙底下方有相當比例的管線出現早期鹽蝕，因此我們已安排將那些管段除鏽重塗。',
      },
      {
        speaker: 'Commanding Officer',
        roleZh: '艦長',
        lineEn:
          'Good catch. Are all the steering actuators feeding from the main hydraulics panel passing pressure checks?',
        lineZh: '抓得很好。由主液壓控制盤供油的所有舵機致動器都通過壓力測試了嗎？',
      },
      {
        speaker: 'Dockyard Lead',
        roleZh: '船廠技術領班',
        lineEn:
          'Yes, sir. Two-thirds of the diagnostic bench tests are signed off, and the remaining valves tested under load today will finish by 1800.',
        lineZh: '是的，艦長。三分之二的診斷台架測試已簽核完成，其餘今日進行負載測試的閥件將於 1800 時結束。',
      },
      {
        speaker: 'Chief Engineer',
        roleZh: '輪機長',
        lineEn:
          'Before sea trials, I’ll also have the sonar technician inspect the propeller blades modified to reduce cavitation noise.',
        lineZh: '在海試之前，我也會請聲納士檢視那些為降低空蝕噪音而改良的螺旋槳葉片。',
      },
      {
        speaker: 'Commanding Officer',
        roleZh: '艦長',
        lineEn:
          'Make sure every pressure log matches the updated schematic. A number of minor leaks caught now prevents a major casualty underway.',
        lineZh: '務必確保每份壓力紀錄都與更新後的系統圖相符。現在先揪出幾個小漏點，就能避免航行中發生重大機件故障。',
      },
    ],
    lessons: [
      {
        id: 'b20-l1',
        lessonNumber: 1,
        titleEn: 'Active & Passive Reduced Relative Clauses',
        titleZh: '主動與被動分詞簡化關係子句',
        focusZh: '將冗長的 which / that 關係子句精簡為 V-ing（主動進行／功能）或 V-pp（被動狀態／完成），符合海軍技術手冊風格。',
        objectivesEn: [
          'Reduce active relative clauses cleanly into present participle phrases (V-ing) in technical descriptions.',
          'Reduce passive relative clauses into past participle phrases (V-pp) for equipment inspections.',
          'Distinguish active vs. passive participle modifiers accurately on ECL grammar items.',
        ],
        patterns: [
          {
            id: 'b20-l1-p1',
            titleEn: 'Active Reduced Relative Clause (V-ing)',
            titleZh: '主動分詞簡化關係子句（V-ing）',
            tenseTag: 'Reduced Relative (Active)',
            formula: 'Noun + [who/which/that + V] -> Noun + V-ing phrase',
            affirmative:
              'The hydraulic lines supplying the steering actuators operate at three thousand psi.',
            negative:
              'Sensors not transmitting accurate telemetry must be isolated from the control bus.',
            question:
              'Are the pumps draining the aft bilge running on auxiliary power right now?',
            shortAnswer: 'Yes, they are. / No, they are on shore power.',
            explanationZh:
              '當名詞為後方動詞的執行者（主動）時，可省略關係代名詞並將動詞改為 V-ing；否定形式則直接將 not 放在 V-ing 之前。',
            pitfallZh:
              '即使原句是一般現在式（which supply），簡化後仍改用 V-ing（supplying），而非原形或過去式。此外，若名詞後方已有主要動詞，務必留意避免出現雙動詞誤判。',
          },
          {
            id: 'b20-l1-p2',
            titleEn: 'Passive Reduced Relative Clause (V-pp)',
            titleZh: '被動分詞簡化關係子句（V-pp）',
            tenseTag: 'Reduced Relative (Passive)',
            formula: 'Noun + [which/that + be + V-pp] -> Noun + V-pp phrase',
            affirmative:
              'The shafting aligned in the dry-dock met every naval vibration tolerance.',
            negative:
              'Bulkhead seals not approved by QA engineers cannot be installed below the waterline.',
            question:
              'Were the valves retrofitted during the overhaul pressure-tested at full load?',
            shortAnswer: 'Yes, they were. / No, two are still pending.',
            explanationZh:
              '當名詞為動作承受者（被動）時，省略關係代名詞與 be 動詞後留下 V-pp 片語，能大幅提升技術簡報與規格書的資訊密度。',
            pitfallZh:
              'ECL 最常考被動簡化中的 dangling/verb 混淆：例如 The system installed yesterday failed 句中 installed 是過去分詞修飾語，真正的主要動詞是 failed。',
          },
        ],
      },
      {
        id: 'b20-l2',
        lessonNumber: 2,
        titleEn: 'Causative Passive for Maintenance & Contracting',
        titleZh: '使役被動語態於維修與外包作業之應用',
        focusZh: '精熟 have / get + O + V-pp 結構，明確區分「自行檢修」與「委由專業技師或船廠執行」。',
        objectivesEn: [
          'Form causative passive sentences accurately across past, present, future, and modal tenses.',
          'Contrast active causative (have someone do) with passive causative (have something done).',
          'Use get something done appropriately in spoken shipboard maintenance exchanges.',
        ],
        patterns: [
          {
            id: 'b20-l2-p1',
            titleEn: 'Causative Passive (Have / Get + Object + V-pp)',
            titleZh: '使役被動：委請他人完成某項工程或檢修',
            tenseTag: 'Causative Passive',
            formula: 'S + have / get + Object + V-pp (+ by agent)',
            affirmative:
              'The chief engineer had the propulsion shafting aligned to factory tolerance before sea trials.',
            negative:
              'We did not get the aft ballast tank recoated before the typhoon warning arrived.',
            question:
              'Will the fleet have the updated diagnostic schematics verified before commissioning?',
            shortAnswer: 'Yes, it will. / No, QA will verify them afterward.',
            explanationZh:
              'have / get + 受詞 + V-pp 表示「安排他人代為完成某事」（受詞接受動作）。have 語氣較正式，適合報告；get 較口語，常見於艦上對話。',
            pitfallZh:
              '切勿把受詞與 V-pp 顛倒，或誤用原形動詞（不可寫成 have the valve calibrate，必須用 calibrated）。',
          },
          {
            id: 'b20-l2-p2',
            titleEn: 'Active vs. Passive Causative Contrast',
            titleZh: '主動使役與被動使役語態對比',
            tenseTag: 'Causative Contrast',
            formula: 'have + sb + V / get + sb + to V vs. have/get + sth + V-pp',
            affirmative:
              'The dockyard lead had the machinist polish the bearing sleeve, while we got the housing pressure-tested.',
            negative:
              'Do not let an unqualified apprentice disassemble the high-pressure actuator without supervision.',
            question:
              'Did you get the contractor to replace the corroded gasket or just tighten it?',
            shortAnswer: 'We got him to replace it completely.',
            explanationZh:
              '主動使役接「執行人」時，have + 人 + 原形動詞，get + 人 + to + 原形動詞；若受詞是「被處理的物件」，則 have / get 後方一律接 V-pp。',
            pitfallZh:
              'get + 人 必須加 to（get him to inspect），而 have + 人 絕對不可加 to（have him inspect）。這是高階文法題固定考點。',
          },
        ],
      },
      {
        id: 'b20-l3',
        lessonNumber: 3,
        titleEn: 'Advanced Quantifiers & Subject-Verb Agreement',
        titleZh: '高階數量詞與主謂一致精準判讀',
        focusZh: '攻克 a number of vs. the number of、百分比分數詞與 either/neither/each 搭配可數與不可數名詞的動詞單複數規則。',
        objectivesEn: [
          'Distinguish plural agreement with a number of from singular agreement with the number of.',
          'Apply proximity and core-noun agreement rules to fractions, percentages, and quantifier phrases.',
          'Verify countable vs. uncountable engineering nouns (hydraulics, fatigue, telemetry, equipment) correctly.',
        ],
        patterns: [
          {
            id: 'b20-l3-p1',
            titleEn: 'A Number Of vs. The Number Of & Fractions',
            titleZh: 'a number of、the number of 與分數百分比一致性',
            tenseTag: 'Quantifier Agreement',
            formula: 'A number of + Pl. N + Pl. V / The number of + Pl. N + Sg. V',
            affirmative:
              'A number of corrosion patches require sanding, whereas the number of cracked welds remains zero.',
            negative:
              'Two-thirds of the bilge telemetry is not yet feeding into the central monitoring console.',
            question:
              'Is the number of pending dry-dock discrepancies dropping ahead of Friday’s flood?',
            shortAnswer: 'Yes, it is dropping steadily.',
            explanationZh:
              'a number of 意為「許多」，動詞採複數；the number of 意為「……的數量」，主詞核心是 number，動詞必採單數。分數與百分比則取決於 of 後名詞的單複數。',
            pitfallZh:
              '許多學習者只看緊鄰動詞的複數名詞（如 of cracked welds）而誤選複數動詞。務必回頭確認句首究竟是 a number of 還是 the number of。',
          },
          {
            id: 'b20-l3-p2',
            titleEn: 'Each / Neither / Either / None in Technical Specs',
            titleZh: 'each、neither、either 與 none 的嚴格單複數搭配',
            tenseTag: 'Distributive Quantifiers',
            formula: 'Each / Neither of + Pl. N + Sg. V (formal)',
            affirmative:
              'Each of the redundant hydraulic pumps undergoes a weekly diagnostic pressure run.',
            negative:
              'Neither of the starboard actuators passes tolerance when oil temperature drops below specification.',
            question:
              'Does either of the auxiliary generators carry enough load for full propulsion trials?',
            shortAnswer: 'No, neither does on its own.',
            explanationZh:
              '在正式軍事技術與 ECL 測驗標準中，each of、neither of、either of 作主詞時，後接複數名詞，但動詞原則上使用單數形式。',
            pitfallZh:
              '留意 hydraulics（液壓系統）這類以 s 結尾但作為學科或系統整體的詞彙，通常搭配單數動詞，但若指各條液壓管路或作動組件則依語境判別。',
          },
        ],
      },
      {
        id: 'b20-l4',
        lessonNumber: 4,
        titleEn: 'Technical Specification Writing & Participle Precision',
        titleZh: '技術規格整合與分詞修飾精準度',
        focusZh: '整合簡化關係子句與使役結構於工程通報，並辨識具雙重含義之分詞（e.g., running, remaining, fitted）避免語意歧義。',
        objectivesEn: [
          'Eliminate ambiguous modifier attachment when stacking reduced clauses in engineering memos.',
          'Combine technical quantifiers with passive verbs to summarize inspection outcomes concisely.',
          'Parse complex multi-clause Navy maintenance instructions without losing track of the main verb.',
        ],
        patterns: [
          {
            id: 'b20-l4-p1',
            titleEn: 'Noun + Prepositional / Participle Stack Reduction',
            titleZh: '名詞後置分詞與介係詞片語疊加判讀',
            tenseTag: 'Complex Noun Phrase',
            formula: 'Head N + [V-pp / V-ing modifier] + Main Verb',
            affirmative:
              'The diagnostic module mounted inside the forward switchboard monitoring shaft torque automatically logs spikes.',
            negative:
              'No actuator operating outside manufacturer tolerance may remain online during heavy maneuvering.',
            question:
              'Has the updated corrosion coating applied to the aft hull delayed the flood schedule?',
            shortAnswer: 'No, it has not.',
            explanationZh:
              '工程文本常在主詞後連續堆疊兩個修飾片語；解讀時應先「括號隔離」分詞片語，精準找出主詞核心與真正的主要動詞。',
            pitfallZh:
              '若把修飾語中的名詞誤認為主詞（如 switchboard 而非 module），就容易在主謂一致題型選錯動詞。',
          },
          {
            id: 'b20-l4-p2',
            titleEn: 'Quantifier + Of Whom / Of Which Relative Clauses',
            titleZh: '數量詞搭配 of which 的正式關係子句',
            tenseTag: 'Formal Relative Clause',
            formula: 'Noun, quantifier + of which + V ...',
            affirmative:
              'The yard inspected twelve hydraulic valves, half of which required immediate seal replacement.',
            negative:
              'We archived forty schematic sheets, none of which showed signs of unauthorized edits.',
            question:
              'How many of the shafting bearings, most of which arrived yesterday, passed laser inspection?',
            shortAnswer: 'All of them passed without issue.',
            explanationZh:
              '高階報告常用「數量詞 + of which / of whom」取代並列的 and most of them，使技術數據交代更緊湊且符合學術與軍務寫作水準。',
            pitfallZh:
              '逗號後只能寫 half of which，不可寫成 half of them（會造成兩句無連接詞的 comma splice 錯誤）。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b20-v13',
        bookId: 20,
        lessonNumber: 1,
        word: 'actuator',
        pos: 'n.',
        ipa: '/ˈæktʃuˌeɪtər/',
        meaningZh: '致動器；執行機構',
        definitionEn:
          'A mechanical or hydraulic device that converts control energy into precise physical movement of a valve or rudder.',
        category: 'Maintenance & Tech',
        collocations: ['hydraulic actuator', 'steering actuator'],
        exampleEn:
          'Technicians replaced the leaking actuator controlling the port stabilizer fin.',
        exampleZh: '技師更換了控制左舷穩定翼且發生滲漏的致動器。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v14',
        bookId: 20,
        lessonNumber: 1,
        word: 'shafting',
        pos: 'n.',
        ipa: '/ˈʃæftɪŋ/',
        meaningZh: '傳動軸系',
        definitionEn:
          'The assembly of rotating metal shafts that transmits mechanical power from a ship engine to its propeller.',
        category: 'Naval & Maritime',
        collocations: ['propulsion shafting', 'starboard shafting'],
        exampleEn:
          'Laser alignment confirmed that the main shafting remained within acceptable vibration limits.',
        exampleZh: '雷射對心確認主傳動軸系維持在可接受的震動範圍內。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v15',
        bookId: 20,
        lessonNumber: 2,
        word: 'dry-dock',
        pos: 'n.',
        ipa: '/ˈdraɪ dɑːk/',
        meaningZh: '乾船塢（進塢大修設施）',
        definitionEn:
          'A narrow watertight basin that can be pumped dry to allow construction, inspection, or repair of a ship hull below the waterline.',
        category: 'Naval & Maritime',
        collocations: ['flood the dry-dock', 'scheduled dry-dock'],
        exampleEn:
          'The destroyer entered dry-dock for a six-week hull inspection and sonar dome upgrade.',
        exampleZh: '該驅逐艦進入乾船塢進行為期六週的船殼檢驗與聲納罩升級工程。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v16',
        bookId: 20,
        lessonNumber: 2,
        word: 'tolerance',
        pos: 'n.',
        ipa: '/ˈtɑːlərəns/',
        meaningZh: '公差；容許誤差',
        definitionEn:
          'The permissible limit of variation in a physical dimension, pressure reading, or alignment measurement.',
        category: 'Maintenance & Tech',
        collocations: ['within tolerance', 'tight tolerance'],
        exampleEn:
          'Every turbine blade measured after machining stayed comfortably within factory tolerance.',
        exampleZh: '加工後量測的每一片渦輪葉片都穩妥維持在原廠公差範圍內。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v17',
        bookId: 20,
        lessonNumber: 3,
        word: 'corrosion',
        pos: 'n.',
        ipa: '/kəˈroʊʒən/',
        meaningZh: '腐蝕；鏽蝕',
        definitionEn:
          'The gradual deterioration of metal caused by chemical reaction with seawater, salt air, or moisture.',
        category: 'Maintenance & Tech',
        collocations: ['salt corrosion', 'corrosion control'],
        exampleEn:
          'Proactive corrosion control extends hull service life in high-salinity tropical waters.',
        exampleZh: '主動防蝕管制能延長艦體在高鹽度熱帶海域的服役壽命。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v18',
        bookId: 20,
        lessonNumber: 3,
        word: 'hydraulics',
        pos: 'n.',
        ipa: '/haɪˈdrɔːlɪks/',
        meaningZh: '液壓系統；流體動力學',
        definitionEn:
          'Engineering systems that transmit force and motion using pressurized fluid.',
        category: 'Maintenance & Tech',
        collocations: ['main hydraulics', 'hydraulics failure'],
        exampleEn:
          'High-pressure hydraulics drives the aircraft elevator and anchor windlass aboard the flagship.',
        exampleZh: '高壓液壓系統驅動旗艦上的飛機升降梯與起錨機。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v19',
        bookId: 20,
        lessonNumber: 4,
        word: 'bilge',
        pos: 'n.',
        ipa: '/bɪldʒ/',
        meaningZh: '艙底；船底污水槽',
        definitionEn:
          'The lowest interior compartment of a ship hull where seepage water and oil runoff naturally collect.',
        category: 'Naval & Maritime',
        collocations: ['aft bilge', 'bilge pump'],
        exampleEn:
          'Watchstanders test the bilge pumps twice daily to ensure no oil sheen accumulates below deck.',
        exampleZh: '值更人員每日兩次測試艙底抽水泵，確保甲板下方沒有油膜積聚。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v20',
        bookId: 20,
        lessonNumber: 4,
        word: 'diagnostic',
        pos: 'adj.',
        ipa: '/ˌdaɪəɡˈnɑːstɪk/',
        meaningZh: '診斷的；故障檢測的',
        definitionEn:
          'Designed to identify the root cause of a mechanical malfunction, electronic error, or system defect.',
        category: 'Maintenance & Tech',
        collocations: ['diagnostic test', 'diagnostic log'],
        exampleEn:
          'The automated diagnostic routine isolated the voltage drop to a single faulty relay.',
        exampleZh: '自動化故障檢測程序將壓降問題鎖定在單一故障繼電器上。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 21: Strategic Policy & Command Briefings
  // =========================================================================
  {
    bookId: 21,
    dialogueTitle: 'Fleet Modernization & Budget Authorization Briefing',
    dialogueSettingZh:
      '國防部戰略規劃簡報室：艦隊指揮官、聯參計畫處長與資源籌獲官共同審核跨年度戰備預算與關鍵交付里程碑。',
    dialogue: [
      {
        speaker: 'Fleet Commander',
        roleZh: '艦隊指揮官',
        lineEn:
          'Before we forward the FY28 modernization package, the ministry stipulates that every procurement milestone tie directly to measurable readiness.',
        lineZh: '在我們呈送 2028 會計年度現代化方案之前，部裡明文規定每項籌獲里程碑都必須直接對應可量化的戰備整備度。',
      },
      {
        speaker: 'Plans Director (J5)',
        roleZh: '聯參計畫處長',
        lineEn:
          'Agreed, Admiral. The new directive insists that each regional command submit its littoral defense requirements without delay.',
        lineZh: '同意，將軍。新頒指導方針強烈要求各區域指揮部立即提交其濱海防衛需求。',
      },
      {
        speaker: 'Acquisition Lead',
        roleZh: '軍品籌獲主管',
        lineEn:
          'It is imperative that the interagency committee release final authorization by Q3; otherwise, the shipyard will lose our production slot.',
        lineZh: '跨部會委員會務必在第三季前核發最終授權；否則造船廠將取消我們的生產檔期。',
      },
      {
        speaker: 'Fleet Commander',
        roleZh: '艦隊指揮官',
        lineEn:
          'I also recommend that our staff ensure accountability across both vendor testing and crew certification—no skipped sea-acceptance gates.',
        lineZh: '我也建議幕僚群確保廠商測試與艦員認證兩端都落實權責——絕不可省略任何海上驗收關卡。',
      },
      {
        speaker: 'Plans Director (J5)',
        roleZh: '聯參計畫處長',
        lineEn:
          'By the end of Q4, the task force will have ratified the updated deterrence doctrine and circulated the unclassified summary.',
        lineZh: '到了第四季結束時，特遣專案小組將會正式核定更新後的嚇阻準則，並分發非機密摘要。',
      },
      {
        speaker: 'Acquisition Lead',
        roleZh: '軍品籌獲主管',
        lineEn:
          'And by next September, technicians will have been upgrading the flagship combat system for nearly fourteen consecutive months.',
        lineZh: '而到了明年九月，技術團隊將已連續升級旗艦作戰系統將近十四個月。',
      },
      {
        speaker: 'Fleet Commander',
        roleZh: '艦隊指揮官',
        lineEn:
          'Excellent. It is vital that our public messaging not signal premature escalation while we expedite these defensive upgrades.',
        lineZh: '很好。在我們加速推動這些防衛升級的同時，對外訊息絕不可釋出過早升溫的訊號，這一點至關重要。',
      },
      {
        speaker: 'Plans Director (J5)',
        roleZh: '聯參計畫處長',
        lineEn:
          'Understood, sir. By the time the minister briefs parliament in October, our entire team will have aligned every budget line with the joint roadmap.',
        lineZh: '了解，長官。到了十月部長向國會簡報之時，我們整個團隊將會把每一筆預算科目都對齊聯合作戰藍圖。',
      },
    ],
    lessons: [
      {
        id: 'b21-l1',
        lessonNumber: 1,
        titleEn: 'Mandative Subjunctive After Policy Verbs',
        titleZh: '政策命令動詞後之原形假設語氣',
        focusZh: '在 demand / insist / stipulate / recommend / mandate / propose + that 子句中，一律使用動詞原形（含 be）。',
        objectivesEn: [
          'Use bare-infinitive verbs accurately after mandative verbs regardless of subject person or tense.',
          'Form negative subjunctive clauses properly with not + base verb (never don’t/doesn’t).',
          'Apply passive subjunctive (be + V-pp) in official military directives and policy summaries.',
        ],
        patterns: [
          {
            id: 'b21-l1-p1',
            titleEn: 'Active Mandative Subjunctive (Verb + That + S + V-base)',
            titleZh: '主動命令假設語氣（第三人稱單數亦用原形）',
            tenseTag: 'Mandative Subjunctive',
            formula: 'S + insist/mandate/stipulate/recommend + that + S + (not) + V-base',
            affirmative:
              'The directive stipulates that the flagship submit weekly readiness logs to fleet headquarters.',
            negative:
              'The admiral demanded that the interagency panel not delay the procurement authorization.',
            question:
              'Did the policy review recommend that each unit revise its littoral patrol schedule?',
            shortAnswer: 'Yes, it strongly recommended that we do.',
            explanationZh:
              '表達命令、要求、建議或明文規定時，that 子句中的動詞維持「原形」，不受主詞為第三人稱單數或主要動詞為過去式所影響。',
            pitfallZh:
              'ECL 最常誘騙考生寫出 submits 或 does not delay。務必記住：假設語氣否定只需在原形動詞前直接加 not，絕對不可加 do / does / did。',
          },
          {
            id: 'b21-l1-p2',
            titleEn: 'Passive Mandative Subjunctive (Be + V-pp)',
            titleZh: '被動命令假設語氣（be + V-pp）',
            tenseTag: 'Passive Subjunctive',
            formula: 'S + mandate/request/propose + that + Object + (not) + be + V-pp',
            affirmative:
              'The new charter mandates that every defense milestone be audited by an independent board.',
            negative:
              'Headquarters insisted that sensitive deterrence figures not be released prior to ratification.',
            question:
              'Does the contract require that final acceptance trials be completed before payment?',
            shortAnswer: 'Yes, it strictly requires that they be.',
            explanationZh:
              '正式公文與戰略政策偏好被動語氣，因此 that 子句常出現 be + V-pp（而不是 is/are/was + V-pp），是鑑別度極高之高階句型。',
            pitfallZh:
              '若選項同時出現 is audited、be audited 與 will be audited，看到 mandate / insist / require 引導的 that 子句應優先鎖定原形 be audited。',
          },
        ],
      },
      {
        id: 'b21-l2',
        lessonNumber: 2,
        titleEn: 'Subjunctive After Impersonal Adjectives & Nouns',
        titleZh: '非人稱形容詞與需求名詞後之假設語氣',
        focusZh: '熟練 It is imperative / vital / essential / critical that... 以及 recommendation / requirement that... 的原形規則。',
        objectivesEn: [
          'Apply the subjunctive accurately after evaluative adjectives of urgency and necessity.',
          'Recognize noun-clause triggers (requirement, stipulation, directive, proposal) introducing bare-infinitive verbs.',
          'Contrast mandative urgent adjectives with factual adjectives (certain, likely) that take normal tenses.',
        ],
        patterns: [
          {
            id: 'b21-l2-p1',
            titleEn: 'It Is Imperative / Vital / Crucial That + S + V-base',
            titleZh: '迫切性形容詞句型後之假設語氣',
            tenseTag: 'Adjective Subjunctive',
            formula: 'It is imperative / vital / essential / critical + that + S + (not) + be / V-base',
            affirmative:
              'It is imperative that the authorization committee approve the littoral upgrade before Q3 closes.',
            negative:
              'It is vital that our public statement not misrepresent the joint exercise objective.',
            question:
              'Is it essential that every procurement officer complete compliance training this quarter?',
            shortAnswer: 'Yes, it is absolutely essential.',
            explanationZh:
              '當形容詞表達「迫切、必要、關鍵」（imperative, vital, essential, urgent, crucial, mandatory）時，that 子句動詞同樣維持原形（含 be）。',
            pitfallZh:
              '相反地，若形容詞表達「事實可能性」（likely, clear, obvious, certain），如 It is likely that the budget passes / will pass，則不可套用強制原形規則。',
          },
          {
            id: 'b21-l2-p2',
            titleEn: 'Policy Nouns + That + S + V-base',
            titleZh: '政策與建議名詞後接原形假設子句',
            tenseTag: 'Noun Clause Subjunctive',
            formula: 'The requirement / recommendation / mandate + that + S + V-base',
            affirmative:
              'The commander’s stipulation that every watch officer certify in littoral tactics takes effect Monday.',
            negative:
              'Our firm recommendation that the vendor not alter the baseline code was accepted.',
            question:
              'Was the proposal that joint readiness metrics be standardized approved by the council?',
            shortAnswer: 'Yes, it was ratified unanimously.',
            explanationZh:
              '要求類名詞（requirement, mandate, proposal, stipulation, suggestion, directive）後方接同位語 that 子句時，仍須延續假設語氣規則。',
            pitfallZh:
              '主詞與主要動詞（如 stipulation ... takes effect）中間被長長的 that 子句隔開時，務必確認內層子句用原形（certify），外層主句仍須符合正常主謂一致（takes）。',
          },
        ],
      },
      {
        id: 'b21-l3',
        lessonNumber: 3,
        titleEn: 'Future Perfect for Strategic Milestones & Deadlines',
        titleZh: '未來完成式與戰略里程碑規劃',
        focusZh: '搭配 by / by the end of / by the time 引導之截止點，以 will have + V-pp 精準表達屆時已達成的成果。',
        objectivesEn: [
          'Distinguish Future Perfect (completed by a deadline) from Future Simple (happening at a time).',
          'Use present simple (never will) inside by the time / once time clauses paired with Future Perfect.',
          'Draft crisp strategic milestone timelines using passive future perfect (will have been + V-pp).',
        ],
        patterns: [
          {
            id: 'b21-l3-p1',
            titleEn: 'Future Perfect Active & Passive (Will Have + V-pp)',
            titleZh: '未來完成式：於未來截止點前已達成之項目',
            tenseTag: 'Future Perfect',
            formula: 'By + future time, S + will (not) + have + (been) + V-pp',
            affirmative:
              'By Q4, the task force will have ratified the revised deterrence doctrine and brief template.',
            negative:
              'The shipyard will not have completed hull integration by the original October target.',
            question:
              'Will the authorization package have been signed by the time the admiral departs?',
            shortAnswer: 'Yes, it will have been. / No, it won’t have been.',
            explanationZh:
              '看到「by + 未來時間點」或「by the time + 現在式子句」且強調結果「屆時已完工或生效」，標準時態即為未來完成式 will have + V-pp。',
            pitfallZh:
              '不可寫成 By the time the minister will brief parliament...。時間副詞子句內一律使用現在簡單式（briefs），主句才用 will have + V-pp。',
          },
          {
            id: 'b21-l3-p2',
            titleEn: 'By vs. Until with Future Deadlines',
            titleZh: '介係詞 by 與 until 在專案時程中之區辨',
            tenseTag: 'Deadline Prepositions',
            formula: 'by + deadline (completion point) vs. until + end time (continuous state)',
            affirmative:
              'Procurement teams will hold vendor bids open until Friday and will have selected the winner by Monday.',
            negative:
              'No live munitions test may begin until the interagency safety waiver is issued.',
            question:
              'Will the fleet maintain heightened readiness until the diplomatic talks conclude?',
            shortAnswer: 'Yes, until both sides sign the accord.',
            explanationZh:
              'by 強調「不遲於該時間點完成一次動作或里程碑」，常配未來完成式；until 強調「某狀態持續到該時間點為止」，常配簡單或進行時態。',
            pitfallZh:
              '不可寫成 We will have maintained readiness until Friday（語意混雜）。若表達「完成期限」用 by；表達「持續至何時」用 until。',
          },
        ],
      },
      {
        id: 'b21-l4',
        lessonNumber: 4,
        titleEn: 'Future Perfect Continuous & Executive Cadence',
        titleZh: '未來完成進行式與高階指揮簡報節奏',
        focusZh: '使用 will have been + V-ing 強調至未來某時刻已持續多久的戰備部署或升級作業，強化高階簡報精準度。',
        objectivesEn: [
          'Apply Future Perfect Continuous with for + duration and by + future reference point.',
          'Contrast ongoing duration (will have been running) with finished quantity (will have delivered).',
          'Synthesize policy requirements and milestone forecasts in a cohesive executive command briefing.',
        ],
        patterns: [
          {
            id: 'b21-l4-p1',
            titleEn: 'Future Perfect Continuous (Duration up to a Future Point)',
            titleZh: '未來完成進行式：計算至未來某點已持續之時間',
            tenseTag: 'Future Perfect Continuous',
            formula: 'By + future time, S + will have been + V-ing + for + duration',
            affirmative:
              'By next September, engineers will have been upgrading the flagship radar suite for fourteen months.',
            negative:
              'When FY28 begins, the new squadrons will not have been operating long enough for full certification.',
            question:
              'How long will the task group have been patrolling the littoral zone by month’s end?',
            shortAnswer: 'For nearly six consecutive weeks.',
            explanationZh:
              '當句中同時出現「by + 未來參考點」以及「for + 一段持續時間」時，表示該行動在該時間點前仍在持續進行，最適合使用未來完成進行式。',
            pitfallZh:
              '狀態動詞（如 know, own, belong, remain）通常不採進行式；遇到狀態動詞時仍應退回未來完成式（will have remained）。',
          },
          {
            id: 'b21-l4-p2',
            titleEn: 'Executive Timeline Contrast: Completed Count vs. Elapsed Time',
            titleZh: '簡報時間軸對比：完成數量 vs. 持續時長',
            tenseTag: 'Future Aspect Contrast',
            formula: 'will have + V-pp (+ count/result) vs. will have been + V-ing (+ for duration)',
            affirmative:
              'By June, we will have commissioned two frigates and will have been testing the third hull for ninety days.',
            negative:
              'We will not have closed the budget gap unless authorization clears before the recess.',
            question:
              'By year-end, will the academy have trained more officers than last cycle?',
            shortAnswer: 'Yes, it will have graduated over three hundred.',
            explanationZh:
              '指揮官簡報常在同一句並列兩種進度指標：「已完成幾項」用未來完成式，「已持續測試多久」用未來完成進行式，邏輯層次極為清晰。',
            pitfallZh:
              '不可把帶有明確完成數量的句子（如 commission two frigates）硬改成進行式，否則會模糊是否已經真正交艦。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b21-v13',
        bookId: 21,
        lessonNumber: 1,
        word: 'stipulate',
        pos: 'v.',
        ipa: '/ˈstɪpjuleɪt/',
        meaningZh: '明文規定；載明要求',
        definitionEn:
          'To demand or specify a condition officially as part of an agreement, law, or military directive.',
        category: 'Finance & Admin',
        collocations: ['explicitly stipulate', 'stipulate that'],
        exampleEn:
          'The contract stipulates that the shipyard deliver sea-trial telemetry within seven days.',
        exampleZh: '合約明文規定造船廠必須在七天內交付海試遙測數據。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v14',
        bookId: 21,
        lessonNumber: 1,
        word: 'authorization',
        pos: 'n.',
        ipa: '/ˌɔːθərəˈzeɪʃən/',
        meaningZh: '授權；核准（尤指國防撥款）',
        definitionEn:
          'Official permission, legal approval, or legislative endorsement enabling an action or expenditure.',
        category: 'Finance & Admin',
        collocations: ['budget authorization', 'final authorization'],
        exampleEn:
          'Parliament granted funding authorization for two upgraded maritime patrol aircraft.',
        exampleZh: '國會核准了兩架升級型海上巡邏機的經費授權。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v15',
        bookId: 21,
        lessonNumber: 2,
        word: 'imperative',
        pos: 'adj.',
        ipa: '/ɪmˈperətɪv/',
        meaningZh: '極為迫切的；當務之急的',
        definitionEn:
          'Of vital importance; requiring immediate attention or mandatory compliance.',
        category: 'Operations & Routine',
        collocations: ['it is imperative that', 'strategic imperative'],
        exampleEn:
          'It is imperative that all units align their radio crypto keys prior to joint maneuvers.',
        exampleZh: '所有單位在聯合演習前對齊無線電加密金鑰是當務之急。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v16',
        bookId: 21,
        lessonNumber: 2,
        word: 'interagency',
        pos: 'adj.',
        ipa: '/ˌɪntərˈeɪdʒənsi/',
        meaningZh: '跨部會的',
        definitionEn:
          'Involving coordination, authority, or shared operations between two or more government agencies.',
        category: 'Finance & Admin',
        collocations: ['interagency committee', 'interagency coordination'],
        exampleEn:
          'An interagency review panel vetted the export license for the radar components.',
        exampleZh: '跨部會審查小組審核了這批雷達零組件的出口許可。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v17',
        bookId: 21,
        lessonNumber: 3,
        word: 'milestone',
        pos: 'n.',
        ipa: '/ˈmaɪlstoʊn/',
        meaningZh: '關鍵里程碑',
        definitionEn:
          'A significant checkpoint, event, or deliverable marking measurable progress in a program schedule.',
        category: 'Operations & Routine',
        collocations: ['key milestone', 'meet a milestone'],
        exampleEn:
          'Completing live-fire acceptance testing represents the final milestone before fleet delivery.',
        exampleZh: '完成實彈驗收測試是交付艦隊前的最後一個關鍵里程碑。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v18',
        bookId: 21,
        lessonNumber: 3,
        word: 'readiness',
        pos: 'n.',
        ipa: '/ˈredinəs/',
        meaningZh: '戰備整備度',
        definitionEn:
          'The state of being fully prepared, equipped, trained, and staffed to execute assigned military missions.',
        category: 'Naval & Maritime',
        collocations: ['fleet readiness', 'combat readiness'],
        exampleEn:
          'Quarterly inspections keep destroyer squadrons at peak combat readiness year-round.',
        exampleZh: '每季督檢使驅逐艦隊全年維持在高峰戰備整備狀態。',
        isNavySpecial: true,
      },
      {
        id: 'b21-v19',
        bookId: 21,
        lessonNumber: 4,
        word: 'littoral',
        pos: 'adj.',
        ipa: '/ˈlɪtərəl/',
        meaningZh: '濱海的；近岸作戰的',
        definitionEn:
          'Relating to or operating within coastal waters, archipelagos, and adjacent shore zones.',
        category: 'Naval & Maritime',
        collocations: ['littoral defense', 'littoral waters'],
        exampleEn:
          'Fast missile craft bolster deterrence inside complex shallow littoral waters.',
        exampleZh: '飛彈快艇能強化複雜淺水濱海區域的嚇阻力量。',
        isNavySpecial: true,
      },
      {
        id: 'b21-v20',
        bookId: 21,
        lessonNumber: 4,
        word: 'procurement',
        pos: 'n.',
        ipa: '/prəˈkjʊrmənt/',
        meaningZh: '籌獲；軍品採購',
        definitionEn:
          'The structured official process of sourcing, contracting, and acquiring military equipment or services.',
        category: 'Finance & Admin',
        collocations: ['defense procurement', 'procurement cycle'],
        exampleEn:
          'Transparent procurement safeguards taxpayer funds and shortens delivery timelines.',
        exampleZh: '透明的採購制度能保障公帑運用並縮短交貨期程。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 22: Crisis Response & Damage Control
  // =========================================================================
  {
    bookId: 22,
    dialogueTitle: 'Heavy-Weather Hull Breach & Damage Control Central',
    dialogueSettingZh:
      '颱風外圍環流強風暴雨（squall）期間，損害管制中心（DC Central）内副艦長、損管官與醫官協作處置破口進水、局部斷電與傷員後送。',
    dialogue: [
      {
        speaker: 'Executive Officer',
        roleZh: '副艦長',
        lineEn:
          'DC Central, report status on compartment 3-A. If we had sealed that hatch two minutes earlier, we wouldn’t be pumping this hard right now.',
        lineZh: '損管中心，回報 3-A 艙間狀況。如果我們當時提早兩分鐘封閉那道水密門，現在就不必如此全力抽水了。',
      },
      {
        speaker: 'DCA',
        roleZh: '損管官',
        lineEn:
          'Sir, shoring timbers are locked against the forward bulkhead, and continuous dewatering has cut the flood level by half.',
        lineZh: '副艦長，頂撐加固木柱已鎖緊在前艙壁上，持續抽水排洪作業已讓積水高度下降一半。',
      },
      {
        speaker: 'Electrical Officer',
        roleZh: '電機官',
        lineEn:
          'Despite the brief blackout in the aft switchboard, emergency diesels prevented a cascading failure across the propulsion bus.',
        lineZh: '儘管後配電盤發生短暫斷電，緊急柴油發電機仍阻止了推進匯流排出現連鎖故障。',
      },
      {
        speaker: 'Executive Officer',
        roleZh: '副艦長',
        lineEn:
          'Well executed. Should the squall worsen before 0400, shift non-essential lighting off immediately so steering retains full priority.',
        lineZh: '幹得好。若 0400 時前暴風颮進一步惡化，立即切斷非必要照明，確保舵機保有最高供電優先權。',
      },
      {
        speaker: 'Medical Officer',
        roleZh: '醫官',
        lineEn:
          'One sailor pulled from the wet passageway is showing mild hypothermia, whereas the other two crew members have only minor bruises.',
        lineZh: '一名從積水走道救出的水兵出現輕微失溫症狀，而另外兩名官兵則僅有輕微擦傷。',
      },
      {
        speaker: 'DCA',
        roleZh: '損管官',
        lineEn:
          'Had the repair locker not stowed thermal blankets near frame forty, stabilization would have taken far longer.',
        lineZh: '若當時損管櫃未在四十號肋骨附近備妥保溫毯，穩態處置作業將會耗時久得多。',
      },
      {
        speaker: 'Medical Officer',
        roleZh: '醫官',
        lineEn:
          'Although helicopter medevac remains suspended in forty-knot gusts, our sickbay can monitor him safely until daylight.',
        lineZh: '雖然四十節強陣風使直升機醫療後送仍處於暫停狀態，我們的醫務室仍能安全監護他直到天亮。',
      },
      {
        speaker: 'Executive Officer',
        roleZh: '副艦長',
        lineEn:
          'Were the list to exceed seven degrees, we would jettison topside cargo at once. For now, keep the watertight envelope tight and log every pressure reading.',
        lineZh: '倘若艦體傾側超過七度，我們將立刻拋棄上層甲板貨物。目前請務必維持水密完整並記錄每一筆壓力讀數。',
      },
    ],
    lessons: [
      {
        id: 'b22-l1',
        lessonNumber: 1,
        titleEn: 'Mixed Conditionals: Cross-Time Cause & Result',
        titleZh: '混合條件句：跨時間因果連動',
        focusZh: '精熟「過去條件 → 現在結果」與「現在常態條件 → 過去結果」兩種跨時態混合句，精準描述危機處置連鎖效應。',
        objectivesEn: [
          'Combine past perfect if-clauses with present unreal results (would + V-base) accurately.',
          'Use past simple if-clauses for ongoing traits/defects paired with past unreal results (would have + V-pp).',
          'Recognize present time markers (now, currently, right now) that trigger mixed rather than pure Type 3 endings.',
        ],
        patterns: [
          {
            id: 'b22-l1-p1',
            titleEn: 'Past Condition → Present Result Mixed Conditional',
            titleZh: '混合條件句（一）：過去動作導致現在狀態',
            tenseTag: 'Mixed Conditional',
            formula: 'If + S + had + V-pp, S + would / could + V-base (+ now / right now)',
            affirmative:
              'If the watch had closed the hatch earlier, compartment 3-A would be dry right now.',
            negative:
              'If the crew had not begun dewatering at once, the frigate would not be upright now.',
            question:
              'Would the aft board still be offline now if the emergency diesel had failed?',
            shortAnswer: 'Yes, it definitely would be.',
            explanationZh:
              '條件發生在「過去」（had + V-pp），但結果持續影響到「現在」（would + 原形動詞，常配 now, today, still），必須採用混合條件句而非純第三類條件句。',
            pitfallZh:
              'ECL 最常故意在主句放 right now 或 still，誘導誤選 would have been。解題時務必同時檢查 if 子句與主句各自的時間副詞。',
          },
          {
            id: 'b22-l1-p2',
            titleEn: 'Present State → Past Result Mixed Conditional',
            titleZh: '混合條件句（二）：常態特質導致過去結果',
            tenseTag: 'Mixed Conditional (Reverse)',
            formula: 'If + S + were / V-ed, S + would / could + have + V-pp',
            affirmative:
              'If the ship were less resilient, the hull breach would have caused a total blackout.',
            negative:
              'If the team did not drill shoring weekly, they would not have contained the leak so quickly.',
            question:
              'Would medevac have launched if the vessel carried a heavier deck crane?',
            shortAnswer: 'No, sea state still would have blocked it.',
            explanationZh:
              '當 if 子句描述艦艇或團隊「一向如此的常態屬性」（如韌性、平時訓練習慣），卻導致「過去某次事件」的結果時，if 用過去式，主句用 would have + V-pp。',
            pitfallZh:
              '此結構常讓人誤以為時態不一致而錯改；其實只要因果本身橫跨「長期特質」與「過去單次事件」，就是完全道地的混合條件句。',
          },
        ],
      },
      {
        id: 'b22-l2',
        lessonNumber: 2,
        titleEn: 'Inverted Conditionals Without If',
        titleZh: '省略 If 之倒裝條件句（Had / Should / Were）',
        focusZh: '高階指揮與應變命令中，將 had、should、were 移至句首省略 if，展現正式且緊急的條件判斷。',
        objectivesEn: [
          'Invert Type 3, Type 1 contingency, and Type 2 hypothetical clauses cleanly by fronting Had, Should, or Were.',
          'Form negative inverted conditionals properly without contracting had/should/were + not at the front.',
          'Paraphrase standard if-clauses into crisp executive contingency orders.',
        ],
        patterns: [
          {
            id: 'b22-l2-p1',
            titleEn: 'Had + S + V-pp & Should + S + V-base Inversion',
            titleZh: 'Had（過去假設）與 Should（未來應變）句首倒裝',
            tenseTag: 'Inverted Conditional',
            formula: 'Had + S + (not) + V-pp, ... / Should + S + (not) + V-base, ...',
            affirmative:
              'Should the squall intensify before midnight, shut down non-essential circuits immediately.',
            negative:
              'Had the repair party not placed the shoring timbers, the bulkhead would have buckled.',
            question:
              'Should communications drop out completely, which backup frequency must teams monitor?',
            shortAnswer: 'Shift immediately to the VHF guard channel.',
            explanationZh:
              'Had 放句首代替 If S had...（表過去反事實）；Should 放句首代替 If S should...（表萬一未來發生，語氣正式且常用於應變命令）。',
            pitfallZh:
              '倒裝句的否定不可寫成 Hadn’t the crew...（雖然口語偶爾聽到，但 ECL 正式語法一律採 Had the crew not...）。',
          },
          {
            id: 'b22-l2-p2',
            titleEn: 'Were + S + To V / Adjective Inversion',
            titleZh: 'Were 句首倒裝（低機率假設與嚴重情境）',
            tenseTag: 'Inverted Type 2',
            formula: 'Were + S + (not) + to V / adj., S + would + V-base',
            affirmative:
              'Were the list to exceed seven degrees, we would jettison topside cargo immediately.',
            negative:
              'Were the watertight envelope not intact, the ship could not survive a prolonged gale.',
            question:
              'Were a secondary fire to erupt aft, how rapidly could locker two respond?',
            shortAnswer: 'Within ninety seconds under general quarters.',
            explanationZh:
              'Were + 主詞 + to + 原形動詞用來描述「未來機率不高但後果重大」的假設情境，在損管計畫與危機兵推中極為常見。',
            pitfallZh:
              '一般動詞不可直接倒裝（不可寫成 Exceeded the list seven degrees），必須藉助 Were ... to exceed 才能省略 if。',
          },
        ],
      },
      {
        id: 'b22-l3',
        lessonNumber: 3,
        titleEn: 'Concession Clauses: Although vs. Despite vs. In Spite Of',
        titleZh: '讓步轉折句構：從屬子句與介係詞片語精準區隔',
        focusZh: '精熟 although / even though 接完整子句，以及 despite / in spite of 接名詞片語或 the fact that 的正式轉換。',
        objectivesEn: [
          'Distinguish clause connectors (although, even though, though) from prepositional connectors (despite, in spite of).',
          'Avoid the high-frequency double-conjunction error (although ... but).',
          'Apply despite the fact that accurately in formal damage control and weather reports.',
        ],
        patterns: [
          {
            id: 'b22-l3-p1',
            titleEn: 'Although / Even Though vs. Despite / In Spite Of',
            titleZh: 'although / even though 與 despite / in spite of 對比',
            tenseTag: 'Concession Clauses',
            formula: 'Although + S + V, S + V vs. Despite / In spite of + NP / V-ing, S + V',
            affirmative:
              'Despite the brief blackout, emergency diesels kept the steering gear energized.',
            negative:
              'Even though helicopter medevac could not launch, the corpsmen did not lose patient stability.',
            question:
              'Did dewatering stay on pace in spite of the forty-knot squall?',
            shortAnswer: 'Yes, it did thanks to portable pumps.',
            explanationZh:
              'although / even though 為連接詞，後面接「主詞 + 動詞」；despite / in spite of 為介係詞片語，後面只接名詞或動名詞。',
            pitfallZh:
              '切勿寫出 despite of（多餘介係詞）或 although ... but ...（雙重轉折連詞）。這兩項是 ECL 改錯題最具代表性的高頻失分點。',
          },
          {
            id: 'b22-l3-p2',
            titleEn: 'Whereas / While for Direct Operational Contrast',
            titleZh: 'whereas 與 while 並列對比不同部門或狀況',
            tenseTag: 'Contrast Clauses',
            formula: 'S1 + V1, whereas / while + S2 + V2',
            affirmative:
              'One sailor displays mild hypothermia, whereas the other two crew members have only minor bruises.',
            negative:
              'While the forward switchboard sustained no moisture, the aft panel required immediate isolation.',
            question:
              'How do the two casualty zones differ in stabilization priority right now?',
            shortAnswer: 'Forward holds steady, whereas aft remains critical.',
            explanationZh:
              'whereas（而、相較之下）專用於直接對比兩個不同對象或狀態，語氣正式且客觀，非常適合醫務檢傷與損管態勢回報。',
            pitfallZh:
              'while 除了表「對比」外也可表「同時」，閱讀時若前後出現相反或對稱數據（如 mild vs. critical），應優先理解為轉折對比。',
          },
        ],
      },
      {
        id: 'b22-l4',
        lessonNumber: 4,
        titleEn: 'Adverbial Concession (Much As / No Matter How) & Triage',
        titleZh: '高階讓步句（Much As / No Matter）與檢傷報告',
        focusZh: '掌握 however / no matter how + adj. 與動詞／形容詞前置的讓步表達，提升危機通報與應變閱讀判讀力。',
        objectivesEn: [
          'Use however / no matter how + adjective + S + V to frame unstoppable operational constraints.',
          'Comprehend emphatic concession structures like much as and adj. + as/though + S + V.',
          'Deliver integrated emergency status briefs balancing risks, mitigations, and ongoing contingencies.',
        ],
        patterns: [
          {
            id: 'b22-l4-p1',
            titleEn: 'No Matter How / However + Adjective + S + V',
            titleZh: 'no matter how / however 無論多麼……',
            tenseTag: 'Emphatic Concession',
            formula: 'No matter how / However + adj./adv. + S + V, S + V',
            affirmative:
              'However severe the squall becomes, the bridge team will maintain steady steerageway.',
            negative:
              'No matter how minor a cascading fault appears, operators must not bypass the isolation checklist.',
            question:
              'How long will stabilization continue regardless of how rough the seas turn?',
            shortAnswer: 'Until every bulkhead reading stabilizes safely.',
            explanationZh:
              'however 與 no matter how 作讓步副詞時，後面「必須緊接形容詞或副詞」，再接主詞與動詞，表達「無論程度如何」。',
            pitfallZh:
              '不可誤用 no matter what severe（what 接名詞，how 才接形容詞／副詞）；另外注意句首 However 接形容詞時，逗號位置在完整子句結束處。',
          },
          {
            id: 'b22-l4-p2',
            titleEn: 'Adj. / Adv. + As / Though + S + V (Formal Concession)',
            titleZh: '形容詞前置倒裝讓步（Difficult as it was...）',
            tenseTag: 'Fronted Concession',
            formula: 'Adj. / Adv. + as / though + S + V, S + V',
            affirmative:
              'Violent as the pitching felt, the repair crew completed shoring before the second swell hit.',
            negative:
              'Exhausted though the corpsmen were, they did not delay hourly hypothermia checks.',
            question:
              'Risky as the deck transfer looks, is it still necessary for patient stabilization?',
            shortAnswer: 'No, sickbay treatment suffices until daylight.',
            explanationZh:
              '將形容詞或副詞置於句首並緊接 as 或 though（此處 as = although），能營造高度正式且具張力的戰時／救災書面語感。',
            pitfallZh:
              '看到句首出現 Violent as... 時，切勿誤以為 as 表示「當……時候」或「如同」；只要形容詞單獨提前，幾乎必表「雖然、儘管」。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b22-v13',
        bookId: 22,
        lessonNumber: 1,
        word: 'dewatering',
        pos: 'n.',
        ipa: '/diːˈwɔːtərɪŋ/',
        meaningZh: '抽水排洪作業',
        definitionEn:
          'The emergency pumping and removal of floodwater from flooded compartments inside a vessel.',
        category: 'Naval & Maritime',
        collocations: ['continuous dewatering', 'dewatering pump'],
        exampleEn:
          'Portable eductors accelerated dewatering inside the partially flooded engineering flat.',
        exampleZh: '手提式噴射泵加速了局部進水輪機平臺的抽水排洪作業。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v14',
        bookId: 22,
        lessonNumber: 1,
        word: 'shoring',
        pos: 'n.',
        ipa: '/ˈʃɔːrɪŋ/',
        meaningZh: '頂撐加固（木撐堵漏）',
        definitionEn:
          'The installation of timber or metal braces to strengthen weakened bulkheads, hatches, or decks against water pressure.',
        category: 'Naval & Maritime',
        collocations: ['shoring timbers', 'install shoring'],
        exampleEn:
          'Damage control teams erected box shoring to keep the cracked bulkhead from bowing inward.',
        exampleZh: '損害管制小組架設了箱型頂撐，防止破裂的艙壁向內變形。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v15',
        bookId: 22,
        lessonNumber: 2,
        word: 'blackout',
        pos: 'n.',
        ipa: '/ˈblækaʊt/',
        meaningZh: '全艦失電；區域斷電',
        definitionEn:
          'A sudden, total loss of electrical power across a ship, base, or critical operational switchboard.',
        category: 'Maintenance & Tech',
        collocations: ['partial blackout', 'recover from a blackout'],
        exampleEn:
          'Automatic bus transfers restored navigation lights within seconds of the aft blackout.',
        exampleZh: '自動匯流排切換裝置在後段斷電後數秒內恢復了航行燈供電。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v16',
        bookId: 22,
        lessonNumber: 2,
        word: 'cascading',
        pos: 'adj.',
        ipa: '/kæˈskeɪdɪŋ/',
        meaningZh: '連鎖性的；連環擴散的',
        definitionEn:
          'Describing failures or disruptions where one breakdown triggers a rapid chain of subsequent system faults.',
        category: 'Maintenance & Tech',
        collocations: ['cascading failure', 'cascading outage'],
        exampleEn:
          'Circuit breakers isolated the overload before it turned into a cascading power failure.',
        exampleZh: '斷路器在過載演變成連鎖停電事故之前即已完成隔離。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v17',
        bookId: 22,
        lessonNumber: 3,
        word: 'medevac',
        pos: 'n.',
        ipa: '/ˈmedɪvæk/',
        meaningZh: '醫療後送',
        definitionEn:
          'The emergency evacuation of injured or critically ill personnel by helicopter, ship, or aircraft to a medical facility.',
        category: 'Medical & Fitness',
        collocations: ['helicopter medevac', 'request a medevac'],
        exampleEn:
          'The rescue helicopter executed a hoist medevac once crosswinds dropped below safety limits.',
        exampleZh: '側風降至安全限值以下後，救難直升機隨即執行了吊掛醫療後送。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v18',
        bookId: 22,
        lessonNumber: 3,
        word: 'squall',
        pos: 'n.',
        ipa: '/skwɔːl/',
        meaningZh: '颮；突發強風暴雨',
        definitionEn:
          'A sudden, violent gust of wind often accompanied by heavy rain, lightning, and sharp visibility drops at sea.',
        category: 'Weather & Travel',
        collocations: ['heavy squall', 'squall line'],
        exampleEn:
          'An advancing squall line pushed forty-knot gusts across the flight deck within minutes.',
        exampleZh: '逼近的颮線在數分鐘內帶來了橫掃飛行甲板的四十節強陣風。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v19',
        bookId: 22,
        lessonNumber: 4,
        word: 'stabilization',
        pos: 'n.',
        ipa: '/ˌsteɪbələˈzeɪʃən/',
        meaningZh: '穩態恢復；船體或傷患穩定處置',
        definitionEn:
          'The action of restoring physical balance, structural safety, or patient vital signs during an emergency.',
        category: 'Medical & Fitness',
        collocations: ['patient stabilization', 'hull stabilization'],
        exampleEn:
          'Rapid stabilization of the crewman vital signs allowed the medical team to hold off transfer until dawn.',
        exampleZh: '迅速穩定該名艦員的生命徵象，使醫療團隊得以延後後送至拂曉。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v20',
        bookId: 22,
        lessonNumber: 4,
        word: 'hypothermia',
        pos: 'n.',
        ipa: '/ˌhaɪpoʊˈθɜːrmiə/',
        meaningZh: '低溫症；失溫',
        definitionEn:
          'A dangerous medical condition in which core body temperature drops markedly below normal due to cold or wet exposure.',
        category: 'Medical & Fitness',
        collocations: ['mild hypothermia', 'prevent hypothermia'],
        exampleEn:
          'Immersion suits dramatically reduce hypothermia risk during cold-water abandon-ship drills.',
        exampleZh: '防寒救生衣能大幅降低冷水棄艦操演期間發生失溫的風險。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 23: Maritime Law & Naval Diplomacy
  // =========================================================================
  {
    bookId: 23,
    dialogueTitle: 'Naval Attaché Roundtable: UNCLOS & Port Call Protocol',
    dialogueSettingZh:
      '區域海軍外交圓桌會談：海軍武官、海洋法顧問與外交官就鄰接區劃界、航行自由聲明與友好靠港訪問公報措辭進行磋商。',
    dialogue: [
      {
        speaker: 'Legal Advisor',
        roleZh: '海洋法顧問',
        lineEn:
          'Having reviewed the hydrographic survey and historical demarcation lines, we assess the transit complied fully with innocent passage.',
        lineZh: '在審閱水文測量資料與歷史劃界線後，我們評估該次通行完全符合無害通過規範。',
      },
      {
        speaker: 'Naval Attaché',
        roleZh: '海軍武官',
        lineEn:
          'Nevertheless, the neighboring coast guard delivered a diplomatic note treating the contiguous zone as if it held full territorial sovereignty.',
        lineZh: '儘管如此，鄰國海巡仍遞交了一份外交照會，將鄰接區視同享有完整領土主權般對待。',
      },
      {
        speaker: 'Foreign Service Officer',
        roleZh: '外交官',
        lineEn:
          'Not only did their statement misstate UNCLOS precedent, but it also implied an unlawful interdiction authority on the high seas.',
        lineZh: '他們的聲明不僅曲解了《聯合國海洋法公約》先例，還暗示了在公海行使非法攔截的權限。',
      },
      {
        speaker: 'Legal Advisor',
        roleZh: '海洋法顧問',
        lineEn:
          'Seldom have our legal experts encountered such a unilateral reinterpretation of freedom of navigation rules in peacetime.',
        lineZh: '我們的法律專家在和平時期極少遇到如此單邊重新詮釋航行自由規範的做法。',
      },
      {
        speaker: 'Naval Attaché',
        roleZh: '海軍武官',
        lineEn:
          'Having avoided escalation at sea, the destroyer crew preserved maximum diplomatic leverage for next week’s bilateral talks.',
        lineZh: '由於在海上成功避免了衝突升級，驅逐艦艦員為下週的雙邊會談保留了最大的外交斡旋籌碼。',
      },
      {
        speaker: 'Foreign Service Officer',
        roleZh: '外交官',
        lineEn:
          'Under no circumstances should our draft communique read as though we concede any legitimate navigation right.',
        lineZh: '在任何情況下，我們的聯合公報草案都不應被解讀為彷彿我們退讓了任何合法航行權利。',
      },
      {
        speaker: 'Legal Advisor',
        roleZh: '海洋法顧問',
        lineEn:
          'Agreed. Keep the wording anchored to arbitration rulings and peaceful de-escalation—firm on law, measured in tone.',
        lineZh: '同意。請將措辭牢牢奠基於仲裁裁決與和平降溫原則——法律立場堅定，外交語氣克制。',
      },
      {
        speaker: 'Naval Attaché',
        roleZh: '海軍武官',
        lineEn:
          'Once finalized, we will confirm the goodwill port call schedule so both navies demonstrate stability without provocation.',
        lineZh: '定案後，我們將確認親善靠港訪問日程，讓雙方海軍都能展現穩定而不挑釁的姿態。',
      },
    ],
    lessons: [
      {
        id: 'b23-l1',
        lessonNumber: 1,
        titleEn: 'Perfect Participle Clauses (Having + V-pp)',
        titleZh: '完成式分詞構句（表達明確先後因果）',
        focusZh: '精熟 Having + V-pp 主動完成與 Having been + V-pp 被動完成結構，提升法務與外交文件之時序精準度。',
        objectivesEn: [
          'Combine sequential actions cleanly with Having + V-pp when both clauses share the same subject.',
          'Form passive perfect participles (Having been + V-pp) and negative forms (Not having + V-pp) accurately.',
          'Avoid dangling participle errors where the clause subject mismatches the main clause subject.',
        ],
        patterns: [
          {
            id: 'b23-l1-p1',
            titleEn: 'Active Perfect Participle (Having + V-pp)',
            titleZh: '主動完成式分詞構句：先完成 A 動作再進行 B',
            tenseTag: 'Perfect Participle',
            formula: '(Not) Having + V-pp, S + V (same subject)',
            affirmative:
              'Having reviewed the demarcation charts, the legal advisor confirmed innocent passage.',
            negative:
              'Not having received clearance, the vessel declined to enter the internal harbor.',
            question:
              'Having logged the transgression, did the attaché forward a formal diplomatic note?',
            shortAnswer: 'Yes, he submitted it the same afternoon.',
            explanationZh:
              '當兩個動作由同一主詞發出，且前者明確早於後者完成時，可使用 Having + V-pp 取代 After S had V-pp，語氣簡潔嚴謹。',
            pitfallZh:
              '主句主詞必須就是執行 Having + V-pp 的動作發出者；不可寫成 Having reviewed the charts, the passage was legal（航道不會審閱海圖！）。',
          },
          {
            id: 'b23-l1-p2',
            titleEn: 'Passive Perfect Participle (Having Been + V-pp)',
            titleZh: '被動完成式分詞構句（Having been + V-pp）',
            tenseTag: 'Passive Perfect Participle',
            formula: 'Having been + V-pp, S (receiver) + V ...',
            affirmative:
              'Having been ratified by both parliaments, the bilateral port call pact entered into force.',
            negative:
              'Not having been briefed on the embargo terms, the master requested legal confirmation.',
            question:
              'Having been cleared by customs, may the goodwill ship proceed to berth?',
            shortAnswer: 'Yes, the pilot boat is standing by.',
            explanationZh:
              '若句首主體是被處理的「協定、照會或艦艇」，須使用被動完成式 Having been + V-pp，清楚交代已完成的法定前置程序。',
            pitfallZh:
              '與一般被動分詞（V-pp）相比，Having been + V-pp 更強烈凸顯「已先行完成」的時間先後與因果關聯。',
          },
        ],
      },
      {
        id: 'b23-l2',
        lessonNumber: 2,
        titleEn: 'As If / As Though for Unreal Diplomatic Comparisons',
        titleZh: 'As If / As Though 彷彿（反事實外交比較）',
        focusZh: '區分「現實推測」（直說語氣）與「與事實不符之姿態」（過去式 / were 或 had + V-pp），精準判讀外交潛台詞。',
        objectivesEn: [
          'Apply past simple (or were) after as if / as though for present counterfactual behavior.',
          'Apply past perfect (had + V-pp) for counterfactual references to past legal actions.',
          'Contrast unreal as if statements with plausible real-time observations using indicative tenses.',
        ],
        patterns: [
          {
            id: 'b23-l2-p1',
            titleEn: 'Unreal Present: As If / As Though + Past / Were',
            titleZh: '與現在事實相反：as if / as though + 過去式 / were',
            tenseTag: 'Unreal Comparison',
            formula: 'S + V + as if / as though + S + were / V-ed',
            affirmative:
              'The diplomatic note treats the contiguous zone as if it held full territorial sovereignty.',
            negative:
              'Do not phrase the communique as though we were conceding freedom of navigation.',
            question:
              'Why did their spokesperson speak as if no maritime precedent existed?',
            shortAnswer: 'To frame the dispute as a bilateral issue only.',
            explanationZh:
              '外交語言常藉 as if / as though + 過去式（be 動詞正式用 were）來委婉點出對方「把某件非事實的事當成事實般主張」。',
            pitfallZh:
              '注意並非所有 as if 後都用過去式；若表「看起來真的要發生」（如 The sky looks as if it is going to storm），仍應維持現在直說語氣。',
          },
          {
            id: 'b23-l2-p2',
            titleEn: 'Unreal Past: As If / As Though + Had + V-pp',
            titleZh: '與過去事實相反：as if / as though + had + V-pp',
            tenseTag: 'Past Unreal Comparison',
            formula: 'S + V + as if / as though + S + had + V-pp',
            affirmative:
              'The envoy spoke as though the arbitration tribunal had never issued a binding ruling.',
            negative:
              'They acted as if the ship had not broadcast its AIS position during the entire transit.',
            question:
              'Did the protest note read as though both delegations had agreed to halt talks?',
            shortAnswer: 'No, talks remain scheduled for Thursday.',
            explanationZh:
              '若要否定對方隱含的「過去事件假設」，as if / as though 後方必須退一步使用過去完成式 had + V-pp。',
            pitfallZh:
              '檢查句子時間焦點：若比喻對象發生在講話之前（already issued / during the transit），務必選 had + V-pp，而非單純過去式。',
          },
        ],
      },
      {
        id: 'b23-l3',
        lessonNumber: 3,
        titleEn: 'Negative Adverb Inversion (Part 1: Frequency & Scope)',
        titleZh: '否定副詞句首倒裝（一）：頻率與範疇強調',
        focusZh: '將 Never、Seldom、Rarely、Little、Not only 移至句首時，主句必須倒裝（助動詞 + 主詞 + 動詞），展現演說與照會力度。',
        objectivesEn: [
          'Invert subject and auxiliary accurately after negative adverbs (seldom, rarely, never, little).',
          'Construct balanced Not only + Aux + S + V, but also ... executive statements.',
          'Insert do / does / did accurately when no overt auxiliary exists in the original sentence.',
        ],
        patterns: [
          {
            id: 'b23-l3-p1',
            titleEn: 'Seldom / Rarely / Never / Little Inversion',
            titleZh: '否定頻率與程度副詞句首倒裝',
            tenseTag: 'Negative Inversion',
            formula: 'Seldom / Rarely / Never / Little + Aux + S + V',
            affirmative:
              'Seldom have our maritime lawyers witnessed such a sweeping unilateral claim.',
            negative:
              'Rarely does a diplomatic note resolve a demarcation dispute without follow-up talks.',
            question:
              'How frequently does headquarters issue an unscheduled freedom of navigation communique?',
            shortAnswer: 'Rarely does it issue one outside major transits.',
            explanationZh:
              '為了在外交聲明或高階簡報中強化語氣，將否定或半否定副詞（never, seldom, rarely, hardly, little）放句首時，後方語序必須如同疑問句般倒裝。',
            pitfallZh:
              'ECL 最常故意漏掉助動詞倒裝（如 Seldom our lawyers have witnessed...），或者忘記在沒有助動詞時補上 do/does/did。',
          },
          {
            id: 'b23-l3-p2',
            titleEn: 'Not Only ... But Also ... with Inversion',
            titleZh: 'Not only 句首倒裝與平行對稱結構',
            tenseTag: 'Correlative Inversion',
            formula: 'Not only + Aux + S + V, but + S + also + V',
            affirmative:
              'Not only did the patrol follow UNCLOS rules, but it also averted an unnecessary transgression.',
            negative:
              'Not only will sanctions raise freight costs, but they will also strain regional trust.',
            question:
              'Did the port call strengthen interoperability as well as diplomatic visibility?',
            shortAnswer: 'Not only did it boost readiness, it also fostered goodwill.',
            explanationZh:
              'Not only 位於「句首」修飾整個子句時，第一子句必須倒裝；但後半部 but also 子句「不倒裝」，維持正常主詞＋動詞語序。',
            pitfallZh:
              '若 Not only 放在主詞內部或動詞之後（如 The patrol not only followed...），則不需倒裝；僅當它置於句首時才觸發倒裝規則。',
          },
        ],
      },
      {
        id: 'b23-l4',
        lessonNumber: 4,
        titleEn: 'Negative Adverb Inversion (Part 2: Legal Prohibitions)',
        titleZh: '否定副詞句首倒裝（二）：法規禁令與時間門檻',
        focusZh: '精熟 Under no circumstances、On no account、Only after/when/by 與 Not until 的倒裝位置規則，避免倒裝錯子句。',
        objectivesEn: [
          'Use Under no circumstances and At no time accurately in formal rules of engagement and treaties.',
          'Invert the main clause (not the subordinate clause) after Only after, Only when, and Not until.',
          'Interpret diplomatic restraint and legal firmness in ECL reading passages containing inverted syntax.',
        ],
        patterns: [
          {
            id: 'b23-l4-p1',
            titleEn: 'Under No Circumstances / At No Time / In No Way',
            titleZh: '絕對禁止型片語句首倒裝',
            tenseTag: 'Prohibitive Inversion',
            formula: 'Under no circumstances / At no time + Modal/Aux + S + V-base',
            affirmative:
              'Under no circumstances should a boarding team conduct high-seas interdiction without legal mandate.',
            negative:
              'At no time did the task group violate the neighboring state’s territorial waters.',
            question:
              'May a port visit communique waive sovereign immunity under any circumstance?',
            shortAnswer: 'No, under no circumstances may it do so.',
            explanationZh:
              'Under no circumstances、On no account、At no time 等法律與交戰規則（ROE）常用片語放在句首時，表達不容妥協之底線並強制倒裝。',
            pitfallZh:
              '倒裝片語內已含 no（否定），主句動詞不可再加 not，否則造成雙重否定（不可寫 Under no circumstances should not...）。',
          },
          {
            id: 'b23-l4-p2',
            titleEn: 'Not Until / Only After + Clause + Inverted Main Clause',
            titleZh: 'Not until / Only after 倒裝在「主句」而非副詞子句',
            tenseTag: 'Delayed Inversion',
            formula: 'Not until / Only after + [normal S+V clause] + Aux + S + V',
            affirmative:
              'Only after both legal teams vetted the text did the ministry release the communique.',
            negative:
              'Not until the embargo lifted could commercial vessels resume unrestricted transit.',
            question:
              'When did the bilateral arbitration talks actually regain momentum?',
            shortAnswer: 'Only after both sides paused unilateral patrols.',
            explanationZh:
              'Not until、Only after、Only when 後先接「正常語序的時間子句或名詞」，倒裝必須延後發生在「主要子句」的動詞上。',
            pitfallZh:
              '高頻陷阱是誤把倒裝做在 Only after 子句裡（如 Only after did both teams vet...）。正確做法一定是「前正後倒」。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b23-v13',
        bookId: 23,
        lessonNumber: 1,
        word: 'contiguous zone',
        pos: 'n.',
        ipa: '/kənˈtɪɡjuəs zoʊn/',
        meaningZh: '鄰接區（領海基線外十二至二十四海浬）',
        definitionEn:
          'A maritime band extending beyond territorial waters where a coastal state may enforce customs, fiscal, immigration, or sanitary laws.',
        category: 'Naval & Maritime',
        collocations: ['enter the contiguous zone', 'enforce laws in the contiguous zone'],
        exampleEn:
          'Under UNCLOS, a coastal state exercises limited enforcement rights inside its contiguous zone.',
        exampleZh: '依據《聯合國海洋法公約》，沿海國在鄰接區內行使有限的執法權利。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v14',
        bookId: 23,
        lessonNumber: 1,
        word: 'demarcation',
        pos: 'n.',
        ipa: '/ˌdiːmɑːrˈkeɪʃən/',
        meaningZh: '劃界；領海界線標定',
        definitionEn:
          'The formal fixing and charting of boundaries between maritime zones or neighboring states.',
        category: 'Finance & Admin',
        collocations: ['maritime demarcation', 'demarcation line'],
        exampleEn:
          'Updated hydrographic charts clarify the maritime demarcation between the two islands.',
        exampleZh: '更新後的水文海圖明確標示了兩座島嶼之間的海上劃界。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v15',
        bookId: 23,
        lessonNumber: 2,
        word: 'transgression',
        pos: 'n.',
        ipa: '/trænzˈɡreʃən/',
        meaningZh: '違法行為；越界侵犯',
        definitionEn:
          'An act that violates a treaty obligation, maritime law, or established diplomatic boundary.',
        category: 'Operations & Routine',
        collocations: ['border transgression', 'unlawful transgression'],
        exampleEn:
          'Both ministries urged prompt verification before labeling the drift a deliberate transgression.',
        exampleZh: '兩部會皆敦促在將該偏航定性為蓄意越界前先進行即時查證。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v16',
        bookId: 23,
        lessonNumber: 2,
        word: 'diplomatic note',
        pos: 'n.',
        ipa: '/ˌdɪpləˈmætɪk noʊt/',
        meaningZh: '外交照會',
        definitionEn:
          'A formal written communication transmitted between governments via embassies or ministries of foreign affairs.',
        category: 'Finance & Admin',
        collocations: ['issue a diplomatic note', 'formal diplomatic note'],
        exampleEn:
          'The embassy lodged a measured diplomatic note protesting the improper radio challenge.',
        exampleZh: '大使館遞交了一封措辭克制的外交照會，抗議該不當的無線電喊話驅離。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v17',
        bookId: 23,
        lessonNumber: 3,
        word: 'freedom of navigation',
        pos: 'n.',
        ipa: '/ˈfriːdəm əv ˌnævɪˈɡeɪʃən/',
        meaningZh: '航行自由',
        definitionEn:
          'A foundational principle of international maritime law granting ships unimpeded passage on the high seas and qualified transit through straits.',
        category: 'Naval & Maritime',
        collocations: ['uphold freedom of navigation', 'freedom of navigation operation'],
        exampleEn:
          'Routine deployments underscore international commitment to freedom of navigation along vital trade lanes.',
        exampleZh: '例行部署彰顯了國際社會對維護重要航道航行自由的承諾。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v18',
        bookId: 23,
        lessonNumber: 3,
        word: 'interdiction',
        pos: 'n.',
        ipa: '/ˌɪntərˈdɪkʃən/',
        meaningZh: '海上攔截；封鎖查緝',
        definitionEn:
          'The authorized stopping, inspection, or seizure of vessels suspected of smuggling, embargo breaches, or unlawful activity.',
        category: 'Naval & Maritime',
        collocations: ['maritime interdiction', 'interdiction operation'],
        exampleEn:
          'Partner navies conducted a lawful maritime interdiction drill targeting simulated contraband vessels.',
        exampleZh: '友盟海軍執行了一場針對模擬走私船隻的合法海上攔截操演。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v19',
        bookId: 23,
        lessonNumber: 4,
        word: 'port call',
        pos: 'n.',
        ipa: '/ˈpɔːrt kɔːl/',
        meaningZh: '靠港訪問',
        definitionEn:
          'A scheduled stop by a naval vessel at a foreign or domestic port for replenishment, crew liberty, or diplomacy.',
        category: 'Naval & Maritime',
        collocations: ['goodwill port call', 'scheduled port call'],
        exampleEn:
          'The frigate completed a three-day goodwill port call featuring joint community outreach.',
        exampleZh: '該巡防艦完成了為期三天的親善靠港訪問，期間包含聯合社區交流活動。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v20',
        bookId: 23,
        lessonNumber: 4,
        word: 'communique',
        pos: 'n.',
        ipa: '/kəˈmjuːnɪkeɪ/',
        meaningZh: '官方公報；聯合聲明',
        definitionEn:
          'An official press release or formal summary issued at the close of diplomatic or defense talks.',
        category: 'Finance & Admin',
        collocations: ['joint communique', 'draft communique'],
        exampleEn:
          'The joint communique reaffirmed peaceful dispute resolution grounded in international law.',
        exampleZh: '聯合公報重申依據國際法和平解決爭端的立場。',
        isNavySpecial: false,
      },
    ],
  },

  // =========================================================================
  // BOOK 24: ECL 90+ Integrated Idioms, Phrasal Verbs & Executive Briefings
  // =========================================================================
  {
    bookId: 24,
    dialogueTitle: 'Pre-Deployment Readiness Review & Executive Sign-Off',
    dialogueSettingZh:
      '遠航部署前最終戰備核定會：艦長、副艦長與作戰官以自然高階美語習語與片語動詞快速盤點系統汰換、情報疑點與風險管控，準備簽核啟航。',
    dialogue: [
      {
        speaker: 'Commanding Officer',
        roleZh: '艦長',
        lineEn:
          'Let’s bring everyone up to speed quickly. We are forty-eight hours from sailing, and I need every lingering issue ironed out today.',
        lineZh: '讓我們快速讓大家掌握最新狀況。距離啟航只剩四十八小時，我要求所有懸而未決的問題今天內全部解決。',
      },
      {
        speaker: 'Operations Officer',
        roleZh: '作戰官',
        lineEn:
          'First, the ministry agreed to phase out the legacy radar terminal next quarter, so our backup console will carry us through deployment.',
        lineZh: '首先，部裡同意下季分階段汰除舊型雷達終端機，因此我們的備用顯控台足以支撐本次部署。',
      },
      {
        speaker: 'Executive Officer',
        roleZh: '副艦長',
        lineEn:
          'Good. However, the vendor’s claim that the software patch fixes every glitch doesn’t hold water—we hit a freeze twice during morning sim.',
        lineZh: '很好。不過廠商聲稱軟體修補已解決所有故障的說法站不住腳——我們在晨間模擬測試中仍當機了兩次。',
      },
      {
        speaker: 'Operations Officer',
        roleZh: '作戰官',
        lineEn:
          'To keep everything above board, I logged both freezes in the joint tracker and asked the tech lead to stand by until tomorrow noon.',
        lineZh: '為了確保一切公開透明，我已將兩次當機都登錄在聯合追蹤系統中，並請技術主管待命至明天中午。',
      },
      {
        speaker: 'Commanding Officer',
        roleZh: '艦長',
        lineEn:
          'Smart move. Meanwhile, route the task group to steer clear of that restricted survey zone until J2 clarifies the latest advisory.',
        lineZh: '做得好。同時請規劃特遣艦隊避開那處管制測繪區，直到聯參情報處釐清最新航行通告為止。',
      },
      {
        speaker: 'Executive Officer',
        roleZh: '副艦長',
        lineEn:
          'I read between the lines of last night’s weather outlook, too. We should batten down the hatches early before the trough crosses our track.',
        lineZh: '我也讀出了昨夜氣象展望的弦外之音。我們應該在鋒面槽線橫越航跡前，提早封艙戒備嚴陣以待。',
      },
      {
        speaker: 'Operations Officer',
        roleZh: '作戰官',
        lineEn:
          'One last check: we asked the coastal station about the unscheduled beacon signal, and so far they’ve drawn a blank.',
        lineZh: '最後一項確認：我們已向岸台詢問那個計畫外信標訊號的來源，但目前他們仍毫無斬獲。',
      },
      {
        speaker: 'Commanding Officer',
        roleZh: '艦長',
        lineEn:
          'Keep monitoring that feed and don’t rule out electronic testing nearby. Once the afternoon sim passes cleanly, I’ll sign off on the sailing order.',
        lineZh: '持續監控該訊號來源，不要排除附近正在進行電戰測試的可能。只要下午模擬測試順利通過，我就會簽核啟航命令。',
      },
    ],
    lessons: [
      {
        id: 'b24-l1',
        lessonNumber: 1,
        titleEn: 'Separable vs. Inseparable Phrasal Verbs Mastery',
        titleZh: '可拆與不可拆片語動詞精準操控',
        focusZh: '精熟代名詞受詞必放中間（phase it out / iron it out）與不可拆介係詞動詞（sign off on it / rule out）之高頻 ECL 考點。',
        objectivesEn: [
          'Place object pronouns accurately between verb and particle for separable phrasal verbs.',
          'Keep three-word phrasal verbs (sign off on, follow through on, steer clear of) strictly intact.',
          'Infer idiomatic meanings of multi-meaning phrasal verbs from executive military contexts.',
        ],
        patterns: [
          {
            id: 'b24-l1-p1',
            titleEn: 'Separable Phrasal Verbs with Pronoun Placement',
            titleZh: '可拆片語動詞與代名詞受詞位置規則',
            tenseTag: 'Separable Phrasal Verb',
            formula: 'V + NP + particle / V + particle + NP vs. V + pronoun + particle',
            affirmative:
              'The fleet will phase out the legacy console this year, and engineers have already started phasing it out.',
            negative:
              'Please do not call it off until the commanding officer reviews the radar brief.',
            question:
              'Did the staff iron out those scheduling conflicts or are they still ironing them out?',
            shortAnswer: 'They ironed them out before lunch.',
            explanationZh:
              '一般名詞受詞放在片語動詞中間或後方皆可；但若受詞為代名詞（it, them, him, us），則「必須」拆開並置於動詞與副詞介詞之間。',
            pitfallZh:
              'ECL 聽力與文法最愛考 phase out it、call off it、iron out them 這類錯誤。只要受詞是 it/them，優先找夾在中間的選項！',
          },
          {
            id: 'b24-l1-p2',
            titleEn: 'Three-Word Inseparable Phrasal Verbs',
            titleZh: '三字不可拆片語動詞（sign off on / steer clear of）',
            tenseTag: 'Inseparable Phrasal Verb',
            formula: 'V + particle + preposition + Object (noun or pronoun)',
            affirmative:
              'The admiral will sign off on the sailing order once the afternoon check completes.',
            negative:
              'Patrol craft must steer clear of the restricted zone even if weather deteriorates.',
            question:
              'Did headquarters follow through on its promise to bring the reserve team up to speed?',
            shortAnswer: 'Yes, they briefed them fully this morning.',
            explanationZh:
              '所有三字片語動詞（sign off on、steer clear of、follow through on、come up with）一律不可拆開，無論名詞或代名詞都只能放在最後。',
            pitfallZh:
              '注意省略末尾介係詞（如誤寫 sign off the order）在正式文書中容易被視為不標準；寫作與測驗皆應完整保留 on / of。',
          },
        ],
      },
      {
        id: 'b24-l2',
        lessonNumber: 2,
        titleEn: 'Executive & Credibility Idioms in Briefings',
        titleZh: '高階簡報、誠信與論證強度習語',
        focusZh: '精準辨識 above board、hold water、bring up to speed 與 draw a blank 在高層審查與情報簡報中的真實語意。',
        objectivesEn: [
          'Interpret credibility and transparency idioms accurately without falling for literal word traps.',
          'Paraphrase idiomatic executive remarks into direct formal English equivalents.',
          'Distinguish subtle negative idioms (doesn’t hold water, drew a blank) on rapid audio prompts.',
        ],
        patterns: [
          {
            id: 'b24-l2-p1',
            titleEn: 'Credibility & Transparency Idioms (Above Board / Hold Water)',
            titleZh: '透明誠信與論點站得住腳之習語應用',
            tenseTag: 'Executive Idioms',
            formula: 'be above board / (not) hold water / read between the lines',
            affirmative:
              'Every procurement bid remained strictly above board during the interagency audit.',
            negative:
              'The vendor’s explanation did not hold water after the second console freeze.',
            question:
              'Did the analyst’s theory hold water once satellite imagery arrived?',
            shortAnswer: 'No, the new photos completely ruled it out.',
            explanationZh:
              'above board 意為「光明正大、公開合法」；hold water 意為「（論點或說法）站得住腳、無漏洞」，常用於否定句 doesn’t hold water。',
            pitfallZh:
              'ECL 聽力誘答項常把字面意思（board = 木板／甲板、water = 海水）放進選項。遇見不合常理的字面說法應立即啟動習語聯想。',
          },
          {
            id: 'b24-l2-p2',
            titleEn: 'Update & Investigation Idioms (Up to Speed / Draw a Blank)',
            titleZh: '簡報同步與查無所獲習語',
            tenseTag: 'Briefing Idioms',
            formula: 'bring sb up to speed / draw a blank / iron out',
            affirmative:
              'The deputy spent ten minutes bringing the relieving watch officer up to speed.',
            negative:
              'Despite checking three coastal logs, analysts still drew a blank on the beacon source.',
            question:
              'Has everyone been brought up to speed on the revised departure window?',
            shortAnswer: 'Yes, all department heads acknowledged.',
            explanationZh:
              'bring someone up to speed 意為「讓某人掌握最新狀況（交接同步）」；draw a blank 則表示「查無結果、毫無斬獲或一時想不起」。',
            pitfallZh:
              '切勿把 up to speed 誤解為「加速航行」。在簡報室語境中它幾乎百分之百指「資訊與進度同步」。',
          },
        ],
      },
      {
        id: 'b24-l3',
        lessonNumber: 3,
        titleEn: 'Naval-Origin Idioms in High-Stakes Operations',
        titleZh: '源自航海之高階軍語習語精解',
        focusZh: '掌握 batten down the hatches、steer clear of、keep an even keel、weather the storm 與 dead in the water 的比喻與實務雙重語境。',
        objectivesEn: [
          'Decode figurative naval idioms used by senior officers in non-maritime policy contexts.',
          'Match high-stakes idioms to appropriate risk-mitigation or crisis-response paraphrases.',
          'Identify tone shifts when speakers move from neutral reporting to urgent idiomatic warnings.',
        ],
        patterns: [
          {
            id: 'b24-l3-p1',
            titleEn: 'Preparedness & Avoidance Idioms (Batten Down / Steer Clear)',
            titleZh: '封艙戒備與風險規避習語',
            tenseTag: 'Naval Idioms',
            formula: 'batten down the hatches / steer clear of + NP',
            affirmative:
              'Let’s batten down the hatches early before the trough crosses our operating area.',
            negative:
              'Negotiators advised the delegation to steer clear of speculative press remarks.',
            question:
              'Should the supply ships batten down the hatches even if the storm tracks north?',
            shortAnswer: 'Yes, prudent seamanship requires early prep.',
            explanationZh:
              'batten down the hatches 原指暴風雨前釘牢艙蓋，現泛指「做好萬全準備迎接衝擊」；steer clear of 原指避開礁石，現泛指「規避風險或敏感對象」。',
            pitfallZh:
              '高階聽力中這類習語不一定出現在船上，也常套用在預算削減、外交協商或稽核危機之前，必須熟悉其延伸比喻義。',
          },
          {
            id: 'b24-l3-p2',
            titleEn: 'Momentum & Resilience Idioms (Dead in the Water / Even Keel)',
            titleZh: '停滯不前與保持穩健習語',
            tenseTag: 'Strategic Idioms',
            formula: 'dead in the water / keep an even keel / weather the storm',
            affirmative:
              'Keeping an even keel during budget turbulence allowed the squadrons to stay certified.',
            negative:
              'Without interagency sign-off, the entire modernization proposal is not just delayed—it is dead in the water.',
            question:
              'Will the joint exercise still weather the storm if one partner pulls out?',
            shortAnswer: 'Yes, contingency lanes are already staffed.',
            explanationZh:
              'dead in the water 指計畫「徹底停擺、毫無進展」；keep an even keel 指「沉著穩定、維持平衡」；weather the storm 指「度過難關」。',
            pitfallZh:
              '注意死板翻譯會誤以為人員傷亡或真的沉船；其實這些習語幾乎都用來評估「專案進度、領導風格或組織韌性」。',
          },
        ],
      },
      {
        id: 'b24-l4',
        lessonNumber: 4,
        titleEn: 'Multi-Sentence Inference & ECL 92–98 Test Strategy',
        titleZh: '跨句線索推論與 ECL 92–98 衝刺策略',
        focusZh: '整合語氣詞、轉折句、習語潛台詞與過去／假設語態線索，精準鎖定話者未明說的真正立場與下一步行動。',
        objectivesEn: [
          'Synthesize cross-sentence clues (contrast + hedging + idiom) to infer unstated officer conclusions.',
          'Eliminate extreme, literal, and half-true distractor options systematically under time pressure.',
          'Verify tense-aspect shifts and speaker attitude to solve ECL 90+ reading and listening items reliably.',
        ],
        patterns: [
          {
            id: 'b24-l4-p1',
            titleEn: 'Hedging + Contrast Inference Cues',
            titleZh: '保留語氣與轉折詞背後之隱藏立場判讀',
            tenseTag: 'Reading Inference',
            formula: 'Surface praise / concession + however / though / yet + true assessment',
            affirmative:
              'While the patch looked promising on paper, recurring freezes leave the deployment conditional.',
            negative:
              'The commander did not reject the schedule outright; however, his phrasing signals skepticism.',
            question:
              'What can be inferred when an executive says she will sign off only after a clean retest?',
            shortAnswer: 'Final authorization has not yet been granted.',
            explanationZh:
              'ECL 90+ 最愛在前半句先肯定對手或提案，後半句用 though / yet / however / only after 引出保留條件；「真正重點」永遠藏在條件與轉折之後。',
            pitfallZh:
              '看到選項重複前半句的表面肯定（如 The patch solved every glitch）時要提高警覺，這通常是過度簡化或忽略轉折的陷阱選項。',
          },
          {
            id: 'b24-l4-p2',
            titleEn: 'Implicit Action & Next-Step Deduction',
            titleZh: '依據對話語態推論隱含的下一步指令',
            tenseTag: 'Pragmatic Inference',
            formula: 'Idiom / Condition / Passive Request → Unstated Operational Action',
            affirmative:
              'If the commander tells staff to steer clear of the zone until J2 clears it, the route must be shifted now.',
            negative:
              'Drawing a blank does not mean analysts will stop tracking the unscheduled signal.',
            question:
              'Why did the XO ask the tech lead to stand by until tomorrow noon?',
            shortAnswer: 'To ensure immediate support if software freezes return.',
            explanationZh:
              '高階聽力很少直接複述「誰要去做什麼」，而是透過習語與條件句暗示後續處置。務必追問「講完這句後，對方下一步立刻會改變什麼？」。',
            pitfallZh:
              '避免自行腦補文章未暗示的極端結論（例如含有 always、never、completely eliminated 的絕對化選項），正確推論通常用語氣節制的措辭表達。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b24-v13',
        bookId: 24,
        lessonNumber: 1,
        word: 'phase out',
        pos: 'phr. v.',
        ipa: '/feɪz ˈaʊt/',
        meaningZh: '分階段汰除；逐步停用',
        definitionEn:
          'To discontinue or withdraw an older system, policy, or piece of equipment gradually over time.',
        category: 'Maintenance & Tech',
        collocations: ['gradually phase out', 'phase out legacy gear'],
        exampleEn:
          'The navy plans to phase out the analog console as digital suites reach fleet maturity.',
        exampleZh: '海軍計畫在數位系統於艦隊成熟後，逐步汰除類比顯控台。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v14',
        bookId: 24,
        lessonNumber: 1,
        word: 'bring up to speed',
        pos: 'idiom',
        ipa: '/brɪŋ ʌp tə ˈspiːd/',
        meaningZh: '讓……掌握最新狀況；同步進度',
        definitionEn:
          'To brief or update someone with all current information needed to perform effectively.',
        category: 'Operations & Routine',
        collocations: ['bring the crew up to speed', 'quickly bring up to speed'],
        exampleEn:
          'Before assuming the watch, the outgoing officer brought his relief up to speed on surface tracks.',
        exampleZh: '在交接值更之前，卸任值更官讓接班人員完整掌握了水面航跡的最新狀況。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v15',
        bookId: 24,
        lessonNumber: 2,
        word: 'above board',
        pos: 'idiom',
        ipa: '/əˌbʌv ˈbɔːrd/',
        meaningZh: '光明正大；公開透明',
        definitionEn:
          'Conducted openly, honestly, lawfully, and without concealed motives or irregularities.',
        category: 'Finance & Admin',
        collocations: ['completely above board', 'keep everything above board'],
        exampleEn:
          'Logging every discrepancy immediately keeps the readiness review completely above board.',
        exampleZh: '即時登錄每項差異能確保整場戰備審查完全公開透明。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v16',
        bookId: 24,
        lessonNumber: 2,
        word: 'hold water',
        pos: 'idiom',
        ipa: '/hoʊld ˈwɔːtər/',
        meaningZh: '站得住腳；經得起檢驗',
        definitionEn:
          'To remain logical, sound, and defensible under close scrutiny or counter-evidence.',
        category: 'Operations & Routine',
        collocations: ['does not hold water', 'scarcely hold water'],
        exampleEn:
          'The contractor theory failed to hold water once diagnostic logs showed an overheating relay.',
        exampleZh: '一旦診斷紀錄顯示繼電器過熱，承包商的說法便完全站不住腳。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v17',
        bookId: 24,
        lessonNumber: 3,
        word: 'steer clear of',
        pos: 'idiom',
        ipa: '/stɪr ˈklɪr əv/',
        meaningZh: '避開；規避（風險或禁區）',
        definitionEn:
          'To deliberately avoid a hazard, restricted area, controversy, or unreliable course of action.',
        category: 'Naval & Maritime',
        collocations: ['steer clear of danger', 'steer clear of the zone'],
        exampleEn:
          'Mariners were advised to steer clear of the live-fire warning sector throughout the afternoon.',
        exampleZh: '航海人員獲建議於整個下午期間避開實彈射擊警示海域。',
        isNavySpecial: true,
      },
      {
        id: 'b24-v18',
        bookId: 24,
        lessonNumber: 3,
        word: 'batten down the hatches',
        pos: 'idiom',
        ipa: '/ˌbætən daʊn ðə ˈhætʃɪz/',
        meaningZh: '封艙戒備；嚴陣以待',
        definitionEn:
          'To secure a ship against rough weather, or figuratively to prepare thoroughly for an impending crisis or difficulty.',
        category: 'Naval & Maritime',
        collocations: ['batten down the hatches early', 'prepare to batten down the hatches'],
        exampleEn:
          'All departments battened down the hatches six hours ahead of the typhoon outer bands.',
        exampleZh: '所有部門都在颱風外圍環流抵達前六小時即已封艙戒備。',
        isNavySpecial: true,
      },
      {
        id: 'b24-v19',
        bookId: 24,
        lessonNumber: 4,
        word: 'draw a blank',
        pos: 'idiom',
        ipa: '/drɔː ə ˈblæŋk/',
        meaningZh: '毫無斬獲；查無結果',
        definitionEn:
          'To fail to find an answer, obtain useful evidence, or recall a required detail.',
        category: 'Operations & Routine',
        collocations: ['draw a blank on', 'keep drawing a blank'],
        exampleEn:
          'Investigators drew a blank when searching for the missing calibration card from last month.',
        exampleZh: '調查人員在尋找上個月遺失的校準卡時毫無斬獲。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v20',
        bookId: 24,
        lessonNumber: 4,
        word: 'sign off on',
        pos: 'phr. v.',
        ipa: '/saɪn ˈɔːf ɑːn/',
        meaningZh: '簽核批准；正式同意',
        definitionEn:
          'To give formal written approval or executive endorsement allowing a plan, document, or departure to proceed.',
        category: 'Finance & Admin',
        collocations: ['sign off on the plan', 'officially sign off on'],
        exampleEn:
          'The commanding officer refused to sign off on the departure order until every hatch passed test.',
        exampleZh: '艦長在每道水密門都通過測試前拒絕簽核啟航命令。',
        isNavySpecial: false,
      },
    ],
  },
];
