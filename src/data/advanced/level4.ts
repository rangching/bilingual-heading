import type { AdvancedBook } from '../../types/curriculum';

export const LEVEL_IV_BOOKS: AdvancedBook[] = [
  {
    id: 19,
    level: 4,
    track: 'advanced',
    titleEn: 'Book 19: Joint Operations & Intelligence Analysis',
    titleZh: '聯合作戰與情報研判',
    eclTarget: '82–86',
    primaryTense: 'Type 3 Conditional, Wish / If Only & Past Modals of Deduction',
    themeSummaryZh:
      '本冊聚焦聯合作戰事後檢討（AAR）與情報評估情境，精熟第三類過去非真實條件句、wish / if only 懊悔句型，以及過去推測情態動詞（must have / couldn’t have / might have）。',
    navyNoteZh:
      '美軍與我國海軍在戰後覆盤簡報中高度仰賴第三類條件句與過去推測語氣，以客觀還原失誤因果並避免情緒化指責。',
    patterns: [
      {
        id: 'b19-p1',
        titleEn: 'Type 3 Past Unreal Conditionals',
        titleZh: '第三類過去非真實條件句',
        tenseTag: 'Past Unreal Conditional',
        formula: 'If + S + had + V-pp, S + would / could / might + have + V-pp',
        affirmative:
          'If the reconnaissance team had corroborated the radar track, the task group would have intercepted the vessel earlier.',
        negative:
          'If the watch officer had not overlooked the discrepancy, the fleet would not have delayed the departure.',
        question:
          'Would the joint force have prevented the incursion if the satellite feed had remained active?',
        shortAnswer: 'Yes, it would have. / No, it would not have.',
        explanationZh:
          '用來假設與過去事實相反的條件及其可能結果。if 子句固定使用過去完成式（had + V-pp），主句使用 would / could / might + have + V-pp。',
        pitfallZh:
          '切勿在 if 子句誤用 would have（不可寫成 If the team would have verified...）。此外，若主句結果是能力或可能性，優先使用 could have 或 might have。',
      },
      {
        id: 'b19-p2',
        titleEn: 'Wish & If Only for Past Regret',
        titleZh: 'wish / if only 過去懊悔與檢討句型',
        tenseTag: 'Past Unreal Wish',
        formula: 'S + wish(es) + (that) + S + had + V-pp / If only + S + had + V-pp',
        affirmative:
          'The intelligence director wished that the analysts had declassified the summary before the morning brief.',
        negative:
          'If only the detachment had not broken radio silence during the clandestine insertion.',
        question:
          'Do you wish the joint staff had drafted a secondary contingency plan for the strait transit?',
        shortAnswer: 'Yes, I really wish they had. / No, the original plan was sufficient.',
        explanationZh:
          '表達對過去未發生或已發生之事的遺憾與檢討時，wish 與 if only 後面皆需退一步使用過去完成式（had + V-pp）。If only 語氣比 I wish 更強烈。',
        pitfallZh:
          '常與對現在事實相反的 wish + 過去式混淆。若句中有 last night、during the exercise、earlier 等過去時間線索，必須使用 had + V-pp。',
      },
      {
        id: 'b19-p3',
        titleEn: 'Past Modals of Deduction',
        titleZh: '過去推測情態動詞（must have / couldn’t have）',
        tenseTag: 'Past Modal Deduction',
        formula: 'S + must / might / could / couldn’t + have + V-pp',
        affirmative:
          'The encrypted signal must have originated from a coastal relay near the chokepoint.',
        negative:
          'The foreign drone couldn’t have reached that altitude without an extended fuel payload.',
        question:
          'Could the sensor drift have caused the false contact on the tactical display?',
        shortAnswer: 'Yes, it might have. / No, it definitely couldn’t have.',
        explanationZh:
          '根據現有證據回推過去發生之事：must have 表示幾乎確定（肯定）；couldn’t have / can’t have 表示幾乎不可能；might have / could have 表示有可能。',
        pitfallZh:
          '推測「過去一定沒有」要使用 couldn’t have 或 can’t have，而非 mustn’t have（must not 表禁止，很少用於美語過去推測）。',
      },
    ],
    vocabulary: [
      {
        id: 'b19-v01',
        bookId: 19,
        lessonNumber: 1,
        word: 'reconnaissance',
        pos: 'n.',
        ipa: '/rɪˈkɑːnɪsəns/',
        meaningZh: '偵察；現場情蒐',
        definitionEn:
          'Military observation of a region or target to locate forces and gather intelligence.',
        category: 'Operations & Routine',
        collocations: ['aerial reconnaissance', 'conduct reconnaissance'],
        exampleEn:
          'The drone completed a two-hour reconnaissance sweep before the amphibious unit advanced.',
        exampleZh: '無人機在兩棲部隊推進前完成了兩小時的偵察掃描。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v02',
        bookId: 19,
        lessonNumber: 1,
        word: 'corroborate',
        pos: 'v.',
        ipa: '/kəˈrɑːbəreɪt/',
        meaningZh: '佐證；證實（情報或說法）',
        definitionEn:
          'To confirm or give support to a statement, report, or intelligence finding with additional evidence.',
        category: 'Operations & Routine',
        collocations: ['corroborate a report', 'independently corroborate'],
        exampleEn:
          'Analysts waited for satellite imagery to corroborate the acoustic track from the patrol craft.',
        exampleZh: '分析官等待衛星影像來佐證巡邏艇回報的聲紋航跡。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v03',
        bookId: 19,
        lessonNumber: 1,
        word: 'interoperability',
        pos: 'n.',
        ipa: '/ˌɪntərˌɑːpərəˈbɪləti/',
        meaningZh: '聯合作戰互通性；系統協同能力',
        definitionEn:
          'The ability of allied military units, radios, and systems to exchange data and operate smoothly together.',
        category: 'Naval & Maritime',
        collocations: ['tactical interoperability', 'enhance interoperability'],
        exampleEn:
          'Joint exercises improve radio interoperability among allied destroyers and shore headquarters.',
        exampleZh: '聯合演習能提升盟邦驅逐艦與岸上指揮部之間的無線電互通性。',
        isNavySpecial: true,
      },
      {
        id: 'b19-v04',
        bookId: 19,
        lessonNumber: 2,
        word: 'discrepancy',
        pos: 'n.',
        ipa: '/dɪˈskrepənsi/',
        meaningZh: '差異；矛盾之處',
        definitionEn:
          'An unexpected or illogical lack of agreement between two sets of facts, logs, or reports.',
        category: 'Operations & Routine',
        collocations: ['flag a discrepancy', 'resolve a discrepancy'],
        exampleEn:
          'The executive officer spotted a discrepancy between the watch log and the fuel gauge record.',
        exampleZh: '副艦長發現值更日誌與油量表紀錄之間存在矛盾。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v05',
        bookId: 19,
        lessonNumber: 2,
        word: 'contingency',
        pos: 'n.',
        ipa: '/kənˈtɪndʒənsi/',
        meaningZh: '應變方案；突發狀況',
        definitionEn:
          'A possible future emergency or event that must be planned for in advance.',
        category: 'Operations & Routine',
        collocations: ['contingency plan', 'prepare for contingencies'],
        exampleEn:
          'Every deployment briefing includes a contingency in case primary satellite links fail.',
        exampleZh: '每次部署簡報都包含主衛星鏈路失效時的應變方案。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v06',
        bookId: 19,
        lessonNumber: 2,
        word: 'clandestine',
        pos: 'adj.',
        ipa: '/klænˈdestɪn/',
        meaningZh: '祕密的；隱蔽進行的',
        definitionEn:
          'Kept secret or carried out covertly, especially to avoid detection by an adversary.',
        category: 'Operations & Routine',
        collocations: ['clandestine operation', 'clandestine network'],
        exampleEn:
          'The team monitored clandestine radio transmissions originating outside the harbor.',
        exampleZh: '團隊監控來自港區外部的祕密無線電發射訊號。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v07',
        bookId: 19,
        lessonNumber: 3,
        word: 'surveillance',
        pos: 'n.',
        ipa: '/sərˈveɪləns/',
        meaningZh: '監視；持續監偵',
        definitionEn:
          'Continuous close observation of a suspect area, vessel, or airspace.',
        category: 'Operations & Routine',
        collocations: ['maritime surveillance', 'under surveillance'],
        exampleEn:
          'Round-the-clock maritime surveillance kept the coastal defense battery alert.',
        exampleZh: '全天候的海上監偵讓岸置防衛陣地保持高度警戒。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v08',
        bookId: 19,
        lessonNumber: 3,
        word: 'sortie',
        pos: 'n.',
        ipa: '/ˈsɔːrti/',
        meaningZh: '架次；出擊任務',
        definitionEn:
          'A single operational flight or mission launched by a military aircraft or naval vessel.',
        category: 'Naval & Maritime',
        collocations: ['fly a sortie', 'launch multiple sorties'],
        exampleEn:
          'The carrier air wing flew thirty-six sorties despite low clouds over the operating area.',
        exampleZh: '儘管作戰海域雲層偏低，航艦航空聯隊仍執行了三十六架次任務。',
        isNavySpecial: true,
      },
      {
        id: 'b19-v09',
        bookId: 19,
        lessonNumber: 3,
        word: 'attributed',
        pos: 'adj.',
        ipa: '/əˈtrɪbjutɪd/',
        meaningZh: '歸因於；被認定來自某來源的',
        definitionEn:
          'Formally regarded as being caused by or originating from a specific source or actor.',
        category: 'Finance & Admin',
        collocations: ['attributed to', 'officially attributed'],
        exampleEn:
          'The outage was officially attributed to a firmware error rather than hostile interference.',
        exampleZh: '此次中斷被正式歸因於韌體錯誤，而非敵意干擾。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v10',
        bookId: 19,
        lessonNumber: 4,
        word: 'incursion',
        pos: 'n.',
        ipa: '/ɪnˈkɜːrʒən/',
        meaningZh: '侵入；越界襲擾',
        definitionEn:
          'A sudden or unauthorized entry into another nation’s airspace or territorial waters.',
        category: 'Naval & Maritime',
        collocations: ['airspace incursion', 'deter an incursion'],
        exampleEn:
          'Patrol frigates were vectored north to monitor a reported maritime incursion.',
        exampleZh: '巡防艦被導引向北，以監控通報中的海域侵入事件。',
        isNavySpecial: true,
      },
      {
        id: 'b19-v11',
        bookId: 19,
        lessonNumber: 4,
        word: 'intercept',
        pos: 'v.',
        ipa: '/ˌɪntərˈsept/',
        meaningZh: '攔截；截收（通訊或目標）',
        definitionEn:
          'To stop, seize, or detect an aircraft, vessel, or message before it reaches its destination.',
        category: 'Operations & Routine',
        collocations: ['intercept a signal', 'intercept an aircraft'],
        exampleEn:
          'The listening post managed to intercept three unencrypted voice transmissions.',
        exampleZh: '監聽站成功截收到三段未加密的語音通訊。',
        isNavySpecial: false,
      },
      {
        id: 'b19-v12',
        bookId: 19,
        lessonNumber: 4,
        word: 'chokepoint',
        pos: 'n.',
        ipa: '/ˈtʃoʊkpɔɪnt/',
        meaningZh: '戰略咽喉要道；航道瓶頸',
        definitionEn:
          'A narrow strategic passage, such as a strait or canal, through which ships or forces must pass.',
        category: 'Naval & Maritime',
        collocations: ['maritime chokepoint', 'control a chokepoint'],
        exampleEn:
          'Securing the narrow chokepoint remained vital for uninterrupted resupply convoys.',
        exampleZh: '確保狹窄咽喉要道的安全對不間斷的補給船團至關重要。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b19-q01',
        bookId: 19,
        skill: 'grammar',
        stemEn:
          'If the duty analyst ______ the timestamp earlier, the task force would have caught the error before launch.',
        options: ['verified', 'has verified', 'had verified', 'would have verified'],
        correctIndex: 2,
        explanationEn:
          'A Type 3 past unreal conditional requires the past perfect (had + V-pp) inside the if-clause.',
        explanationZh:
          '第三類過去非真實條件句的 if 子句必須使用過去完成式 had + V-pp，不可用 would have。',
      },
      {
        id: 'b19-q02',
        bookId: 19,
        skill: 'tense',
        stemEn:
          'I wish our coalition partners ______ the updated encryption keys before the joint sortie began.',
        options: ['had shared', 'would share', 'have shared', 'shared'],
        correctIndex: 0,
        explanationEn:
          'Wishes expressing regret about a completed past action take the past perfect (had shared).',
        explanationZh:
          '對過去已結束之任務表達懊悔時，wish 後面的子句必須使用過去完成式 had shared。',
      },
      {
        id: 'b19-q03',
        bookId: 19,
        skill: 'grammar',
        stemEn:
          'The unverified cargo ship ______ through the storm without leaving a single radar return; its transponder was clearly switched off.',
        options: [
          'mustn’t have sailed',
          'shouldn’t vanish',
          'wouldn’t vanish',
          'couldn’t have vanished',
        ],
        correctIndex: 3,
        explanationEn:
          'To express strong disbelief or impossibility about a past event, use couldn’t have + V-pp.',
        explanationZh:
          '根據線索推測過去「不可能發生」，應使用 couldn’t have + V-pp。mustn’t have 在美語中不用於過去推測。',
      },
      {
        id: 'b19-q04',
        bookId: 19,
        skill: 'vocabulary',
        stemEn:
          'Before ordering a strike, the commander demanded satellite photos to ______ the human intelligence report.',
        options: ['evacuate', 'corroborate', 'jettison', 'attribute'],
        correctIndex: 1,
        explanationEn:
          'Corroborate means to confirm a report or claim using independent evidence.',
        explanationZh:
          'corroborate 意為「以獨立證據佐證、證實」情報報告，符合戰術查證語境。',
      },
      {
        id: 'b19-q05',
        bookId: 19,
        skill: 'vocabulary',
        stemEn:
          'Because allied vessels used incompatible data links, poor ______ slowed down target handoffs.',
        options: ['incursion', 'discrepancy', 'interoperability', 'contingency'],
        correctIndex: 2,
        explanationEn:
          'Interoperability refers to the ability of different military systems to work and exchange data together.',
        explanationZh:
          'interoperability 指盟軍系統之間的「互通性」，資料鏈不相容正是缺乏互通性。',
      },
      {
        id: 'b19-q06',
        bookId: 19,
        skill: 'tense',
        stemEn:
          'If only the radar operator ______ the faint contact seriously when it first crossed the outer sector.',
        options: ['takes', 'took', 'has taken', 'had taken'],
        correctIndex: 3,
        explanationEn:
          'If only + past perfect (had taken) expresses strong regret about a missed past action.',
        explanationZh:
          '句末有 when it first crossed 的過去時間線索，故 if only 須接 had taken 表對過去的強烈惋惜。',
      },
      {
        id: 'b19-q07',
        bookId: 19,
        skill: 'context',
        stemEn:
          'Officer A: The patrol boat missed the rendezvous window completely. Officer B: Their fuel line ______ ruptured, since they requested an emergency tow.',
        options: ['must have', 'had to', 'might not', 'would have'],
        correctIndex: 0,
        explanationEn:
          'The emergency tow provides strong evidence supporting a confident past deduction: must have.',
        explanationZh:
          '既然他們要求緊急拖帶，表示有強力證據推測「油管一定是破裂了」，故選 must have。',
      },
      {
        id: 'b19-q08',
        bookId: 19,
        skill: 'vocabulary',
        stemEn:
          'Maritime planners closely monitor the strait because closing that narrow ______ would stall global shipping.',
        options: ['sortie', 'chokepoint', 'discrepancy', 'reconnaissance'],
        correctIndex: 1,
        explanationEn:
          'A chokepoint is a narrow strategic waterway where traffic can be easily disrupted.',
        explanationZh:
          'chokepoint 指「戰略咽喉要道／海峽瓶頸」，符合中斷全球航運的敘述。',
      },
      {
        id: 'b19-q09',
        bookId: 19,
        skill: 'grammar',
        stemEn:
          'The joint team ______ avoided the false alarm if someone had cross-checked the raw acoustic logs.',
        options: ['will have', 'must', 'had', 'could have'],
        correctIndex: 3,
        explanationEn:
          'The main clause of a Type 3 conditional uses would/could/might + have + V-pp.',
        explanationZh:
          '第三類條件句的主句須使用 could have + V-pp，表達過去原本「有能力／有機會」避免誤報。',
      },
      {
        id: 'b19-q10',
        bookId: 19,
        skill: 'tense',
        stemEn:
          'Which sentence correctly expresses an unreal regret about yesterday’s briefing?',
        options: [
          'The XO wishes the briefer didn’t omit the tide chart yesterday.',
          'The XO wishes the briefer hasn’t omitted the tide chart yesterday.',
          'The XO wishes the briefer hadn’t omitted the tide chart yesterday.',
          'The XO wished the briefer wouldn’t omit the tide chart yesterday.',
        ],
        correctIndex: 2,
        explanationEn:
          'With the past time marker yesterday, wish takes the past perfect (hadn’t omitted).',
        explanationZh:
          'yesterday 明確指向過去事件，因此 wish 子句必須使用過去完成式 hadn’t omitted。',
      },
      {
        id: 'b19-q11',
        bookId: 19,
        skill: 'vocabulary',
        stemEn:
          'Audit personnel discovered a serious ______ between the ammunition manifest and the locker inventory.',
        options: ['discrepancy', 'sortie', 'incursion', 'surveillance'],
        correctIndex: 0,
        explanationEn:
          'Discrepancy means an inconsistency or mismatch between two records.',
        explanationZh:
          'discrepancy 意為兩份清單或數據之間的「差異、矛盾」。',
      },
      {
        id: 'b19-q12',
        bookId: 19,
        skill: 'context',
        stemEn:
          'The commander said, “If the weather hadn’t cleared at dawn, we would have canceled the reconnaissance flight.” What actually happened?',
        options: [
          'The weather remained bad and the flight was canceled.',
          'The weather cleared at dawn and the flight went ahead.',
          'The flight launched despite continuing heavy fog.',
          'The flight was postponed until the following evening.',
        ],
        correctIndex: 1,
        explanationEn:
          'A negative Type 3 if-clause implies the positive actually occurred: the weather cleared, so they flew.',
        explanationZh:
          '否定的第三類條件句代表事實為肯定：黎明天氣放晴了，因此偵察飛行並未取消。',
      },
      {
        id: 'b19-q13',
        bookId: 19,
        skill: 'grammar',
        stemEn:
          'The coastal radar ______ detected the low-flying drone, but the evidence is still inconclusive.',
        options: ['must have', 'couldn’t have', 'would have', 'might have'],
        correctIndex: 3,
        explanationEn:
          'When evidence is inconclusive, use might have (or could have) to express moderate possibility.',
        explanationZh:
          '後句強調證據尚無定論（inconclusive），因此推測語氣應保留不確定性，選 might have。',
      },
      {
        id: 'b19-q14',
        bookId: 19,
        skill: 'tense',
        stemEn:
          'If the night watch ______ the encrypted flash traffic, the destroyer would not have entered the restricted zone.',
        options: ['had intercepted', 'intercepted', 'would intercept', 'has intercepted'],
        correctIndex: 0,
        explanationEn:
          'The result clause (would not have entered) signals a Type 3 conditional, requiring had intercepted.',
        explanationZh:
          '主句為 would not have entered（過去結果），if 子句須搭配過去完成式 had intercepted。',
      },
      {
        id: 'b19-q15',
        bookId: 19,
        skill: 'context',
        stemEn:
          'During the AAR, the ops chief remarked, “Well, hindsight is 20/20—we certainly couldn’t have predicted the sudden submarine cable cut.” What is her tone?',
        options: [
          'Blaming the watch team for negligence',
          'Requesting immediate disciplinary hearings',
          'Acknowledging the event was unforeseeable at the time',
          'Denying that the cable outage occurred',
        ],
        correctIndex: 2,
        explanationEn:
          'Couldn’t have predicted plus hindsight is 20/20 signals the incident could not reasonably have been foreseen.',
        explanationZh:
          'couldn’t have predicted 搭配 hindsight is 20/20（事後諸葛），語氣是客觀說明當時無法預見。',
      },
    ],
  },
  {
    id: 20,
    level: 4,
    track: 'advanced',
    titleEn: 'Book 20: Naval Engineering & Technical Systems',
    titleZh: '輪機工程與技術維護',
    eclTarget: '84–88',
    primaryTense: 'Reduced Relative Clauses, Causative Passive & Advanced Quantifiers',
    themeSummaryZh:
      '聚焦艦艇推進系統、船體結構與定保檢修文本，熟練分詞簡化關係子句（主動/被動）、使役被動（have/get something done）與高階數量詞搭配主謂一致。',
    navyNoteZh:
      '美軍艦艇技術手冊（NSTM）與工單報表大量使用簡化分詞子句與使役被動句，以精簡呈現「委由廠商維修」與「設備狀態描述」。',
    patterns: [
      {
        id: 'b20-p1',
        titleEn: 'Reduced Relative Clauses (Active & Passive)',
        titleZh: '簡化關係子句（現在分詞與過去分詞）',
        tenseTag: 'Participle Reduction',
        formula: 'Noun + V-ing (active) / Noun + V-pp (passive)',
        affirmative:
          'The turbines operating at maximum load require hourly telemetry checks. / The bulkhead damaged during the gale has been reinforced.',
        negative:
          'Valves not meeting pressure tolerances must be tagged out immediately.',
        question:
          'Where are the schematics drafted by the shipyard engineers last quarter?',
        shortAnswer: 'The ones stored in Locker B are the latest revisions.',
        explanationZh:
          '當關係代名詞（who/which/that）當主詞時，可省略關代與 be 動詞：主動語態改為 V-ing（operating），被動語態保留過去分詞 V-pp（damaged）。',
        pitfallZh:
          '注意動詞主被動邏輯：The valve installed yesterday（被安裝的閥門）不可寫成 installing；若為否定簡化，not 放在分詞前面（not meeting）。',
      },
      {
        id: 'b20-p2',
        titleEn: 'Causative Passive (Have / Get Something Done)',
        titleZh: '使役被動句（委請專業單位完成）',
        tenseTag: 'Causative Passive',
        formula: 'S + have / get + Object + V-pp (+ by agent)',
        affirmative:
          'The chief engineer had the auxiliary generator calibrated by a certified technician.',
        negative:
          'The squadron did not get the sonar dome inspected before entering dry dock.',
        question:
          'How often does the ship have its propeller blades checked for cavitation?',
        shortAnswer: 'It has them inspected every twelve months.',
        explanationZh:
          '表示「請／讓他人對某物執行動作」，或某物遭遇某處理。受詞位於 have/get 與過去分詞 V-pp 之間；get 語氣較口語且略帶費力完成之義。',
        pitfallZh:
          '切勿將受詞後的動詞誤用為原形（had the generator calibrate 為錯誤）；若強調受詞「被校準」，必須用過去分詞 calibrated。',
      },
      {
        id: 'b20-p3',
        titleEn: 'Advanced Quantifiers & Subject-Verb Agreement',
        titleZh: '高階數量詞與主謂一致（neither of / a great deal of）',
        tenseTag: 'Quantifier Agreement',
        formula: 'Neither of + plural noun + singular verb / A great deal of + uncountable noun + singular verb',
        affirmative:
          'Neither of the redundant pumps shows signs of shaft fatigue. / A great deal of ballast water was shifted to stabilize the hull.',
        negative:
          'Not much of the retrofitted cabling requires replacement this cycle.',
        question:
          'Does either of the primary cooling lines leak under elevated pressure?',
        shortAnswer: 'No, neither of them does.',
        explanationZh:
          '正式英文與 ECL 考試中，neither of / either of 後接複數名詞或代名詞，動詞仍須採單數。a great deal of / a large amount of 僅接不可數名詞，搭配單數動詞。',
        pitfallZh:
          '切勿把 a great deal of 用於可數複數名詞（不可寫 a great deal of turbines，應改用 a great number of turbines）。',
      },
    ],
    vocabulary: [
      {
        id: 'b20-v01',
        bookId: 20,
        lessonNumber: 1,
        word: 'propulsion',
        pos: 'n.',
        ipa: '/prəˈpʌlʃən/',
        meaningZh: '推進系統；推進力',
        definitionEn:
          'The mechanical system or action of driving a ship, aircraft, or vehicle forward.',
        category: 'Naval & Maritime',
        collocations: ['propulsion plant', 'gas-turbine propulsion'],
        exampleEn:
          'Engineers isolated the starboard propulsion line to inspect the reduction gear.',
        exampleZh: '輪機人員隔離了右舷推進系統以檢查減速齒輪箱。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v02',
        bookId: 20,
        lessonNumber: 1,
        word: 'bulkhead',
        pos: 'n.',
        ipa: '/ˈbʌlkhed/',
        meaningZh: '水密隔艙壁；船內隔牆',
        definitionEn:
          'An upright watertight wall dividing the interior compartments of a ship.',
        category: 'Naval & Maritime',
        collocations: ['watertight bulkhead', 'reinforce a bulkhead'],
        exampleEn:
          'Closing every watertight bulkhead prevented flooding from spreading aft.',
        exampleZh: '關閉每道水密隔艙壁成功阻止進水向船尾蔓延。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v03',
        bookId: 20,
        lessonNumber: 1,
        word: 'retrofitted',
        pos: 'adj.',
        ipa: '/ˌretroʊˈfɪtɪd/',
        meaningZh: '加裝翻新的；改裝升級的',
        definitionEn:
          'Fitted with new components or upgraded technology not installed during original construction.',
        category: 'Maintenance & Tech',
        collocations: ['retrofitted system', 'newly retrofitted'],
        exampleEn:
          'The retrofitted radar mast cuts electrical draw by nearly fifteen percent.',
        exampleZh: '改裝升級後的雷達桅桿降低了近百分之十五的電力消耗。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v04',
        bookId: 20,
        lessonNumber: 2,
        word: 'cavitation',
        pos: 'n.',
        ipa: '/ˌkævɪˈteɪʃən/',
        meaningZh: '空蝕現象（螺旋槳氣泡侵蝕）',
        definitionEn:
          'The formation and collapse of vapor bubbles on fast-moving propellers or pumps, causing noise and pitting.',
        category: 'Naval & Maritime',
        collocations: ['propeller cavitation', 'reduce cavitation'],
        exampleEn:
          'Excessive cavitation increases acoustic signature and damages brass propeller blades.',
        exampleZh: '過度的空蝕現象會提高聲紋特徵並損傷銅質螺旋槳葉片。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v05',
        bookId: 20,
        lessonNumber: 2,
        word: 'overhaul',
        pos: 'n.',
        ipa: '/ˈoʊvərhɔːl/',
        meaningZh: '大修；徹底檢修',
        definitionEn:
          'A thorough examination, disassembly, and repair of machinery or an entire vessel.',
        category: 'Maintenance & Tech',
        collocations: ['scheduled overhaul', 'major overhaul'],
        exampleEn:
          'The frigate is scheduled for a six-month shipyard overhaul starting in October.',
        exampleZh: '該巡防艦預定於十月開始進行為期六個月的船廠大修。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v06',
        bookId: 20,
        lessonNumber: 2,
        word: 'calibrate',
        pos: 'v.',
        ipa: '/ˈkælɪbreɪt/',
        meaningZh: '校準；精密校正',
        definitionEn:
          'To adjust and verify an instrument against a standard so its readings are accurate.',
        category: 'Maintenance & Tech',
        collocations: ['calibrate sensors', 'properly calibrated'],
        exampleEn:
          'Technicians must calibrate the torque wrench before tightening engine mounts.',
        exampleZh: '技術人員在鎖緊主機基座前必須先校準扭力扳手。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v07',
        bookId: 20,
        lessonNumber: 3,
        word: 'redundant',
        pos: 'adj.',
        ipa: '/rɪˈdʌndənt/',
        meaningZh: '冗餘備援的（工程）；多餘的',
        definitionEn:
          'Designed as a duplicate backup component so a system keeps working if the primary fails.',
        category: 'Maintenance & Tech',
        collocations: ['redundant power supply', 'redundant system'],
        exampleEn:
          'Modern combat ships rely on redundant fiber-optic buses to survive battle damage.',
        exampleZh: '現代作戰艦艇仰賴冗餘備援的光纖匯流排以承受戰損。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v08',
        bookId: 20,
        lessonNumber: 3,
        word: 'telemetry',
        pos: 'n.',
        ipa: '/təˈlemətri/',
        meaningZh: '遙測數據；遠端監測',
        definitionEn:
          'The automatic collection and transmission of measurements from remote equipment to a control station.',
        category: 'Maintenance & Tech',
        collocations: ['engine telemetry', 'real-time telemetry'],
        exampleEn:
          'Real-time telemetry revealed a steady temperature rise in bearing number four.',
        exampleZh: '即時遙測數據顯示四號軸承溫度正穩定上升。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v09',
        bookId: 20,
        lessonNumber: 3,
        word: 'ballast',
        pos: 'n.',
        ipa: '/ˈbæləst/',
        meaningZh: '壓載水；壓艙物',
        definitionEn:
          'Heavy material or seawater pumped into ship tanks to maintain balance and stability.',
        category: 'Naval & Maritime',
        collocations: ['ballast tank', 'shift ballast'],
        exampleEn:
          'Flooding the lower ballast tanks improved the hull’s stability during high seas.',
        exampleZh: '將下層壓載艙注水提升了艦體在惡劣海象中的穩定度。',
        isNavySpecial: true,
      },
      {
        id: 'b20-v10',
        bookId: 20,
        lessonNumber: 4,
        word: 'fatigue',
        pos: 'n.',
        ipa: '/fəˈtiːɡ/',
        meaningZh: '（金屬或結構）疲勞；極度疲憊',
        definitionEn:
          'Weakening of metal or structural material caused by repeated stress or vibration cycles.',
        category: 'Maintenance & Tech',
        collocations: ['metal fatigue', 'structural fatigue'],
        exampleEn:
          'Ultrasonic testing detected early signs of metal fatigue along the deck frame.',
        exampleZh: '超音波檢測在甲板構架處發現早期金屬疲勞的跡象。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v11',
        bookId: 20,
        lessonNumber: 4,
        word: 'schematic',
        pos: 'n.',
        ipa: '/skiˈmætɪk/',
        meaningZh: '系統原理圖；電路配置圖',
        definitionEn:
          'A simplified diagram representing the components and connections of an electrical or mechanical system.',
        category: 'Maintenance & Tech',
        collocations: ['wiring schematic', 'consult the schematic'],
        exampleEn:
          'Consult the updated hydraulic schematic before opening the manifold valve.',
        exampleZh: '開啟歧管閥門前，請先查閱更新後的液壓原理圖。',
        isNavySpecial: false,
      },
      {
        id: 'b20-v12',
        bookId: 20,
        lessonNumber: 4,
        word: 'commissioning',
        pos: 'n.',
        ipa: '/kəˈmɪʃənɪŋ/',
        meaningZh: '（艦艇）成軍服役；設備調試啟用',
        definitionEn:
          'The formal process of testing and placing a newly built ship or major system into active service.',
        category: 'Naval & Maritime',
        collocations: ['commissioning ceremony', 'pre-commissioning trials'],
        exampleEn:
          'Dockside trials must conclude two weeks prior to the destroyer’s commissioning.',
        exampleZh: '碼頭測試必須在驅逐艦成軍典禮前兩週完成。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b20-q01',
        bookId: 20,
        skill: 'grammar',
        stemEn:
          'The auxiliary pumps ______ during last month’s yard period passed every pressure test today.',
        options: ['installing', 'installed', 'were installed', 'to install'],
        correctIndex: 1,
        explanationEn:
          'Reduced passive relative clause: (which were) installed shortens cleanly to installed.',
        explanationZh:
          '此為被動簡化關係子句，原句為 which were installed，省略關代與 be 動詞後保留過去分詞 installed。',
      },
      {
        id: 'b20-q02',
        bookId: 20,
        skill: 'grammar',
        stemEn:
          'The engineering officer had the sonar transducers ______ before the ship departed for sea trials.',
        options: ['calibrate', 'calibrating', 'to calibrate', 'calibrated'],
        correctIndex: 3,
        explanationEn:
          'In causative passive structure (have + object + V-pp), the transducers receive the action, so use calibrated.',
        explanationZh:
          '使役被動句型 have + 受詞 + V-pp 表示請專業人員將聲納換能器「校準」，故選 calibrated。',
      },
      {
        id: 'b20-q03',
        bookId: 20,
        skill: 'grammar',
        stemEn:
          'Neither of the two backup diesel generators ______ sufficient voltage to run the aft crane alone.',
        options: ['produces', 'produce', 'are producing', 'were producing'],
        correctIndex: 0,
        explanationEn:
          'In formal English tested on the ECL, neither of + plural noun takes a singular verb (produces).',
        explanationZh:
          '正式文法與 ECL 考試中，neither of 接複數名詞時，動詞須維持單數型態 produces。',
      },
      {
        id: 'b20-q04',
        bookId: 20,
        skill: 'vocabulary',
        stemEn:
          'Repeated wave slamming eventually causes microscopic cracks known as structural ______.',
        options: ['telemetry', 'ballast', 'fatigue', 'cavitation'],
        correctIndex: 2,
        explanationEn:
          'Structural or metal fatigue is the weakening of materials caused by repeated cyclic loading.',
        explanationZh:
          '反覆應力造成的微細裂紋與材料弱化稱為結構疲勞（structural fatigue）。',
      },
      {
        id: 'b20-q05',
        bookId: 20,
        skill: 'vocabulary',
        stemEn:
          'Excessive propeller ______ creates noisy vapor bubbles that can reveal a submarine’s position.',
        options: ['commissioning', 'cavitation', 'overhaul', 'schematic'],
        correctIndex: 1,
        explanationEn:
          'Cavitation describes vapor bubbles forming and collapsing on high-speed propeller blades.',
        explanationZh:
          '螺旋槳高速旋轉產生氣泡並破裂、發出噪音的現象稱為空蝕現象（cavitation）。',
      },
      {
        id: 'b20-q06',
        bookId: 20,
        skill: 'tense',
        stemEn:
          'By inspecting the technicians ______ the turbine blades, the supervisor verified proper alignment.',
        options: ['replacing', 'replace', 'replaced', 'to replacing'],
        correctIndex: 0,
        explanationEn:
          'Active participle reduction: technicians (who were) replacing the blades performs the action actively.',
        explanationZh:
          '技術人員為主動執行更換葉片的一方，故簡化為主動現在分詞 replacing。',
      },
      {
        id: 'b20-q07',
        bookId: 20,
        skill: 'grammar',
        stemEn:
          'A great deal of ______ was pumped from the port tank to bring the hull back upright.',
        options: ['cylinders', 'gaskets', 'valves', 'ballast water'],
        correctIndex: 3,
        explanationEn:
          'A great deal of modifies only uncountable nouns such as ballast water.',
        explanationZh:
          'a great deal of 僅能修飾不可數名詞，四選項中只有 ballast water 為不可數。',
      },
      {
        id: 'b20-q08',
        bookId: 20,
        skill: 'vocabulary',
        stemEn:
          'Aircraft carriers use ______ electrical buses so that losing one cable does not shut down the radar.',
        options: ['retrofitted', 'calibrated', 'redundant', 'fatigued'],
        correctIndex: 2,
        explanationEn:
          'Redundant systems provide backup duplication to keep critical functions running after damage.',
        explanationZh:
          'redundant 在工程中指「冗餘備援的」，避免單一線路受損造成全系統癱瘓。',
      },
      {
        id: 'b20-q09',
        bookId: 20,
        skill: 'context',
        stemEn:
          'Foreman: Should we repair the cracked gear housing onboard? Chief: No, it is safer to ______ at the naval shipyard.',
        options: ['get it welded', 'get welded it', 'have it weld', 'have weld it'],
        correctIndex: 0,
        explanationEn:
          'Causative passive word order is get + object (it) + past participle (welded).',
        explanationZh:
          '使役被動語序必須為 get / have + 受詞 + V-pp，因此正確寫法為 get it welded。',
      },
      {
        id: 'b20-q10',
        bookId: 20,
        skill: 'vocabulary',
        stemEn:
          'Before cutting into the console, the electrician double-checked the color codes on the wiring ______.',
        options: ['overhaul', 'schematic', 'bulkhead', 'propulsion'],
        correctIndex: 1,
        explanationEn:
          'A wiring schematic is the technical diagram displaying electrical connections and codes.',
        explanationZh:
          '查閱線路色碼與接線配置必須看配線原理圖（wiring schematic）。',
      },
      {
        id: 'b20-q11',
        bookId: 20,
        skill: 'tense',
        stemEn:
          'Any sensor ______ outside the calibrated threshold will automatically trigger a maintenance alert.',
        options: ['operates', 'operated', 'is operating', 'operating'],
        correctIndex: 3,
        explanationEn:
          'Operating replaces which operates in an active reduced relative clause.',
        explanationZh:
          '原句為 Any sensor that operates...，簡化為現在分詞片語 operating；若選 operates 會造成雙動詞錯誤。',
      },
      {
        id: 'b20-q12',
        bookId: 20,
        skill: 'context',
        stemEn:
          'Engineer A: The starboard shaft vibrated twice as much during the turn. Engineer B: We should check whether the yard ______ the bearings properly last week.',
        options: ['was aligned', 'had us to align', 'had aligned', 'got aligning'],
        correctIndex: 2,
        explanationEn:
          'Simple past perfect (had aligned) correctly indicates the shipyard performed the alignment before the turn.',
        explanationZh:
          '船廠在上週（早於測試轉彎）是否已完成校對，使用過去完成式 had aligned 最為精準。',
      },
      {
        id: 'b20-q13',
        bookId: 20,
        skill: 'tense',
        stemEn:
          'The frigate is currently getting its bow sonar ______ after completing a five-year overhaul.',
        options: ['upgrading', 'upgraded', 'upgrade', 'to upgrade'],
        correctIndex: 1,
        explanationEn:
          'Continuous causative passive: is getting + object + V-pp (upgraded).',
        explanationZh:
          '進行式的使役被動結構為 is getting + 受詞 + V-pp，表示艦艏聲納「正在接受升級工程」。',
      },
      {
        id: 'b20-q14',
        bookId: 20,
        skill: 'context',
        stemEn:
          'Notice: “Neither of the aft hatch seals requires immediate replacement, though both show minor wear.” What does this notice indicate?',
        options: [
          'Both seals are still serviceable for now.',
          'Both seals need urgent welding.',
          'One seal must be replaced immediately.',
          'Neither seal was inspected this week.',
        ],
        correctIndex: 0,
        explanationEn:
          'Neither requires immediate replacement means zero of the two need replacing right now.',
        explanationZh:
          'neither of... requires immediate replacement 表示兩個密封件目前皆尚堪用、不需立即更換。',
      },
      {
        id: 'b20-q15',
        bookId: 20,
        skill: 'context',
        stemEn:
          'During sea trials, live ______ piped back to shore lets specialists diagnose pump issues before the ship returns.',
        options: ['bulkhead', 'ballast', 'commissioning', 'telemetry'],
        correctIndex: 3,
        explanationEn:
          'Telemetry is remote measurement data transmitted continuously from shipboard sensors to shore.',
        explanationZh:
          '從海上即時回傳岸上供專家診斷的遠端數據稱為遙測資料（telemetry）。',
      },
    ],
  },
  {
    id: 21,
    level: 4,
    track: 'advanced',
    titleEn: 'Book 21: Command Briefings & Strategic Policy',
    titleZh: '指揮簡報與戰略政策',
    eclTarget: '86–90',
    primaryTense: 'Mandative Subjunctive Mood & Future Perfect',
    themeSummaryZh:
      '模擬艦隊指揮簡報、國防預算協調與戰略政策文件，精熟假設語氣（Subjunctive Mood：insist/recommend/vital that S + V）以及未來完成式（will have + V-pp）來規劃任務里程碑。',
    navyNoteZh:
      '高階參謀寫作與作戰指令（OPORD）極常使用假設語氣動詞原形，例如 It is imperative that all units maintain...，語氣嚴謹且無模糊空間。',
    patterns: [
      {
        id: 'b21-p1',
        titleEn: 'Mandative Subjunctive Mood (Verbs)',
        titleZh: '命令與建議類動詞之假設語氣',
        tenseTag: 'Subjunctive Mood',
        formula: 'S + insist / recommend / demand / mandate + that + S + (not) + base V',
        affirmative:
          'The admiral insisted that every task force commander ratify the revised rules before Friday.',
        negative:
          'Policy advisors recommended that the ministry not allocate supplemental funds without an audit.',
        question:
          'Did the joint committee demand that the contractor expedite the radar delivery?',
        shortAnswer: 'Yes, it demanded that the firm deliver it a month early.',
        explanationZh:
          '在 insist、recommend、suggest、demand、require、mandate 等表「要求、建議、規定」的動詞後，that 子句無論主詞為第三人稱單數或過去時態，皆須使用動詞原形（或 be 動詞原形 be）。',
        pitfallZh:
          '最常見的 ECL 陷阱是在第三人稱單數主詞後加上 -s（如 insisted that the officer submits）或誤用過去式（submitted）。否定式直接用 not + 動詞原形，不加 do/does。',
      },
      {
        id: 'b21-p2',
        titleEn: 'Subjunctive Mood (Impersonal Adjectives)',
        titleZh: '重要性形容詞引導之假設語氣',
        tenseTag: 'Subjunctive Mood',
        formula: 'It is vital / imperative / essential / crucial + that + S + (not) + be / base V',
        affirmative:
          'It is vital that deterrence remain credible throughout the quarterly rotation.',
        negative:
          'It is essential that operational compliance not be compromised for short-term speed.',
        question:
          'Is it imperative that the flagship stay within secure communications range?',
        shortAnswer: 'Yes, it is imperative that it remain connected continuously.',
        explanationZh:
          '以 It is + vital / imperative / essential / crucial / mandatory + that 帶出的主詞子句同樣使用假設語氣：主動用原形動詞（remain），被動用 be + V-pp（be compromised）。',
        pitfallZh:
          '遇到被動語態不可寫成 is not compromised，必須使用 be 原形：not be compromised。',
      },
      {
        id: 'b21-p3',
        titleEn: 'Future Perfect Tense for Deadlines',
        titleZh: '未來完成式（評估里程碑進度）',
        tenseTag: 'Future Perfect',
        formula: 'S + will / shall + have + V-pp (+ by / before + future time)',
        affirmative:
          'By December, the shipyard will have completed all scheduled upgrades on the flagship.',
        negative:
          'The coalition will not have finalized the bilateral directive before the summit convenes.',
        question:
          'Will the logistics wing have delivered the replacement modules by 0800 tomorrow?',
        shortAnswer: 'Yes, they will have. / No, they will not have.',
        explanationZh:
          '表示在未來某個特定時間點「之前已經完成」的動作，常搭配 by the end of、by the time + 現在式、before + 未來時間點。',
        pitfallZh:
          '在 by the time / before 引導的時間副詞子句中，必須使用現在簡單式（before the summit convenes），不可使用 will convene。',
      },
    ],
    vocabulary: [
      {
        id: 'b21-v01',
        bookId: 21,
        lessonNumber: 1,
        word: 'mandate',
        pos: 'n.',
        ipa: '/ˈmændeɪt/',
        meaningZh: '授權指令；正式任務要求',
        definitionEn:
          'An official order or commission given to a unit, agency, or leader to carry out a specific policy.',
        category: 'Finance & Admin',
        collocations: ['clear mandate', 'operational mandate'],
        exampleEn:
          'The coalition’s revised mandate expanded maritime escort coverage to southern lanes.',
        exampleZh: '聯盟修訂後的授權指令將海上護航範圍擴大至南部航道。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v02',
        bookId: 21,
        lessonNumber: 1,
        word: 'directive',
        pos: 'n.',
        ipa: '/dəˈrektɪv/',
        meaningZh: '指令；訓令',
        definitionEn:
          'An official and authoritative instruction issued by a higher headquarters.',
        category: 'Operations & Routine',
        collocations: ['policy directive', 'issue a directive'],
        exampleEn:
          'Headquarters issued a new directive tightening cyber-hygiene checks across all bases.',
        exampleZh: '總部發布了新訓令，收緊各基地的資安衛生稽核。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v03',
        bookId: 21,
        lessonNumber: 1,
        word: 'deterrence',
        pos: 'n.',
        ipa: '/dɪˈtɜːrəns/',
        meaningZh: '嚇阻力；威懾戰略',
        definitionEn:
          'The strategy of maintaining credible capability to discourage an adversary from taking hostile action.',
        category: 'Naval & Maritime',
        collocations: ['credible deterrence', 'maritime deterrence'],
        exampleEn:
          'Forward-deployed submarines provide credible deterrence across vital sea approaches.',
        exampleZh: '前沿部署的潛艦在關鍵海上進近航道提供可信的嚇阻力。',
        isNavySpecial: true,
      },
      {
        id: 'b21-v04',
        bookId: 21,
        lessonNumber: 2,
        word: 'compliance',
        pos: 'n.',
        ipa: '/kəmˈplaɪəns/',
        meaningZh: '合規；遵行規定',
        definitionEn:
          'The state of obeying or adhering strictly to orders, laws, or technical regulations.',
        category: 'Finance & Admin',
        collocations: ['strict compliance', 'in compliance with'],
        exampleEn:
          'Inspectors verified that all fuel depots remained in strict compliance with safety codes.',
        exampleZh: '督察人員確認所有油料庫皆嚴格遵守安全規範。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v05',
        bookId: 21,
        lessonNumber: 2,
        word: 'allocate',
        pos: 'v.',
        ipa: '/ˈæləkeɪt/',
        meaningZh: '分配；撥付（資源或預算）',
        definitionEn:
          'To formally designate money, equipment, or personnel for a particular mission or purpose.',
        category: 'Finance & Admin',
        collocations: ['allocate funding', 'allocate assets'],
        exampleEn:
          'The ministry agreed to allocate additional funds for unmanned surface patrol craft.',
        exampleZh: '部會同意撥付額外預算用於無人水面巡邏艇。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v06',
        bookId: 21,
        lessonNumber: 2,
        word: 'ratify',
        pos: 'v.',
        ipa: '/ˈrætɪfaɪ/',
        meaningZh: '正式批准；認可條約或協議',
        definitionEn:
          'To sign or give formal legislative approval to a treaty, agreement, or policy charter.',
        category: 'Finance & Admin',
        collocations: ['ratify an agreement', 'formally ratify'],
        exampleEn:
          'All participating governments must ratify the defense pact before it enters into force.',
        exampleZh: '所有參與國政府都必須正式批准該防衛協定，協定方可生效。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v07',
        bookId: 21,
        lessonNumber: 3,
        word: 'doctrine',
        pos: 'n.',
        ipa: '/ˈdɑːktrɪn/',
        meaningZh: '軍事準則；作戰教範',
        definitionEn:
          'Established fundamental principles that guide military forces in executing campaigns and operations.',
        category: 'Operations & Routine',
        collocations: ['joint doctrine', 'updated doctrine'],
        exampleEn:
          'Updated joint doctrine emphasizes decentralized command when satellite links degrade.',
        exampleZh: '新版聯合作戰準則強調在衛星鏈路弱化時採去中心化指揮。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v08',
        bookId: 21,
        lessonNumber: 3,
        word: 'flagship',
        pos: 'n.',
        ipa: '/ˈflæɡʃɪp/',
        meaningZh: '旗艦；最具代表性的核心艦艇',
        definitionEn:
          'The primary ship of a naval fleet carrying the commanding admiral and staff.',
        category: 'Naval & Maritime',
        collocations: ['fleet flagship', 'aboard the flagship'],
        exampleEn:
          'The fleet flagship hosted senior liaison officers during the multinational planning conference.',
        exampleZh: '艦隊旗艦在多國策劃會議期間接待了高階聯絡官。',
        isNavySpecial: true,
      },
      {
        id: 'b21-v09',
        bookId: 21,
        lessonNumber: 3,
        word: 'escalation',
        pos: 'n.',
        ipa: '/ˌeskəˈleɪʃən/',
        meaningZh: '局勢升級；衝突擴大',
        definitionEn:
          'A rapid increase in the intensity, scope, or risk of a conflict or crisis.',
        category: 'Operations & Routine',
        collocations: ['avoid escalation', 'rapid escalation'],
        exampleEn:
          'Disciplined radio warnings helped prevent unintended escalation during the close pass.',
        exampleZh: '嚴守紀律的無線電警告有助於防止近距離通過時發生意外局勢升級。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v10',
        bookId: 21,
        lessonNumber: 4,
        word: 'accountability',
        pos: 'n.',
        ipa: '/əˌkaʊntəˈbɪləti/',
        meaningZh: '問責制；明確責任歸屬',
        definitionEn:
          'The obligation of leaders and personnel to accept responsibility and answer for outcomes.',
        category: 'Ranks & Personnel',
        collocations: ['command accountability', 'ensure accountability'],
        exampleEn:
          'Transparent audit logs strengthen accountability across decentralized supply depots.',
        exampleZh: '透明的稽核日誌強化了各分散補給庫的責任歸屬。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v11',
        bookId: 21,
        lessonNumber: 4,
        word: 'expedite',
        pos: 'v.',
        ipa: '/ˈekspədaɪt/',
        meaningZh: '加速處理；催辦',
        definitionEn:
          'To make an administrative process, approval, or shipment happen more quickly.',
        category: 'Finance & Admin',
        collocations: ['expedite delivery', 'expedite clearance'],
        exampleEn:
          'The logistics chief worked overnight to expedite customs clearance for spare avionics.',
        exampleZh: '後勤主管連夜協調，以加速航電備品的通關作業。',
        isNavySpecial: false,
      },
      {
        id: 'b21-v12',
        bookId: 21,
        lessonNumber: 4,
        word: 'task force',
        pos: 'n.',
        ipa: '/ˈtæsk fɔːrs/',
        meaningZh: '特遣艦隊；任務編組',
        definitionEn:
          'A temporary naval or joint force assembled to accomplish a specific mission.',
        category: 'Naval & Maritime',
        collocations: ['combined task force', 'deploy a task force'],
        exampleEn:
          'A combined maritime task force was stood up to safeguard humanitarian sealift routes.',
        exampleZh: '一支聯合海上特遣編隊已正式成編，負責維護人道海運航線安全。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b21-q01',
        bookId: 21,
        skill: 'grammar',
        stemEn:
          'The commander insisted that every duty officer ______ the updated directive before standing watch.',
        options: ['reviews', 'reviewed', 'will review', 'review'],
        correctIndex: 3,
        explanationEn:
          'Verbs of command like insist take the mandative subjunctive: base verb form (review) regardless of subject or tense.',
        explanationZh:
          'insist 為要求類動詞，that 子句須採假設語氣使用動詞原形 review，不加 -s 也不變過去式。',
      },
      {
        id: 'b21-q02',
        bookId: 21,
        skill: 'tense',
        stemEn:
          'By the time the ambassador arrives next Tuesday, the joint staff ______ the final briefing deck.',
        options: ['will finalize', 'will have finalized', 'has finalized', 'would finalize'],
        correctIndex: 1,
        explanationEn:
          'By the time + present simple points to a deadline before which an action will be complete: future perfect (will have finalized).',
        explanationZh:
          'by the time + 現在式引導未來截止時間點，主句需用未來完成式 will have finalized 表示屆時已完工。',
      },
      {
        id: 'b21-q03',
        bookId: 21,
        skill: 'grammar',
        stemEn:
          'It is imperative that classified radio logs ______ stored outside the secure operations room.',
        options: ['are not', 'be not been', 'not be', 'will not be'],
        correctIndex: 2,
        explanationEn:
          'Negative passive subjunctive uses not + be + V-pp (not be stored).',
        explanationZh:
          'It is imperative that 的否定被動假設語氣結構為 not + be + V-pp，因此應選 not be。',
      },
      {
        id: 'b21-q04',
        bookId: 21,
        skill: 'vocabulary',
        stemEn:
          'Strong naval readiness supports credible ______ so adversaries think twice before violating borders.',
        options: ['deterrence', 'accountability', 'escalation', 'compliance'],
        correctIndex: 0,
        explanationEn:
          'Deterrence is discouraging hostile acts through credible defensive capability.',
        explanationZh:
          'deterrence（嚇阻力）指以可信實力勸阻敵方不敢輕舉妄動。',
      },
      {
        id: 'b21-q05',
        bookId: 21,
        skill: 'vocabulary',
        stemEn:
          'The logistics office requested direct funding to ______ the shipment of critical propulsion parts.',
        options: ['ratify', 'mandate', 'escalate', 'expedite'],
        correctIndex: 3,
        explanationEn:
          'Expedite means to speed up a shipment, approval, or process.',
        explanationZh:
          'expedite 意為「加速推動、催辦」，符合縮短關鍵零件運輸時程的語境。',
      },
      {
        id: 'b21-q06',
        bookId: 21,
        skill: 'tense',
        stemEn:
          'By the end of the fiscal year, the ministry ______ twenty percent of the budget to cyber defense.',
        options: ['is allocating', 'allocated', 'will have allocated', 'would have allocated'],
        correctIndex: 2,
        explanationEn:
          'By the end of the fiscal year signals completion before a future cutoff: will have allocated.',
        explanationZh:
          'by the end of the fiscal year 為典型未來完成式時間標記，選 will have allocated。',
      },
      {
        id: 'b21-q07',
        bookId: 21,
        skill: 'context',
        stemEn:
          'Senior Advisor: Do you think the committee will approve the pact? Director: They recommended that we ______ all annexes before Friday’s vote.',
        options: ['revised', 'revise', 'revises', 'would revise'],
        correctIndex: 1,
        explanationEn:
          'Recommend that + subject requires the base subjunctive form (revise).',
        explanationZh:
          'recommend that 子句須採假設語氣動詞原形 revise，即使前句為過去式 recommended 亦同。',
      },
      {
        id: 'b21-q08',
        bookId: 21,
        skill: 'vocabulary',
        stemEn:
          'Before the defense treaty takes effect, parliament must formally ______ the signed agreement.',
        options: ['ratify', 'expedite', 'allocate', 'deter'],
        correctIndex: 0,
        explanationEn:
          'Ratify means to grant formal legislative approval to a signed treaty or agreement.',
        explanationZh:
          'ratify 指國會或最高機關「正式批准」已簽署的條約或協議。',
      },
      {
        id: 'b21-q09',
        bookId: 21,
        skill: 'tense',
        stemEn:
          'Will the shipyard ______ the flagship’s radar refit before the summer deployment ______?',
        options: [
          'complete / will start',
          'have completed / will start',
          'have completed / starts',
          'completed / starts',
        ],
        correctIndex: 2,
        explanationEn:
          'Use future perfect (have completed) in the question clause and simple present (starts) in the before-clause.',
        explanationZh:
          '主句詢問截止日前是否已完成（have completed），而 before 副詞子句須用現在簡單式 starts。',
      },
      {
        id: 'b21-q10',
        bookId: 21,
        skill: 'grammar',
        stemEn:
          'It is essential that the liaison officer ______ fluent in maritime terminology for the briefing.',
        options: ['is', 'was', 'being', 'be'],
        correctIndex: 3,
        explanationEn:
          'After It is essential that, the verb to be must appear in its base subjunctive form: be.',
        explanationZh:
          '在 It is essential that 引導的子句中，be 動詞必須維持原形 be，不可變化為 is。',
      },
      {
        id: 'b21-q11',
        bookId: 21,
        skill: 'vocabulary',
        stemEn:
          'Updated joint ______ now guides how ships share targeting data when GPS signals are jammed.',
        options: ['flagship', 'doctrine', 'escalation', 'compliance'],
        correctIndex: 1,
        explanationEn:
          'Doctrine refers to the formal principles guiding military operations.',
        explanationZh:
          'doctrine 為指導軍事行動與作業方式的「作戰準則／教範」。',
      },
      {
        id: 'b21-q12',
        bookId: 21,
        skill: 'context',
        stemEn:
          'Which statement is grammatically correct in a formal command memo?',
        options: [
          'Headquarters mandates that every unit submit a readiness report weekly.',
          'Headquarters mandates that every unit submits a readiness report weekly.',
          'Headquarters mandates that every unit submitted a readiness report weekly.',
          'Headquarters mandates that every unit will submit a readiness report weekly.',
        ],
        correctIndex: 0,
        explanationEn:
          'Mandate takes the subjunctive base form (submit), even with the singular subject every unit.',
        explanationZh:
          'mandates that 後接假設語氣動詞原形 submit，即使主詞是單數 every unit 也不加 -s。',
      },
      {
        id: 'b21-q13',
        bookId: 21,
        skill: 'tense',
        stemEn:
          'The deputy warned that the squadron ______ all training hours unless extra simulators open next month.',
        options: ['has not logged', 'did not log', 'will not have logged', 'not have logged'],
        correctIndex: 2,
        explanationEn:
          'Future perfect negative (will not have logged) expresses failure to reach a future benchmark.',
        explanationZh:
          '表達若無額外模擬機支援，屆時將「尚未累計完成」訓練時數，故用 will not have logged。',
      },
      {
        id: 'b21-q14',
        bookId: 21,
        skill: 'context',
        stemEn:
          'Briefing excerpt: “Although minor delays remain, our combined task force will have achieved full certification prior to the August exercise.” What does this tell listeners?',
        options: [
          'Certification has already been canceled.',
          'Full certification is expected before August begins.',
          'The August exercise is postponed until next year.',
          'Only one ship will receive certification.',
        ],
        correctIndex: 1,
        explanationEn:
          'Will have achieved prior to August confirms completion is projected before the exercise opens.',
        explanationZh:
          'will have achieved prior to the August exercise 表示預期在八月演習開始前完成全面認證。',
      },
      {
        id: 'b21-q15',
        bookId: 21,
        skill: 'vocabulary',
        stemEn:
          'Clear chains of command promote ______ when unexpected errors occur during complex operations.',
        options: ['directive', 'deterrence', 'escalation', 'accountability'],
        correctIndex: 3,
        explanationEn:
          'Accountability means clearly assigning and answering for responsibility in operations.',
        explanationZh:
          '清晰的指揮鏈能強化「問責與責任歸屬（accountability）」。',
      },
    ],
  },
  {
    id: 22,
    level: 4,
    track: 'advanced',
    titleEn: 'Book 22: Crisis Response & Damage Control',
    titleZh: '危機處置與損管應變',
    eclTarget: '88–92',
    primaryTense: 'Mixed & Inverted Conditionals & Clauses of Concession',
    themeSummaryZh:
      '聚焦艦艇破口搶救、醫療後送與惡劣海象應變，攻克混合條件句、省略 if 之倒裝條件句（Had we known / Should it fail / Were they to），以及讓步轉折句（despite / although / whereas）。',
    navyNoteZh:
      '損管簡報與海上遇險通報要求用詞果決精準，倒裝條件句常見於高階指揮信函與 ECL 閱讀壓軸題。',
    patterns: [
      {
        id: 'b22-p1',
        titleEn: 'Mixed Conditionals (Past Cause → Present Result)',
        titleZh: '混合條件句（過去原因導致現在結果）',
        tenseTag: 'Mixed Conditional',
        formula: 'If + S + had + V-pp, S + would / could / might + base V (now)',
        affirmative:
          'If damage control teams had not sealed the breach quickly, the ship would be listing heavily now.',
        negative:
          'If the crew had skipped last month’s triage drill, they would not be responding so calmly today.',
        question:
          'Would the hull still be stable right now if engineers had not jettisoned the damaged pod?',
        shortAnswer: 'No, it would be listing severely.',
        explanationZh:
          '當條件發生在過去、但結果影響持續到「現在」時，if 子句維持過去完成式（had + V-pp），主句改用第二類條件句結構（would + 原形動詞），常搭配 now / today / right now。',
        pitfallZh:
          '若主句沒有出現 now / today 等現在線索，學生易誤選 would have + V-pp；務必判斷結果是停留在過去還是延續至今。',
      },
      {
        id: 'b22-p2',
        titleEn: 'Inverted Conditionals (Had / Should / Were)',
        titleZh: '省略 if 之倒裝條件句',
        tenseTag: 'Inverted Conditional',
        formula: 'Had + S + V-pp / Should + S + base V / Were + S + to + base V',
        affirmative:
          'Had the watch noticed the seepage earlier, containment would have taken half the time.',
        negative:
          'Should the main bilge pump fail during the storm, engage the portable eductor immediately.',
        question:
          'Were the hull integrity to deteriorate further, would you order an evacuation?',
        shortAnswer: 'Yes, we would initiate abandon-ship stations immediately.',
        explanationZh:
          '正式英文可省略 if，將 had、should 或 were 提前至句首構成倒裝：Had we known (= If we had known)；Should it fail (= If it should fail)；Were it to happen (= If it were to happen)。',
        pitfallZh:
          '倒裝句的否定不可把 hadn’t / shouldn’t 整個提前，必須分開寫成 Had we not known... 或 Should the system not respond...。',
      },
      {
        id: 'b22-p3',
        titleEn: 'Concession & Contrast (Despite / Although / Whereas)',
        titleZh: '讓步與對比連接詞（despite / although / whereas）',
        tenseTag: 'Concession Clause',
        formula: 'Despite / In spite of + N / V-ing; Although / Even though + S + V; Whereas + S + V',
        affirmative:
          'Despite the hull breach, the crew maintained full propulsion. / Although sea state deteriorated, triage proceeded smoothly.',
        negative:
          'The forward deck stayed dry, whereas the aft compartment took on seawater rapidly.',
        question:
          'Did the rescue helicopter launch despite the severe wind volatility?',
        shortAnswer: 'Yes, it launched despite the crosswinds.',
        explanationZh:
          'despite / in spite of 為介系詞，後接名詞或動名詞（V-ing）；although / even though / though 為從屬連接詞，後接完整子句；whereas 用於強烈對比兩種相反情況。',
        pitfallZh:
          '切勿寫 despite of 或 although + 名詞。若要接句子且保留 despite，須改寫為 despite the fact that + 完整子句。',
      },
    ],
    vocabulary: [
      {
        id: 'b22-v01',
        bookId: 22,
        lessonNumber: 1,
        word: 'breach',
        pos: 'n.',
        ipa: '/briːtʃ/',
        meaningZh: '破口；結構裂口；（安全）突破口',
        definitionEn:
          'A hole, rupture, or serious break in a ship’s hull, wall, or security perimeter.',
        category: 'Naval & Maritime',
        collocations: ['hull breach', 'seal a breach'],
        exampleEn:
          'Shores and wedges held the temporary patch over the starboard hull breach.',
        exampleZh: '支撐木與木楔固定住了右舷船殼破口上的臨時補丁。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v02',
        bookId: 22,
        lessonNumber: 1,
        word: 'containment',
        pos: 'n.',
        ipa: '/kənˈteɪnmənt/',
        meaningZh: '圍堵；控制災情不外擴',
        definitionEn:
          'The act of keeping a fire, flood, spill, or crisis restricted within a defined area.',
        category: 'Operations & Routine',
        collocations: ['fire containment', 'containment perimeter'],
        exampleEn:
          'Rapid containment kept the hydraulic fire from reaching the ammunition locker.',
        exampleZh: '迅速的圍堵作業防止了液壓火災蔓延至彈藥庫。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v03',
        bookId: 22,
        lessonNumber: 1,
        word: 'evacuate',
        pos: 'v.',
        ipa: '/ɪˈvækjueɪt/',
        meaningZh: '撤離；疏散人員',
        definitionEn:
          'To move personnel quickly from a dangerous compartment, ship, or zone to safety.',
        category: 'Medical & Fitness',
        collocations: ['evacuate casualties', 'safely evacuate'],
        exampleEn:
          'Corpsmen helped evacuate smoke-inhalation victims to the hangar bay triage area.',
        exampleZh: '醫護兵協助將嗆傷人員疏散至機庫甲板檢傷區。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v04',
        bookId: 22,
        lessonNumber: 2,
        word: 'compartmentalize',
        pos: 'v.',
        ipa: '/ˌkɑːmpɑːrtˈmentəlaɪz/',
        meaningZh: '分艙隔離；將風險區塊化',
        definitionEn:
          'To isolate sections of a ship or operation so damage in one area cannot spread to others.',
        category: 'Naval & Maritime',
        collocations: ['compartmentalize damage', 'compartmentalize information'],
        exampleEn:
          'Sealing watertight doors allows crews to compartmentalize flooding during combat.',
        exampleZh: '封閉水密門讓艦員能在作戰時將進水進行分艙隔離。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v05',
        bookId: 22,
        lessonNumber: 2,
        word: 'compromised',
        pos: 'adj.',
        ipa: '/ˈkɑːmprəmaɪzd/',
        meaningZh: '受損的；安全性遭破壞的',
        definitionEn:
          'Weakened, damaged, or exposed so that structural integrity or security can no longer be trusted.',
        category: 'Operations & Routine',
        collocations: ['compromised integrity', 'compromised network'],
        exampleEn:
          'Because the seal was compromised, divers inspected the intake before restarting.',
        exampleZh: '由於密封狀態已受損，潛水員在重啟前檢查了進水口。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v06',
        bookId: 22,
        lessonNumber: 2,
        word: 'triage',
        pos: 'n.',
        ipa: '/ˈtriːɑːʒ/',
        meaningZh: '檢傷分類',
        definitionEn:
          'The systematic sorting of injured personnel by urgency to maximize survival when resources are limited.',
        category: 'Medical & Fitness',
        collocations: ['triage station', 'combat triage'],
        exampleEn:
          'Medical teams established an orderly triage line within five minutes of general quarters.',
        exampleZh: '醫療小組在戰備警報響起五分鐘內即建立了有條不紊的檢傷分類線。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v07',
        bookId: 22,
        lessonNumber: 3,
        word: 'mitigate',
        pos: 'v.',
        ipa: '/ˈmɪtɪɡeɪt/',
        meaningZh: '減緩；降低風險與損害',
        definitionEn:
          'To make an emergency, risk, or negative impact less severe or damaging.',
        category: 'Operations & Routine',
        collocations: ['mitigate damage', 'mitigate risks'],
        exampleEn:
          'Pre-staging foam canisters helped mitigate the severity of the engine-room flare-up.',
        exampleZh: '預置泡沫滅火罐有助於減緩機艙閃燃的嚴重程度。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v08',
        bookId: 22,
        lessonNumber: 3,
        word: 'list',
        pos: 'v.',
        ipa: '/lɪst/',
        meaningZh: '（船艦）傾斜',
        definitionEn:
          'To lean noticeably to one side because of uneven weight distribution or flooding.',
        category: 'Naval & Maritime',
        collocations: ['list to port', 'begin to list'],
        exampleEn:
          'The damaged freighter began to list twelve degrees to port after the collision.',
        exampleZh: '受損貨輪在碰撞後開始向左舷傾斜十二度。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v09',
        bookId: 22,
        lessonNumber: 3,
        word: 'volatility',
        pos: 'n.',
        ipa: '/ˌvɑːləˈtɪləti/',
        meaningZh: '劇烈波動；不穩定性',
        definitionEn:
          'Sudden, unpredictable shifts in weather, sea conditions, or crisis intensity.',
        category: 'Weather & Travel',
        collocations: ['weather volatility', 'high volatility'],
        exampleEn:
          'Given the sudden weather volatility, deck hands secured every movable tie-down.',
        exampleZh: '考量天氣驟變的不穩定性，甲板水手固定了每一項可移動繫留件。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v10',
        bookId: 22,
        lessonNumber: 4,
        word: 'resilient',
        pos: 'adj.',
        ipa: '/rɪˈzɪljənt/',
        meaningZh: '具韌性的；能迅速恢復功能的',
        definitionEn:
          'Able to withstand shock, damage, or severe disruption and recover quickly.',
        category: 'Maintenance & Tech',
        collocations: ['resilient network', 'resilient crew'],
        exampleEn:
          'Building a resilient shipboard microgrid keeps combat consoles powered during hits.',
        exampleZh: '建立具韌性的艦上微電網能在艦體受創時持續為作戰顯控台供電。',
        isNavySpecial: false,
      },
      {
        id: 'b22-v11',
        bookId: 22,
        lessonNumber: 4,
        word: 'jettison',
        pos: 'v.',
        ipa: '/ˈdʒetɪsən/',
        meaningZh: '（緊急時）拋棄貨物或燃料',
        definitionEn:
          'To throw cargo, fuel, or equipment overboard from a ship or aircraft to reduce weight or danger.',
        category: 'Naval & Maritime',
        collocations: ['jettison cargo', 'jettison fuel'],
        exampleEn:
          'The pilot had to jettison excess fuel before attempting an overweight night landing.',
        exampleZh: '飛行員在嘗試超重夜間著艦前必須拋棄多餘燃油。',
        isNavySpecial: true,
      },
      {
        id: 'b22-v12',
        bookId: 22,
        lessonNumber: 4,
        word: 'imminent',
        pos: 'adj.',
        ipa: '/ˈɪmɪnənt/',
        meaningZh: '迫在眉睫的；即將發生的',
        definitionEn:
          'About to happen at any moment, typically referring to a threat or danger.',
        category: 'Operations & Routine',
        collocations: ['imminent threat', 'imminent failure'],
        exampleEn:
          'Thermal sensors warned of an imminent overload inside the aft switchboard.',
        exampleZh: '熱感應器警告尾配電盤內部即將發生過載。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b22-q01',
        bookId: 22,
        skill: 'tense',
        stemEn:
          'If the damage-control team had not patched the pipe last night, the engine room ______ flooded right now.',
        options: ['would be', 'would have been', 'had been', 'will be'],
        correctIndex: 0,
        explanationEn:
          'Mixed conditional: past cause (had not patched last night) + present result (would be ... right now).',
        explanationZh:
          '混合條件句：if 子句為過去原因（had not patched），主句時間為 right now，故選 would be。',
      },
      {
        id: 'b22-q02',
        bookId: 22,
        skill: 'grammar',
        stemEn:
          '______ the radar operator ignored the warning, the collision could never have been avoided.',
        options: ['Were', 'Should', 'Had', 'If had'],
        correctIndex: 2,
        explanationEn:
          'Inverted Type 3 conditional replaces If the radar operator had ignored with Had the radar operator ignored.',
        explanationZh:
          '第三類條件句省略 if 並倒裝時，必須將 Had 移至主詞前：Had the radar operator ignored...。',
      },
      {
        id: 'b22-q03',
        bookId: 22,
        skill: 'grammar',
        stemEn:
          '______ the heavy crosswinds, the Coast Guard helicopter successfully lifted all injured sailors.',
        options: ['Although', 'Even though', 'Whereas', 'Despite'],
        correctIndex: 3,
        explanationEn:
          'Despite is a preposition followed by a noun phrase (the heavy crosswinds), not a full clause.',
        explanationZh:
          'the heavy crosswinds 為名詞片語，因此必須搭配介系詞 Despite；其他選項皆須接完整子句。',
      },
      {
        id: 'b22-q04',
        bookId: 22,
        skill: 'vocabulary',
        stemEn:
          'When water filled the lower starboard tank, the freighter began to ______ sharply to one side.',
        options: ['mitigate', 'list', 'evacuate', 'breach'],
        correctIndex: 1,
        explanationEn:
          'In naval terminology, to list means to tilt or lean dangerously to port or starboard.',
        explanationZh:
          'list 在海事用語中作不及物動詞，意指船艦因進水或配重失衡而「傾斜」。',
      },
      {
        id: 'b22-q05',
        bookId: 22,
        skill: 'grammar',
        stemEn:
          '______ the auxiliary pump fail during transit, activate the emergency gravity drain immediately.',
        options: ['Should', 'Had', 'Were', 'Did'],
        correctIndex: 0,
        explanationEn:
          'Inverted first conditional for contingency planning uses Should + subject + base verb (fail).',
        explanationZh:
          '表達未來「萬一故障」的倒裝句型為 Should + 主詞 + 原形動詞 fail，相當於 If it should fail。',
      },
      {
        id: 'b22-q06',
        bookId: 22,
        skill: 'vocabulary',
        stemEn:
          'Medical corpsmen conducted rapid ______ to ensure the most critical patients reached surgery first.',
        options: ['volatility', 'breach', 'containment', 'triage'],
        correctIndex: 3,
        explanationEn:
          'Triage prioritizes treatment based on injury severity when medical resources are stretched.',
        explanationZh:
          'triage（檢傷分類）指在傷患眾多時依據危急程度決定優先救治順序。',
      },
      {
        id: 'b22-q07',
        bookId: 22,
        skill: 'context',
        stemEn:
          'The captain had to ______ two tons of deck cargo to keep the damaged vessel stable in rough seas.',
        options: ['compromise', 'mitigate', 'jettison', 'allocate'],
        correctIndex: 2,
        explanationEn:
          'Jettison means throwing cargo or fuel overboard to reduce weight during an emergency.',
        explanationZh:
          'jettison 意為緊急情況下「將貨物或燃油拋海／拋棄」以保艦艇穩定。',
      },
      {
        id: 'b22-q08',
        bookId: 22,
        skill: 'tense',
        stemEn:
          'Which sentence correctly uses an inverted negative conditional?',
        options: [
          'Hadn’t the bulkhead held, the lower deck would have flooded.',
          'Had the bulkhead not held, the lower deck would have flooded.',
          'Had not held the bulkhead, the lower deck would have flooded.',
          'Shouldn’t the bulkhead held, the lower deck would have flooded.',
        ],
        correctIndex: 1,
        explanationEn:
          'In inverted negative conditionals, not remains after the subject (Had the bulkhead not held).',
        explanationZh:
          '倒裝條件句的否定形式不可將縮寫 Hadn’t 提前，正確結構為 Had + 主詞 + not + V-pp。',
      },
      {
        id: 'b22-q09',
        bookId: 22,
        skill: 'grammar',
        stemEn:
          'Smoke remained trapped in Compartment C, ______ the ventilation system cleared the mess deck quickly.',
        options: ['whereas', 'despite', 'in spite of', 'because of'],
        correctIndex: 0,
        explanationEn:
          'Whereas contrasts two opposite situations expressed in complete clauses.',
        explanationZh:
          '前後兩完整子句形成強烈對比（C 艙濃煙密布 vs. 餐廳甲板迅速排煙），應選對比連接詞 whereas。',
      },
      {
        id: 'b22-q10',
        bookId: 22,
        skill: 'tense',
        stemEn:
          'If we had installed ______ power backups years ago, we wouldn’t be scrambling to restore radar today.',
        options: ['more volatile', 'more imminent', 'more compromised', 'more resilient'],
        correctIndex: 3,
        explanationEn:
          'Resilient means able to withstand disruption and recover quickly, fitting a power backup system.',
        explanationZh:
          'resilient（具韌性、耐受衝擊的）最符合電力備援系統避免今日手忙腳亂的敘述。',
      },
      {
        id: 'b22-q11',
        bookId: 22,
        skill: 'context',
        stemEn:
          'Log note: “Were the fire to spread beyond Frame 48, we would immediately isolate the aft magazine.” What is happening?',
        options: [
          'The fire has already engulfed the aft magazine.',
          'The crew refused to isolate the aft magazine.',
          'The note states a hypothetical future precaution.',
          'The fire was extinguished yesterday.',
        ],
        correctIndex: 2,
        explanationEn:
          'Were + subject + to + base verb introduces a formal hypothetical future condition.',
        explanationZh:
          'Were the fire to spread 為正式的未來假設倒裝句，說明若火勢萬一擴散將採取的預防措施。',
      },
      {
        id: 'b22-q12',
        bookId: 22,
        skill: 'tense',
        stemEn:
          'If the safety sensor ______ accurately calibrated, the crew would not still be tracing the false alarm.',
        options: ['had been', 'has been', 'were', 'will be'],
        correctIndex: 0,
        explanationEn:
          'The present ongoing result (would not still be tracing) stems from a past calibration failure (had been).',
        explanationZh:
          '過去未將感應器校準妥當（had been calibrated），導致現在仍在追查誤報（would not still be tracing）。',
      },
      {
        id: 'b22-q13',
        bookId: 22,
        skill: 'vocabulary',
        stemEn:
          'Watchstanders received alerts about an ______ cyber intrusion seconds before the server shut down.',
        options: ['resilient', 'imminent', 'redundant', 'bilateral'],
        correctIndex: 1,
        explanationEn:
          'Imminent means about to happen immediately.',
        explanationZh:
          'imminent 意為「迫在眉睫、隨時可能爆發的」，符合伺服器關閉前數秒的警示。',
      },
      {
        id: 'b22-q14',
        bookId: 22,
        skill: 'context',
        stemEn:
          'Even ______ the water pressure rose sharply, the repair locker crew held the wooden brace steady.',
        options: ['despite', 'unless', 'whereas', 'though'],
        correctIndex: 3,
        explanationEn:
          'Even though combines properly before a complete clause (the water pressure rose sharply).',
        explanationZh:
          '空格前已有 Even 且後接完整子句，唯一合法組合為 Even though。',
      },
      {
        id: 'b22-q15',
        bookId: 22,
        skill: 'context',
        stemEn:
          'XO: Why didn’t the fire reach the galley? DCA: Because our crew managed to ______ it inside the paint locker within two minutes.',
        options: ['jettison', 'list', 'compartmentalize', 'evacuate'],
        correctIndex: 2,
        explanationEn:
          'Compartmentalize means isolating damage within one section so it cannot spread further.',
        explanationZh:
          'compartmentalize（分艙隔離）指將火勢局限在油漆庫房內不使其延燒至廚房。',
      },
    ],
  },
  {
    id: 23,
    level: 4,
    track: 'advanced',
    titleEn: 'Book 23: Maritime Law & Naval Diplomacy',
    titleZh: '海洋法規與海軍外交',
    eclTarget: '90–94',
    primaryTense: 'Perfect Participle Clauses, As If / As Though & Negative Inversion',
    themeSummaryZh:
      '涵蓋聯合國海洋法公約（UNCLOS）核心概念、領海無害通過、港口訪問與外交斡旋，精熟完成式分詞構句（Having V-pp）、as if / as though 彷彿句型與否定副詞倒裝（Not only did... / Seldom have...）。',
    navyNoteZh:
      '執行自由航行作業（FONOP）或國際仲裁聲明時，精確運用否定倒裝與完成分詞構句能展現高度權威與外交分寸。',
    patterns: [
      {
        id: 'b23-p1',
        titleEn: 'Perfect Participle Clauses',
        titleZh: '完成式分詞構句（先後順序強調）',
        tenseTag: 'Perfect Participle',
        formula: 'Having + V-pp, S + V (past) / Having been + V-pp (passive)',
        affirmative:
          'Having completed innocent passage through the strait, the destroyer resumed routine formation.',
        negative:
          'Not having received diplomatic clearance, the survey ship remained outside territorial waters.',
        question:
          'Having been reviewed by legal counsel, was the formal protest delivered to the embassy?',
        shortAnswer: 'Yes, it was submitted within the hour.',
        explanationZh:
          '當分詞動作「明確早於」主句動作完成時，主動用 Having + V-pp，被動用 Having been + V-pp，否定則在 Having 前加上 not。兩子句主詞必須一致。',
        pitfallZh:
          '最常犯的錯是「垂懸分詞（dangling participle）」：不可寫 Having finished the transit, the harbor came into view（港口不可能完成航行），主句主詞必須是執行動作的船艦或人員。',
      },
      {
        id: 'b23-p2',
        titleEn: 'As If / As Though (Unreal Comparison)',
        titleZh: 'as if / as though 與事實相反的比擬',
        tenseTag: 'Unreal Comparison',
        formula: 'S + V + as if / as though + S + past simple / were / had + V-pp',
        affirmative:
          'The spokesman addressed the dispute as though the court had already ruled in their favor.',
        negative:
          'The captain spoke as if the embargo were not affecting commercial transit at all.',
        question:
          'Did the visiting attaché behave as if she had attended the arbitration personally?',
        shortAnswer: 'Yes, she cited every clause from memory.',
        explanationZh:
          '若 as if / as though 後面的情況為「與現在事實相反」，動詞退一步用過去式（be 動詞一律用 were）；若「與過去事實相反」，則用過去完成式（had + V-pp）。',
        pitfallZh:
          '正式英文與 ECL 測驗中，as if 子句表現在非真實狀態時偏好 were 而非 was（如 as if he were the admiral）。',
      },
      {
        id: 'b23-p3',
        titleEn: 'Negative Adverb Inversion',
        titleZh: '否定副詞句首倒裝（Not only / Seldom / Never）',
        tenseTag: 'Negative Inversion',
        formula: 'Not only / Seldom / Rarely / Never / Under no circumstances + aux + S + V',
        affirmative:
          'Not only did the bilateral pact lower tensions, but it also clarified fishing jurisdiction.',
        negative:
          'Under no circumstances should patrol vessels fire before exhausting diplomatic channels.',
        question:
          'Seldom have regional navies demonstrated such coordinated de-escalation; will it continue?',
        shortAnswer: 'Yes, both ministries pledged ongoing dialogue.',
        explanationZh:
          '將否定或準否定副詞片語（Not only、Seldom、Rarely、Never、Little、Under no circumstances）置於句首強調時，緊接的主句須比照疑問句倒裝（助動詞 + 主詞 + 動詞）。',
        pitfallZh:
          '切勿忘記補上助動詞 do/does/did（不可寫 Not only the pact lowered tensions，正確為 Not only did the pact lower tensions）。且倒裝只發生在「第一個」子句，but also 後面維持正常語序。',
      },
    ],
    vocabulary: [
      {
        id: 'b23-v01',
        bookId: 23,
        lessonNumber: 1,
        word: 'sovereignty',
        pos: 'n.',
        ipa: '/ˈsɑːvrənti/',
        meaningZh: '國家主權；最高管轄權',
        definitionEn:
          'The supreme legal authority of a state to govern its territory, airspace, and internal waters.',
        category: 'Naval & Maritime',
        collocations: ['national sovereignty', 'respect sovereignty'],
        exampleEn:
          'Both nations pledged to uphold maritime law while respecting coastal sovereignty.',
        exampleZh: '兩國承諾在尊重沿岸國主權的同時遵守海洋法。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v02',
        bookId: 23,
        lessonNumber: 1,
        word: 'jurisdiction',
        pos: 'n.',
        ipa: '/ˌdʒʊrɪsˈdɪkʃən/',
        meaningZh: '司法管轄權；執法範圍',
        definitionEn:
          'The official legal power to enforce laws, board vessels, or make judgments in a given area.',
        category: 'Finance & Admin',
        collocations: ['legal jurisdiction', 'fall under jurisdiction'],
        exampleEn:
          'The incident occurred outside national jurisdiction in the high seas.',
        exampleZh: '該事件發生於國家管轄權之外的公海區域。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v03',
        bookId: 23,
        lessonNumber: 1,
        word: 'innocent passage',
        pos: 'n.',
        ipa: '/ˈɪnəsənt ˈpæsɪdʒ/',
        meaningZh: '無害通過（權）',
        definitionEn:
          'Under maritime law, a foreign ship’s right to transit territorial waters peacefully and continuously.',
        category: 'Naval & Maritime',
        collocations: ['right of innocent passage', 'conduct innocent passage'],
        exampleEn:
          'The merchant ship exercised innocent passage without halting or conducting maneuvers.',
        exampleZh: '該商船行使了無害通過權，未停航或進行任何演訓機動。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v04',
        bookId: 23,
        lessonNumber: 2,
        word: 'arbitration',
        pos: 'n.',
        ipa: '/ˌɑːrbɪˈtreɪʃən/',
        meaningZh: '國際仲裁；第三方調解裁決',
        definitionEn:
          'The settlement of a legal or maritime dispute by an impartial tribunal outside national courts.',
        category: 'Finance & Admin',
        collocations: ['international arbitration', 'binding arbitration'],
        exampleEn:
          'Envoys proposed resolving the overlapping sea-lane claim through binding arbitration.',
        exampleZh: '特使提議透過具約束力的國際仲裁解決重疊航道主張。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v05',
        bookId: 23,
        lessonNumber: 2,
        word: 'sanction',
        pos: 'n.',
        ipa: '/ˈsæŋkʃən/',
        meaningZh: '制裁措施；懲罰性限制',
        definitionEn:
          'An official economic or diplomatic penalty imposed on a state to discourage violations of law.',
        category: 'Finance & Admin',
        collocations: ['economic sanction', 'impose sanctions'],
        exampleEn:
          'Maritime insurers reviewed cargo manifests to avoid breaching multilateral sanctions.',
        exampleZh: '海事保險公司審查貨運清單以避免違反多邊制裁措施。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v06',
        bookId: 23,
        lessonNumber: 2,
        word: 'unilateral',
        pos: 'adj.',
        ipa: '/ˌjuːnɪˈlætərəl/',
        meaningZh: '單邊的；單方面採取的',
        definitionEn:
          'Performed or decided by one nation alone without agreement from affected partners.',
        category: 'Operations & Routine',
        collocations: ['unilateral action', 'unilateral claim'],
        exampleEn:
          'Diplomatic statements warned against unilateral changes to established shipping lanes.',
        exampleZh: '外交聲明警告勿對既有航道採取單方面變更。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v07',
        bookId: 23,
        lessonNumber: 3,
        word: 'bilateral',
        pos: 'adj.',
        ipa: '/ˌbaɪˈlætərəl/',
        meaningZh: '雙邊的',
        definitionEn:
          'Involving or formally binding two governments, navies, or participating parties.',
        category: 'Finance & Admin',
        collocations: ['bilateral talks', 'bilateral agreement'],
        exampleEn:
          'Bilateral hotline protocols cut misunderstanding risks between opposing patrol fleets.',
        exampleZh: '雙邊熱線協議降低了對峙巡邏艦隊間發生誤判的風險。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v08',
        bookId: 23,
        lessonNumber: 3,
        word: 'territorial waters',
        pos: 'n.',
        ipa: '/ˌterɪˈtɔːriəl ˈwɔːtərz/',
        meaningZh: '領海',
        definitionEn:
          'The belt of coastal sea extending up to twelve nautical miles where a state holds sovereignty.',
        category: 'Naval & Maritime',
        collocations: ['enter territorial waters', 'coastal territorial waters'],
        exampleEn:
          'Coast guard cutters track foreign vessels operating inside twelve-mile territorial waters.',
        exampleZh: '海巡艦艇追蹤所有在十二浬領海內活動的外國船隻。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v09',
        bookId: 23,
        lessonNumber: 3,
        word: 'de-escalation',
        pos: 'n.',
        ipa: '/ˌdiːˌeskəˈleɪʃən/',
        meaningZh: '降溫；局勢緩和',
        definitionEn:
          'Deliberate actions aimed at reducing tension and lowering the likelihood of armed conflict.',
        category: 'Operations & Routine',
        collocations: ['support de-escalation', 'de-escalation mechanism'],
        exampleEn:
          'Direct bridge-to-bridge communication remains the fastest tool for on-scene de-escalation.',
        exampleZh: '直接的艦橋對艦橋通話仍是現場降溫最迅速的工具。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v10',
        bookId: 23,
        lessonNumber: 4,
        word: 'embargo',
        pos: 'n.',
        ipa: '/ɪmˈbɑːrɡoʊ/',
        meaningZh: '海上禁運；貿易封鎖',
        definitionEn:
          'An official ban on trade, commercial shipments, or arms deliveries to a designated port or nation.',
        category: 'Naval & Maritime',
        collocations: ['arms embargo', 'enforce an embargo'],
        exampleEn:
          'Multinational destroyers patrolled the gulf to enforce the United Nations arms embargo.',
        exampleZh: '多國驅逐艦在海灣巡邏，以執行聯合國武器禁運。',
        isNavySpecial: true,
      },
      {
        id: 'b23-v11',
        bookId: 23,
        lessonNumber: 4,
        word: 'precedent',
        pos: 'n.',
        ipa: '/ˈpresɪdənt/',
        meaningZh: '先例；判例依據',
        definitionEn:
          'An earlier legal ruling, treaty, or diplomatic action used as a guide for future cases.',
        category: 'Finance & Admin',
        collocations: ['set a precedent', 'legal precedent'],
        exampleEn:
          'Lawyers cautioned that waiving port inspection fees could set a difficult precedent.',
        exampleZh: '法務官提醒，免除港口檢查費可能會立下難以處理的先例。',
        isNavySpecial: false,
      },
      {
        id: 'b23-v12',
        bookId: 23,
        lessonNumber: 4,
        word: 'attaché',
        pos: 'n.',
        ipa: '/ˌætəˈʃeɪ/',
        meaningZh: '駐外武官；隨員',
        definitionEn:
          'A military or technical specialist assigned to an embassy to coordinate official defense affairs.',
        category: 'Ranks & Personnel',
        collocations: ['defense attaché', 'naval attaché'],
        exampleEn:
          'The naval attaché briefed embassy staff prior to the destroyer’s goodwill port call.',
        exampleZh: '海軍武官在驅逐艦進行敦睦靠港前向大使館人員簡報。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b23-q01',
        bookId: 23,
        skill: 'grammar',
        stemEn:
          '______ diplomatic clearance from the host nation, the survey ship lawfully entered the harbor.',
        options: ['Having been obtained', 'To obtaining', 'Having obtained', 'Obtain'],
        correctIndex: 2,
        explanationEn:
          'Active perfect participle (Having obtained) shows the ship obtained clearance before entering.',
        explanationZh:
          '測量船為主動取得許可後才進港，且兩個動作具明確先後順序，故選完成式分詞 Having obtained。',
      },
      {
        id: 'b23-q02',
        bookId: 23,
        skill: 'grammar',
        stemEn:
          'Not only ______ the coastal state issue a protest, but it also filed a case for arbitration.',
        options: ['it did', 'was', 'has', 'did'],
        correctIndex: 3,
        explanationEn:
          'Negative adverb inversion requires auxiliary did before the subject (Not only did the coastal state issue).',
        explanationZh:
          'Not only 放句首引發倒裝，搭配過去式動詞 issue 須補上助動詞 did 放在主詞之前。',
      },
      {
        id: 'b23-q03',
        bookId: 23,
        skill: 'tense',
        stemEn:
          'The deputy spoke as if he ______ the sole authority to lift the maritime embargo.',
        options: ['is', 'were', 'has been', 'will be'],
        correctIndex: 1,
        explanationEn:
          'As if takes the subjunctive past form were for unreal present comparisons in formal English.',
        explanationZh:
          '副手並非唯一權責者，as if 表達與現在事實相反的比擬，正式英文 be 動詞一律用 were。',
      },
      {
        id: 'b23-q04',
        bookId: 23,
        skill: 'vocabulary',
        stemEn:
          'Foreign vessels enjoy the legal right of ______ provided they transit territorial waters peacefully.',
        options: ['innocent passage', 'embargo', 'arbitration', 'sanction'],
        correctIndex: 0,
        explanationEn:
          'Innocent passage allows continuous, peaceful transit through another state’s territorial waters.',
        explanationZh:
          'innocent passage（無害通過權）指外國船隻在不損害沿岸國安全下持續和平通過領海之權利。',
      },
      {
        id: 'b23-q05',
        bookId: 23,
        skill: 'grammar',
        stemEn:
          'Seldom ______ bilateral talks produced such concrete hotline rules in a single week.',
        options: ['did', 'they have', 'have', 'are'],
        correctIndex: 2,
        explanationEn:
          'Seldom at the start of a sentence triggers inversion: have + subject (bilateral talks) + produced.',
        explanationZh:
          '準否定副詞 Seldom 置於句首需倒裝，配合過去分詞 produced 應將助動詞 have 提前。',
      },
      {
        id: 'b23-q06',
        bookId: 23,
        skill: 'vocabulary',
        stemEn:
          'The naval ______ coordinated port berthing, customs access, and official calls with the host embassy.',
        options: ['precedent', 'attaché', 'sovereignty', 'jurisdiction'],
        correctIndex: 1,
        explanationEn:
          'A naval attaché is the military officer stationed at an embassy to manage defense liaison.',
        explanationZh:
          'attaché 為駐外武官，專責在大使館協調艦艇靠港與官方拜會等國防事務。',
      },
      {
        id: 'b23-q07',
        bookId: 23,
        skill: 'tense',
        stemEn:
          '______ notified of the drifting buoy, the convoy altered course three miles west.',
        options: ['Having', 'Not having', 'Have been', 'Having been'],
        correctIndex: 3,
        explanationEn:
          'Passive perfect participle (Having been notified) shows the convoy received the warning before turning.',
        explanationZh:
          '船團是「先被通知」後才改變航向，因此必須使用被動完成分詞 Having been notified。',
      },
      {
        id: 'b23-q08',
        bookId: 23,
        skill: 'vocabulary',
        stemEn:
          'Analysts warned that waiving the inspection could set a risky ______ for future commercial requests.',
        options: ['precedent', 'embargo', 'de-escalation', 'sovereignty'],
        correctIndex: 0,
        explanationEn:
          'Set a precedent means creating an example or rule that future parties will expect to follow.',
        explanationZh:
          'set a precedent 是高階外交與法律常用搭配，意為「立下先例」。',
      },
      {
        id: 'b23-q09',
        bookId: 23,
        skill: 'tense',
        stemEn:
          'She briefed the panel as though she ______ the tribunal ruling earlier that morning.',
        options: ['reads', 'had read', 'has read', 'would read'],
        correctIndex: 1,
        explanationEn:
          'Unreal comparison referring to an earlier past action requires the past perfect (had read).',
        explanationZh:
          'as though 後面指較早發生的過去事實假設（earlier that morning），須用過去完成式 had read。',
      },
      {
        id: 'b23-q10',
        bookId: 23,
        skill: 'grammar',
        stemEn:
          'Under no circumstances ______ patrol boats cross the maritime boundary without explicit clearance.',
        options: ['do', 'they should', 'should', 'will not'],
        correctIndex: 2,
        explanationEn:
          'Under no circumstances triggers subject-auxiliary inversion: should + patrol boats + cross.',
        explanationZh:
          'Under no circumstances（在任何情況下都絕不）放句首必須倒裝，將情態助動詞 should 提前。',
      },
      {
        id: 'b23-q11',
        bookId: 23,
        skill: 'vocabulary',
        stemEn:
          'Several nations criticized the ______ claim because it was announced without regional consultation.',
        options: ['bilateral', 'territorial', 'innocent', 'unilateral'],
        correctIndex: 3,
        explanationEn:
          'Unilateral describes an action taken by one party alone without consulting others.',
        explanationZh:
          '未經區域協商即由單一國家片面宣告的行為稱為「單邊的（unilateral）」。',
      },
      {
        id: 'b23-q12',
        bookId: 23,
        skill: 'tense',
        stemEn:
          'Which sentence avoids a dangling participle error?',
        options: [
          'Having signed the memorandum, the delegations adjourned for lunch.',
          'Having signed the memorandum, the port opened immediately.',
          'Having cleared customs, the cargo crates rolled onto the quay.',
          'Having been warned of fog, visibility dropped near zero.',
        ],
        correctIndex: 0,
        explanationEn:
          'Only the delegations could logically sign a memorandum, matching the implied subject of Having signed.',
        explanationZh:
          '只有代表團（the delegations）能執行「簽署備忘錄」的動作，主被動與主詞一致，無垂懸分詞錯誤。',
      },
      {
        id: 'b23-q13',
        bookId: 23,
        skill: 'context',
        stemEn:
          'Statement: “Never before have the two coast guards shared live search-and-rescue coordinates.” What is the speaker emphasizing?',
        options: [
          'The two agencies frequently refuse to cooperate.',
          'The current level of real-time cooperation is unprecedented.',
          'Coordinates were lost during the rescue operation.',
          'Neither agency operates coastal patrol craft.',
        ],
        correctIndex: 1,
        explanationEn:
          'Inverted Never before highlights that this real-time sharing is happening for the first time.',
        explanationZh:
          'Never before 句首倒裝強調此種即時座標共享乃史上首見（unprecedented）。',
      },
      {
        id: 'b23-q14',
        bookId: 23,
        skill: 'context',
        stemEn:
          'Diplomat A: How did the maritime standoff end without shots fired? Diplomat B: Calm VHF calls fostered rapid ______ before commanders miscalculated.',
        options: ['de-escalation', 'sanction', 'arbitration', 'jurisdiction'],
        correctIndex: 0,
        explanationEn:
          'De-escalation describes actions that calm tensions and avoid armed confrontation.',
        explanationZh:
          '冷靜的無線電對話促成現場迅速「降溫／緩和局勢（de-escalation）」。',
      },
      {
        id: 'b23-q15',
        bookId: 23,
        skill: 'context',
        stemEn:
          'Maritime memo: “Because the freighter stopped inside the twelve-mile zone solely to transfer cargo without notice, coastal authorities questioned its passage.” Which term is directly involved?',
        options: ['Triage line', 'Flagship command', 'Metal fatigue', 'Territorial waters'],
        correctIndex: 3,
        explanationEn:
          'The twelve-mile coastal zone defines a nation’s territorial waters where unauthorized stops violate innocent passage.',
        explanationZh:
          '距岸十二浬內即屬於沿岸國「領海（territorial waters）」，未經通報停航卸貨會引發無害通過權爭議。',
      },
    ],
  },
  {
    id: 24,
    level: 4,
    track: 'advanced',
    titleEn: 'Book 24: ECL 92–98 Mastery — Idioms, Phrasal Verbs & Inference',
    titleZh: 'ECL 高分衝刺：習語、片語動詞與推論閱讀',
    eclTarget: '92–98',
    primaryTense: 'Idiomatic Mastery, Phrasal Verbs & Multi-Sentence Inference',
    themeSummaryZh:
      '本冊專攻 ECL 90+ 最具鑑別度的三大題型：高階軍事與海事來源習語、多義片語動詞（separable/inseparable），以及需要整合跨句線索的簡短軍情推論閱讀。',
    navyNoteZh:
      '美軍高階簡報與 ALCPT/ECL 壓軸聽讀題充滿 stand down、dead in the water、all hands on deck 與 keep an even keel 等源自海軍的慣用語。',
    patterns: [
      {
        id: 'b24-p1',
        titleEn: 'Separable vs. Inseparable Phrasal Verbs',
        titleZh: '可拆與不可拆片語動詞代名詞語序',
        tenseTag: 'Phrasal Verbs',
        formula: 'V + pronoun + particle (separable) / V + particle + pronoun (inseparable)',
        affirmative:
          'The logistics chief ironed out the delay. / She ironed it out before noon.',
        negative:
          'Inspectors could not rule out mechanical failure, so they never ruled it out.',
        question:
          'Did the admiral decide to call the exercise off due to typhoon warnings?',
        shortAnswer: 'Yes, she called it off until Thursday.',
        explanationZh:
          '當及物可拆片語動詞（call off、iron out、rule out）的受詞為人稱代名詞（it / them）時，代名詞必須夾在動詞與介副詞中間（called it off，不可寫 called off it）。',
        pitfallZh:
          'ECL 常以代名詞位置設陷阱：iron out it、rule out them、call off it 皆為錯句；但不可拆片語如 fall through 或 stand down 本身無受詞或不可拆。',
      },
      {
        id: 'b24-p2',
        titleEn: 'Maritime & Executive Idioms in Context',
        titleZh: '海軍起源與高階職場習語',
        tenseTag: 'Military Idioms',
        formula: 'Literal maritime image → Figurative executive/military meaning',
        affirmative:
          'Without spare fuel pumps, the retrofit program is essentially dead in the water.',
        negative:
          'Even under intense briefing pressure, the XO managed to keep an even keel.',
        question:
          'Will solving the software glitch require all hands on deck over the weekend?',
        shortAnswer: 'Yes, every engineer is coming in to clear it.',
        explanationZh:
          '高階 ECL 不會考字面翻譯，而考語境引申義：dead in the water（完全停擺）、all hands on deck（全員動員）、keep an even keel（保持沉著穩定）、weather the storm（安然度過危機）。',
        pitfallZh:
          '遇到習語切忌逐字直譯（字面義選項通常是最大誘答項），務必根據前後句的因果與語氣判斷真正意涵。',
      },
      {
        id: 'b24-p3',
        titleEn: 'Multi-Sentence Reading Inference',
        titleZh: '多句軍情推論閱讀策略',
        tenseTag: 'Reading Inference',
        formula: 'Fact A + Fact B + Tone/Constraint → Logical Implication (never over-assume)',
        affirmative:
          'Combine explicit dates, conditional constraints, and qualifiers (only, unless, rarely) to isolate the one conclusion strictly supported by the passage.',
        negative:
          'Eliminate distractors containing extreme words (always, never, completely) unless the text explicitly guarantees them.',
        question:
          'What can be logically inferred from the commander’s memo without adding outside assumptions?',
        shortAnswer: 'Select the option strictly entailed by all clues together.',
        explanationZh:
          'ECL 90+ 推論題考驗「未明說但邏輯必然成立」的結論。解題時先抓取轉折詞（however, yet）、限制條件（only after, pending）與態度副詞（reluctantly, cautiously）。',
        pitfallZh:
          '避免腦補文本沒提的背景知識；也別誤選「把部分內容重述得太絕對」的錯誤誘答。',
      },
    ],
    vocabulary: [
      {
        id: 'b24-v01',
        bookId: 24,
        lessonNumber: 1,
        word: 'call off',
        pos: 'phr. v.',
        ipa: '/kɔːl ɔːf/',
        meaningZh: '取消（預定行動或演習）',
        definitionEn:
          'To cancel a scheduled event, operation, or drill before it takes place.',
        category: 'Operations & Routine',
        collocations: ['call off an exercise', 'call it off'],
        exampleEn:
          'Because visibility dropped below minimums, headquarters called off the night jump.',
        exampleZh: '由於能見度降至最低標準以下，總部取消了夜間跳傘訓練。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v02',
        bookId: 24,
        lessonNumber: 1,
        word: 'stand down',
        pos: 'phr. v.',
        ipa: '/stænd daʊn/',
        meaningZh: '解除戒備；撤離戰位待命',
        definitionEn:
          'To relax from heightened alert status, pause operations, or withdraw from active combat posture.',
        category: 'Naval & Maritime',
        collocations: ['order a stand-down', 'units stand down'],
        exampleEn:
          'Once the radar track was verified as civilian, the alert squadron stood down.',
        exampleZh: '在雷達航跡確認為民用機後，警戒中隊解除了戰備狀態。',
        isNavySpecial: true,
      },
      {
        id: 'b24-v03',
        bookId: 24,
        lessonNumber: 1,
        word: 'iron out',
        pos: 'phr. v.',
        ipa: '/ˈaɪərn aʊt/',
        meaningZh: '排除障礙；協商解決細節分歧',
        definitionEn:
          'To resolve remaining minor disagreements, glitches, or procedural issues through discussion.',
        category: 'Finance & Admin',
        collocations: ['iron out differences', 'iron out a glitch'],
        exampleEn:
          'Legal advisors spent two hours ironing out customs wording before signing.',
        exampleZh: '法務顧問花了兩小時協調排除通關措辭的細微歧見才簽署文件。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v04',
        bookId: 24,
        lessonNumber: 2,
        word: 'fall through',
        pos: 'phr. v.',
        ipa: '/fɔːl θruː/',
        meaningZh: '（計畫或合約）告吹；失敗',
        definitionEn:
          'To fail to happen or collapse after prior negotiation or planning.',
        category: 'Finance & Admin',
        collocations: ['deal falls through', 'plan fell through'],
        exampleEn:
          'When the supplier missed the deadline, the backup charter plan fell through.',
        exampleZh: '在供應商錯過截止期限後，備援包船計畫隨之告吹。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v05',
        bookId: 24,
        lessonNumber: 2,
        word: 'bear the brunt of',
        pos: 'idiom',
        ipa: '/ber ðə brʌnt əv/',
        meaningZh: '首當其衝；承受最大衝擊',
        definitionEn:
          'To absorb the worst part or heaviest impact of an attack, storm, or crisis.',
        category: 'Operations & Routine',
        collocations: ['bear the brunt of criticism', 'bear the brunt of the gale'],
        exampleEn:
          'Outer breakwater units bore the brunt of the typhoon surge overnight.',
        exampleZh: '外圍防波堤設施在夜間首當其衝承受了颱風暴潮的侵襲。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v06',
        bookId: 24,
        lessonNumber: 2,
        word: 'all hands on deck',
        pos: 'idiom',
        ipa: '/ɔːl hændz ɑːn dek/',
        meaningZh: '全員出動；所有人投入應急',
        definitionEn:
          'A situation requiring every available member of a crew or team to help resolve an urgent problem.',
        category: 'Naval & Maritime',
        collocations: ['need all hands on deck', 'call all hands on deck'],
        exampleEn:
          'Restoring the flooded communications room required all hands on deck until sunrise.',
        exampleZh: '搶修進水的通訊室需要全員動員一直忙到日出。',
        isNavySpecial: true,
      },
      {
        id: 'b24-v07',
        bookId: 24,
        lessonNumber: 3,
        word: 'read between the lines',
        pos: 'idiom',
        ipa: '/riːd bɪˈtwiːn ðə laɪnz/',
        meaningZh: '讀出弦外之音；領會隱含之意',
        definitionEn:
          'To understand an implied meaning that is not stated directly in writing or speech.',
        category: 'Classroom & Study',
        collocations: ['learn to read between the lines', 'reading between the lines'],
        exampleEn:
          'Reading between the lines of the diplomatic note, analysts sensed urgent concern.',
        exampleZh: '從外交照會的字裡行間，分析官察覺到迫切的關切。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v08',
        bookId: 24,
        lessonNumber: 3,
        word: 'dead in the water',
        pos: 'idiom',
        ipa: '/ded ɪn ðə ˈwɔːtər/',
        meaningZh: '完全停擺；陷入僵局無進展',
        definitionEn:
          'Originating from a ship with no propulsion, meaning unable to move forward or succeed.',
        category: 'Naval & Maritime',
        collocations: ['leave a proposal dead in the water', 'dead in the water'],
        exampleEn:
          'Without environmental clearance, the pier expansion stayed dead in the water for months.',
        exampleZh: '在沒有取得環評許可之前，碼頭擴建案停擺了好幾個月。',
        isNavySpecial: true,
      },
      {
        id: 'b24-v09',
        bookId: 24,
        lessonNumber: 3,
        word: 'rule out',
        pos: 'phr. v.',
        ipa: '/ruːl aʊt/',
        meaningZh: '排除（可能性）',
        definitionEn:
          'To officially exclude a cause, suspect, or option as impossible or unsuitable.',
        category: 'Operations & Routine',
        collocations: ['rule out sabotage', 'cannot rule it out'],
        exampleEn:
          'After inspecting the power bus, investigators ruled out an external cyberattack.',
        exampleZh: '檢查電力匯流排後，調查人員排除了外部網攻的可能性。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v10',
        bookId: 24,
        lessonNumber: 4,
        word: 'follow through',
        pos: 'phr. v.',
        ipa: '/ˈfɑːloʊ θruː/',
        meaningZh: '貫徹到底；落實後續承諾',
        definitionEn:
          'To complete a plan, directive, or promise by executing the final required steps.',
        category: 'Ranks & Personnel',
        collocations: ['follow through on a pledge', 'fail to follow through'],
        exampleEn:
          'Good leadership means following through on maintenance fixes after the inspection ends.',
        exampleZh: '良好的領導意味著在檢查結束後仍持續貫徹落實維修改善。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v11',
        bookId: 24,
        lessonNumber: 4,
        word: 'weather the storm',
        pos: 'idiom',
        ipa: '/ˈweðər ðə stɔːrm/',
        meaningZh: '安然度過危機或難關',
        definitionEn:
          'To survive a difficult period, heavy criticism, or operational crisis without failing.',
        category: 'Weather & Travel',
        collocations: ['help weather the storm', 'weathered the storm'],
        exampleEn:
          'Thanks to steady supply reserves, the outpost weathered the storm of the blockade.',
        exampleZh: '多虧穩定的補給儲備，前哨站安然度過了封鎖危機。',
        isNavySpecial: false,
      },
      {
        id: 'b24-v12',
        bookId: 24,
        lessonNumber: 4,
        word: 'keep an even keel',
        pos: 'idiom',
        ipa: '/kiːp ən ˈiːvən kiːl/',
        meaningZh: '保持沉著穩定；不失方寸',
        definitionEn:
          'From ship stability, meaning to remain calm, balanced, and composed during stress.',
        category: 'Naval & Maritime',
        collocations: ['keep an even keel', 'maintain an even keel'],
        exampleEn:
          'Even when two radar channels dropped offline, the tactical action officer kept an even keel.',
        exampleZh: '即使兩個雷達頻道同時離線，戰術行動官仍保持沉著穩定。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b24-q01',
        bookId: 24,
        skill: 'grammar',
        stemEn:
          'The joint staff drafted a solid logistics plan, yet several minor timeline conflicts remain—we need to ______ before noon.',
        options: ['iron out them', 'iron them out', 'them iron out', 'out iron them'],
        correctIndex: 1,
        explanationEn:
          'Iron out is a separable phrasal verb; pronoun objects (them) must go between the verb and particle.',
        explanationZh:
          'iron out 為可拆片語動詞，受詞若為代名詞 them 必須放在中間：iron them out。',
      },
      {
        id: 'b24-q02',
        bookId: 24,
        skill: 'vocabulary',
        stemEn:
          'After parliament froze funding, the shipyard’s amphibious upgrade project was left dead in the water. What does dead in the water mean?',
        options: [
          'Successfully launched ahead of schedule',
          'Submerged for underwater sonar testing',
          'Completely stalled with no chance of progress',
          'Transferred to a commercial port abroad',
        ],
        correctIndex: 2,
        explanationEn:
          'Figuratively, dead in the water means paralyzed, halted, or unable to advance.',
        explanationZh:
          'dead in the water 源自無動力漂浮的船隻，引申為「完全停擺、陷入僵局」。',
      },
      {
        id: 'b24-q03',
        bookId: 24,
        skill: 'vocabulary',
        stemEn:
          'The commander refused to ______ human error until forensic specialists finished examining the flight recorder.',
        options: ['rule out', 'call off', 'fall through', 'stand down'],
        correctIndex: 0,
        explanationEn:
          'Rule out means to eliminate or exclude a possible explanation or cause.',
        explanationZh:
          '在黑盒子判讀完成前指揮官拒絕「排除（rule out）」人為疏失的可能性。',
      },
      {
        id: 'b24-q04',
        bookId: 24,
        skill: 'context',
        stemEn:
          'Read the passage: “When the typhoon eye shifted unexpectedly forty miles east, the task group postponed its live-fire drill by forty-eight hours. However, the northern coastal radar battery remained on full alert because supply ships were still clearing the narrow strait.” What can be inferred?',
        options: [
          'The entire fleet canceled all operations for a month.',
          'The radar battery was damaged by the live-fire drill.',
          'All supply ships had already safely exited the strait before the storm.',
          'Some units maintained heightened readiness despite the drill delay.',
        ],
        correctIndex: 3,
        explanationEn:
          'While the live-fire drill was delayed, the radar battery explicitly stayed on full alert.',
        explanationZh:
          '雖然實彈演習順延，但文中明載北方岸置雷達陣地因補給船仍通過海峽而維持全面警戒，顯示部分單位仍保持高度戰備。',
      },
      {
        id: 'b24-q05',
        bookId: 24,
        skill: 'vocabulary',
        stemEn:
          'When an unannounced inspection caught the base off guard, the XO called ______ to get every locker ready.',
        options: [
          'out of the blue',
          'under the table',
          'all hands on deck',
          'behind closed doors',
        ],
        correctIndex: 2,
        explanationEn:
          'All hands on deck means mobilizing every available member of the team for urgent work.',
        explanationZh:
          '面對突擊檢查急需全員動員整理，最貼切的習語為 all hands on deck。',
      },
      {
        id: 'b24-q06',
        bookId: 24,
        skill: 'tense',
        stemEn:
          'By the time the vendor finally submitted the missing certificate, the charter agreement ______ through.',
        options: ['had fallen', 'has fallen', 'falls', 'will fall'],
        correctIndex: 0,
        explanationEn:
          'Past perfect (had fallen) shows the agreement collapsed before the vendor submitted the document.',
        explanationZh:
          'by the time + 過去簡單式（submitted），表示包船協議在此前「已經告吹」，故選 had fallen。',
      },
      {
        id: 'b24-q07',
        bookId: 24,
        skill: 'context',
        stemEn:
          'Read the passage: “Although the ambassador’s speech praised regional friendship, it notably omitted any mention of the disputed reef—unlike her statement six months earlier, which demanded immediate arbitration.” What does reading between the lines suggest?',
        options: [
          'The ambassador forgot where the reef was located.',
          'The government may be softening its public posture on the dispute.',
          'The arbitration panel already awarded the reef to her country.',
          'Regional friendship ended abruptly six months ago.',
        ],
        correctIndex: 1,
        explanationEn:
          'Shifting from demanding arbitration to omitting the issue implies a softer or more cautious diplomatic tone.',
        explanationZh:
          '從半年前強硬要求仲裁轉變為隻字不提，弦外之音暗示該國可能正在放軟公開立場。',
      },
      {
        id: 'b24-q08',
        bookId: 24,
        skill: 'tense',
        stemEn:
          'The alert fighters had barely ______ when a second unidentified track appeared over the eastern horizon.',
        options: ['been stand down', 'stand down', 'standing down', 'stood down'],
        correctIndex: 3,
        explanationEn:
          'Hardly/barely in the past sequence pairs with past perfect (had barely stood down).',
        explanationZh:
          '表達「剛解除戒備就出現新航跡」，使用過去完成式 had barely stood down。',
      },
      {
        id: 'b24-q09',
        bookId: 24,
        skill: 'grammar',
        stemEn:
          'Headquarters praised the watch officer because she managed to keep ______ during the sudden blackout.',
        options: ['an even keel', 'a dead water', 'the brunt', 'hands off'],
        correctIndex: 0,
        explanationEn:
          'Keep an even keel is a fixed idiom meaning staying calm and balanced under pressure.',
        explanationZh:
          '固定習語 keep an even keel 意指在突發停電壓力下「保持沉著穩定」。',
      },
      {
        id: 'b24-q10',
        bookId: 24,
        skill: 'context',
        stemEn:
          'Read the passage: “Chief Miller wrote that the auxiliary boiler could pass Friday’s test only if three back-ordered valves arrive on Thursday’s cargo flight. As of Wednesday evening, customs officials reported that the shipment remains held pending paperwork.” Which conclusion is best supported?',
        options: [
          'The boiler definitely failed Friday’s test already.',
          'Customs approved the valves earlier on Wednesday.',
          'Friday’s inspection is currently at serious risk of delay.',
          'The ship no longer uses an auxiliary boiler.',
        ],
        correctIndex: 2,
        explanationEn:
          'Passing depends on Thursday arrival; being held on Wednesday evening puts that timeline in jeopardy.',
        explanationZh:
          '週五過關取決於週四到貨，而週三晚間貨物仍卡在海關，合理推論是週五檢測面臨嚴重延誤風險。',
      },
      {
        id: 'b24-q11',
        bookId: 24,
        skill: 'vocabulary',
        stemEn:
          'Small forward patrol bases usually ______ severe supply cuts whenever major storms disrupt sealift.',
        options: ['iron out', 'call off', 'read between the lines of', 'bear the brunt of'],
        correctIndex: 3,
        explanationEn:
          'Bear the brunt of means to suffer the heaviest impact of a hardship or disruption.',
        explanationZh:
          '每當暴風雨中斷海運，小型前進巡邏基地通常「首當其衝承受（bear the brunt of）」補給短缺。',
      },
      {
        id: 'b24-q12',
        bookId: 24,
        skill: 'grammar',
        stemEn:
          'Was the joint diving exercise postponed? No, the admiral decided to ______ completely due to high currents.',
        options: ['call off it', 'call it off', 'it call off', 'off call it'],
        correctIndex: 1,
        explanationEn:
          'Separable phrasal verb call off places the pronoun object it between call and off.',
        explanationZh:
          'call off 為可拆片語動詞，受詞代名詞 it 必須放在動詞與介副詞中間：call it off。',
      },
      {
        id: 'b24-q13',
        bookId: 24,
        skill: 'tense',
        stemEn:
          'If leadership had not ______ on last quarter’s safety pledges, morale would be far lower today.',
        options: ['followed through', 'fallen through', 'stood down', 'ruled out'],
        correctIndex: 0,
        explanationEn:
          'Follow through on means carrying out a pledge or commitment to completion.',
        explanationZh:
          '混合條件句搭配片語 follow through on，意為若高層當初沒「貫徹落實」安全承諾，今日士氣將更低落。',
      },
      {
        id: 'b24-q14',
        bookId: 24,
        skill: 'context',
        stemEn:
          'Read the passage: “Over the past decade, the shipyard invested heavily in cross-training welders, electricians, and hull technicians. Consequently, when sudden labor shortages struck neighboring yards, it continued delivering vessels on schedule.” Which idiom best describes the shipyard’s outcome?',
        options: [
          'It was dead in the water.',
          'It called off the build.',
          'It weathered the storm.',
          'It stood down its crews.',
        ],
        correctIndex: 2,
        explanationEn:
          'Continuing on schedule despite industry-wide shortages exemplifies weathering the storm.',
        explanationZh:
          '在鄰廠普遍缺工時仍如期交艦，正符合習語 weathered the storm（安然度過難關）。',
      },
      {
        id: 'b24-q15',
        bookId: 24,
        skill: 'context',
        stemEn:
          'Read the passage: “Memo to department heads: Effective Monday, no overtime will be authorized unless linked directly to an urgent operational sortie. Routine administrative filing should be completed during standard duty hours, and any exceptions require my written signature.” What is the memo’s primary intent?',
        options: [
          'To cancel all operational sorties immediately',
          'To curb non-urgent overtime spending while protecting mission readiness',
          'To require administrative staff to work weekends without pay',
          'To eliminate written approval for maintenance exceptions',
        ],
        correctIndex: 1,
        explanationEn:
          'The memo restricts routine overtime while explicitly preserving authorization for urgent sorties.',
        explanationZh:
          '公文旨在限制非緊急的行政加班費用，同時保留緊急出擊任務的必要彈性。',
      },
    ],
  },
];
