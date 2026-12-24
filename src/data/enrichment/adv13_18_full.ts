import type { AdvancedBookUpgrade } from '../../types/curriculum';

export const UPGRADE_B13_18: AdvancedBookUpgrade[] = [
  {
    bookId: 13,
    dialogueTitle: 'Mid-Deployment UNREP Coordination & Base Athletics',
    dialogueSettingZh:
      '情境：左營軍港補給碼頭與聯合後勤辦公室內，美軍補給士官長 SCPO Miller 與台灣海軍少尉 ENS Kuo 協調海上整補（UNREP）油彈物資申領，並順道確認週末基地體能聯賽的參賽狀況。',
    dialogue: [
      {
        speaker: 'ENS Kuo',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Good morning, Senior Chief. Did the warehouse team turn in the revised manifest for tomorrow’s replenishment oiler?',
        lineZh:
          '士官長早安。倉儲組交出修正版載貨清單了嗎？就是明天油彈補給艦整補要用的那份。',
      },
      {
        speaker: 'SCPO Miller',
        roleZh: '美軍補給士官長',
        lineEn:
          'Yes, they filled it out at 0700 and handed it over to the quartermaster. Even though the forklift broke down twice, the crew was able to load every pallet before rain moved in.',
        lineZh:
          '交了，他們七點整填好就交給補給士官了。雖然堆高機中途壞了兩次，但組員還是在下雨前把每一塊棧板都裝載完畢。',
      },
      {
        speaker: 'ENS Kuo',
        roleZh: '台灣海軍少尉',
        lineEn:
          'That’s a relief. Could you double-check whether the highline transfer cables passed inspection?',
        lineZh:
          '那我就放心了。您能再幫我確認一次高線傳遞纜繩是否通過檢驗嗎？',
      },
      {
        speaker: 'SCPO Miller',
        roleZh: '美軍補給士官長',
        lineEn:
          'I looked into them right after morning muster. Two shackles are still on backorder, so we won’t be able to dispatch the spare set until Thursday.',
        lineZh:
          '我早上點名完就立刻查過了。有兩個卸扣還在欠撥待補，所以備用組件要等到週四才能派發。',
      },
      {
        speaker: 'ENS Kuo',
        roleZh: '台灣海軍少尉',
        lineEn:
          'I didn’t see that delay on the digital tracker, and neither did the engineering officer.',
        lineZh:
          '我在數位追蹤系統上沒看到那筆延誤，輪機官也沒有看到。',
      },
      {
        speaker: 'SCPO Miller',
        roleZh: '美軍補給士官長',
        lineEn:
          'No problem, I’ll put up a memo on the supply board so nobody puts off the rigging check. By the way, are you running in Saturday’s base endurance tournament?',
        lineZh:
          '沒問題，我會在補給公告欄貼上備忘錄，以免有人拖延索具檢查。對了，你週六會參加基地的耐力聯賽嗎？',
      },
      {
        speaker: 'ENS Kuo',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Yes, I am! Our detachment scrimmage yesterday really tested our stamina, and my watch partner is signing up too.',
        lineZh:
          '會啊！我們分隊昨天的對抗練習真的非常考驗體力，我的值更搭檔也要報名。',
      },
      {
        speaker: 'SCPO Miller',
        roleZh: '美軍補給士官長',
        lineEn:
          'So is my leading petty officer. Let’s wrap up this requisition first, and I’ll see you on the track.',
        lineZh:
          '我的首席士官也一樣。我們先把這張申領單收尾，到時候跑道上見。',
      },
    ],
    lessons: [
      {
        id: 'b13-l1',
        lessonNumber: 1,
        titleEn: 'General vs. Specific Ability Modals',
        titleZh: '過去一般能力與特定成功：could vs. be able to',
        focusZh:
          '精準區分過去一般能力（could）與過去單一事件成功完成（was/were able to），並熟悉 be able to 在未來與完成式中的轉換規則。',
        objectivesEn: [
          'Distinguish general past ability (could) from specific single-event success (was/were able to).',
          'Combine be able to accurately with future and perfect auxiliaries for operational reporting.',
          'Avoid invalid double-modal constructions such as will could in spoken and written briefs.',
        ],
        patterns: [
          {
            id: 'b13-l1-p1',
            titleEn: 'Past Ability: could vs. was/were able to',
            titleZh: '過去能力對比：could 與 was/were able to',
            tenseTag: 'Modals (could / was able to)',
            formula: 'General: S + could + V | Specific success: S + was/were able to + V',
            affirmative:
              'Despite heavy swells, the deck crew was able to secure the last pallet before nightfall.',
            negative:
              'The forklift operator could not lift the crate because the hydraulic line leaked.',
            question:
              'Were the technicians able to restore the cargo winch before the oiler came alongside?',
            shortAnswer: 'Yes, they were able to. / No, they couldn’t.',
            explanationZh:
              'could 用於敘述過去長期擁有的「一般能力」，或在否定句中表示單次或多次都沒做到。若要強調過去某次特定任務「經過努力終於成功完成」，肯定句必須改用 was/were able to（相當於 managed to）。',
            pitfallZh:
              'ALCPT/ECL 必考錯誤：肯定句表達昨天單一事件成功修復時，不可寫 The crew could repair the crane in ten minutes yesterday，正確必須寫成 was able to repair。',
          },
          {
            id: 'b13-l1-p2',
            titleEn: 'be able to in Future & Perfect Tenses',
            titleZh: '未來與完成時態的能力表達：will / have been able to',
            tenseTag: 'Modals (be able to)',
            formula: 'S + will be able to + V / S + have/has been able to + V',
            affirmative:
              'Supply headquarters has been able to clear ninety percent of last month’s backorders.',
            negative:
              'Without an updated manifest, the port authority will not be able to release the shipment.',
            question:
              'Will your division be able to finish the warehouse audit before Friday inspection?',
            shortAnswer: 'Yes, we will be able to.',
            explanationZh:
              '情態助動詞 can 與 could 沒有未來式或完成式變化，因此遇到 will、have/has 或不定詞 to 後方時，一律改用 be able to 家族（如 will be able to、has been able to、might be able to）。',
            pitfallZh:
              '切勿將兩個情態助動詞連用，例如 will can 或 might could 皆為嚴重文法錯誤，必須寫成 will be able to 或 might be able to。',
          },
        ],
      },
      {
        id: 'b13-l2',
        lessonNumber: 2,
        titleEn: 'Logistics Phrasal Verbs & Object Placement',
        titleZh: '後勤片語動詞：可分離與不可分離規則',
        focusZh:
          '掌握軍需補給與文書流程中最常見的片語動詞，特別訓練人稱代名詞（it / them）必須夾在可分離片語動詞中間的語序。',
        objectivesEn: [
          'Place noun and pronoun objects accurately inside separable phrasal verbs like turn in and fill out.',
          'Keep inseparable and three-word phrasal verbs intact when reporting logistics issues.',
          'Use high-frequency supply phrasal verbs during inventory and cargo inspections.',
        ],
        patterns: [
          {
            id: 'b13-l2-p1',
            titleEn: 'Separable Phrasal Verbs & Pronoun Position',
            titleZh: '可分離片語動詞的代名詞位置',
            tenseTag: 'Separable Phrasal Verbs',
            formula: 'V + noun + particle / V + particle + noun | V + pronoun + particle',
            affirmative:
              'Please verify the shipping manifest and turn it in to the quartermaster immediately.',
            negative:
              'Do not put off the rigging check, or the oiler transfer will fall behind schedule.',
            question:
              'Did you fill out the damaged-pallet forms and hand them over to base supply?',
            shortAnswer: 'Yes, I filled them out and handed them over.',
            explanationZh:
              '可分離片語動詞（如 turn in、fill out、put off、call off、hand out、pick up）接「一般名詞」時位置彈性；但一旦改用「人稱代名詞（it / them / him / her）」，代名詞必須強制夾在動詞與副詞小品詞之間。',
            pitfallZh:
              'ECL 改錯高頻陷阱：turn in it、put off it、hand over them 全部錯誤，正確寫法為 turn it in、put it off、hand them over。',
          },
          {
            id: 'b13-l2-p2',
            titleEn: 'Inseparable & Three-Word Phrasal Verbs',
            titleZh: '不可分離與三詞片語動詞',
            tenseTag: 'Inseparable Phrasal Verbs',
            formula: 'V + prep + (noun/pronoun) | V + adv + prep + (noun/pronoun)',
            affirmative:
              'The logistics chief is looking into the missing bolts so we do not run out of spares.',
            negative:
              'We cannot put up with repeated delays from the dockside transport contractor.',
            question:
              'Who is going to check up on the highline team while the captain is on the bridge?',
            shortAnswer: 'The bosun mate is going to check up on them.',
            explanationZh:
              '不可分離片語動詞（如 look into、run into、get over）及三詞片語動詞（如 run out of、put up with、look forward to、check up on）結構不可拆開，無論受詞是名詞或代名詞，一律置於最後面。',
            pitfallZh:
              '不可把代名詞塞進三詞片語動詞中間（錯誤：run it out of、look them into），必須寫成 run out of it 與 look into them。',
          },
        ],
      },
      {
        id: 'b13-l3',
        lessonNumber: 3,
        titleEn: 'Polite Requests & Conditional Possibility',
        titleZh: '禮貌請求、可能性推斷與不可能否定',
        focusZh:
          '運用 could / might / may 表達海上補給中的風險推測與對長官的禮貌請示，並用 cannot / couldn’t 明確排除不可能情況。',
        objectivesEn: [
          'Use could, might, and may to express varying degrees of operational possibility.',
          'Form polite coordination requests with could when speaking to senior personnel.',
          'Apply cannot and couldn’t to rule out impossible logistical scenarios.',
        ],
        patterns: [
          {
            id: 'b13-l3-p1',
            titleEn: 'Possibility & Polite Requests: could / may / might',
            titleZh: '可能性與禮貌請求：could / may / might',
            tenseTag: 'Modals of Possibility',
            formula: 'S + could/may/might + V | Could + S + V ...? (polite request)',
            affirmative:
              'Crosswinds could delay the highline transfer by up to thirty minutes this afternoon.',
            negative:
              'The backup forklift might not arrive before the supply barge casts off.',
            question:
              'Could you dispatch two extra loaders to Pier 4 for the pallet offload?',
            shortAnswer: 'Certainly, I’ll send them right over.',
            explanationZh:
              'may、might、could 都可用於表示現在或未來的「可能性」（約 30%–50% 把握）。在問句中，Could you ...? 是軍隊日常跨單位協調最得體的禮貌請求句型。',
            pitfallZh:
              '禮貌請求的回答通常用 can / will / certainly，而不重複用 could（例如問 Could you help me? 回答 Sure, I can.，而非 Yes, I could.）。',
          },
          {
            id: 'b13-l3-p2',
            titleEn: 'Impossibility & Logical Denial: can’t / couldn’t',
            titleZh: '邏輯否定與不可能：can’t / couldn’t',
            tenseTag: 'Modals of Deduction (Negative)',
            formula: 'S + cannot/can’t/couldn’t + V (logical impossibility)',
            affirmative:
              'With this manifest discrepancy, the shipment can’t be ready for sea trials yet.',
            negative:
              'You couldn’t be short on fuel hoses; we signed for four crates yesterday.',
            question:
              'Can that container really hold all the spare aviation lubricants?',
            shortAnswer: 'No, it can’t—it’s half the required size.',
            explanationZh:
              '表達「絕對不可能……」時，英語使用 can’t 或 couldn’t（而非 mustn’t）。mustn’t 表示「禁止」，與邏輯推論的否定完全不同。',
            pitfallZh:
              'ALCPT 常混淆 must not 與 can’t：說「那不可能是我們船的貨物」必須用 That can’t be our cargo，而不是 That must not be our cargo。',
          },
        ],
      },
      {
        id: 'b13-l4',
        lessonNumber: 4,
        titleEn: 'Agreement, Ellipsis & Team Sports',
        titleZh: '附和句與簡短省略：so / too / either / neither',
        focusZh:
          '在簡報討論與隊員互動中靈活使用肯定與否定附和句，維持助動詞時態一致並避免雙重否定錯誤。',
        objectivesEn: [
          'Express affirmative agreement accurately using so + auxiliary + subject and too.',
          'Express negative agreement using neither + auxiliary + subject and not ... either.',
          'Match auxiliaries across simple, progressive, perfect, and modal clauses without errors.',
        ],
        patterns: [
          {
            id: 'b13-l4-p1',
            titleEn: 'Affirmative Agreement: so + aux + S / too',
            titleZh: '肯定附和句：so 倒裝與句尾 too',
            tenseTag: 'Agreement (so / too)',
            formula: 'S1 + aux/V, and so + aux/be + S2 | S1 + aux/V, and S2 + aux/be, too',
            affirmative:
              'Chief Lin improved his 5K stamina this quarter, and so did ENS Kuo.',
            negative:
              'The deck team did not skip the stretching drill, and ENS Kuo did not miss it either.',
            question:
              'Has the frigate team entered the base soccer tournament? — Yes, and our cruiser team has, too.',
            shortAnswer: 'So has ours. / Ours has, too.',
            explanationZh:
              '肯定附和有兩種標準寫法：so + 助動詞/be + 主詞（必須倒裝），或 主詞 + 助動詞/be, too。第二子句的助動詞必須與前句時態完全對齊。',
            pitfallZh:
              '最常見錯誤是主詞與助動詞忘記倒裝（錯誤：so ENS Kuo did，正確：so did ENS Kuo），或把完成式 has 誤配成 did。',
          },
          {
            id: 'b13-l4-p2',
            titleEn: 'Negative Agreement: neither + aux + S / either',
            titleZh: '否定附和句：neither 倒裝與句尾 either',
            tenseTag: 'Agreement (neither / either)',
            formula: 'S1 + neg aux + V, and neither + pos aux + S2 | S2 + neg aux, either',
            affirmative:
              'The reserve squad didn’t skip Friday’s scrimmage, and neither did the varsity runners.',
            negative:
              'I cannot finish the tiebreaker drill in wet boots, and my roommate can’t either.',
            question:
              'Did either of the visiting officers miss the safety briefing? — No, neither did I.',
            shortAnswer: 'Neither did I. / I didn’t either.',
            explanationZh:
              '否定附和句中，neither 本身已帶否定意涵，因此後面必須搭配「肯定助動詞」並倒裝（neither did I）。若用句尾 either，則前面的助動詞必須維持「否定」（I didn’t either）。',
            pitfallZh:
              '絕對不可出現雙重否定：neither didn’t I 或 I did either 皆為 ALCPT 經典扣分陷阱。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b13-v13',
        bookId: 13,
        lessonNumber: 1,
        word: 'pallet',
        pos: 'n.',
        ipa: '/ˈpælɪt/',
        meaningZh: '棧板；貨盤',
        definitionEn: 'A flat wooden or plastic platform used to stack and move cargo efficiently.',
        category: 'Operations & Routine',
        collocations: ['load a pallet', 'shrink-wrapped pallet'],
        exampleEn: 'Every pallet of canned rations was weighed and logged before dockside loading.',
        exampleZh: '每一棧板的罐頭口糧在碼頭裝載前都經過秤重與登錄。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v14',
        bookId: 13,
        lessonNumber: 1,
        word: 'forklift',
        pos: 'n.',
        ipa: '/ˈfɔrkˌlɪft/',
        meaningZh: '堆高機',
        definitionEn: 'A powered industrial vehicle with prongs used to lift and carry heavy loads.',
        category: 'Maintenance & Tech',
        collocations: ['operate a forklift', 'forklift certification'],
        exampleEn: 'Only personnel with valid forklift certification may move ordnance crates inside the warehouse.',
        exampleZh: '只有持有有效堆高機證照的人員才能在倉庫內搬運彈藥箱。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v15',
        bookId: 13,
        lessonNumber: 2,
        word: 'manifest',
        pos: 'n.',
        ipa: '/ˈmænəˌfɛst/',
        meaningZh: '載貨清單；貨物艙單',
        definitionEn: 'An official list detailing all cargo, equipment, or passengers aboard a ship or aircraft.',
        category: 'Operations & Routine',
        collocations: ['shipping manifest', 'verify the manifest'],
        exampleEn: 'The supply officer refused to sign the cargo manifest until all serial numbers matched.',
        exampleZh: '補給官在所有序號核對吻合前，拒絕簽署貨物艙單。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v16',
        bookId: 13,
        lessonNumber: 2,
        word: 'oiler',
        pos: 'n.',
        ipa: '/ˈɔɪlər/',
        meaningZh: '艦隊油彈補給艦',
        definitionEn: 'A naval replenishment ship equipped to transfer fuel and supplies to vessels at sea.',
        category: 'Naval & Maritime',
        collocations: ['fleet replenishment oiler', 'come alongside an oiler'],
        exampleEn: 'Our destroyer pulled alongside the fleet oiler at dawn to conduct a two-hour refueling evolution.',
        exampleZh: '我方驅逐艦在黎明時分靠上艦隊補給艦，進行兩小時的海上加油作業。',
        isNavySpecial: true,
      },
      {
        id: 'b13-v17',
        bookId: 13,
        lessonNumber: 3,
        word: 'highline',
        pos: 'n.',
        ipa: '/ˈhaɪˌlaɪn/',
        meaningZh: '高線傳遞纜（海上整補索具）',
        definitionEn: 'A tensioned wire rope stretched between two ships to transfer cargo or personnel underway.',
        category: 'Naval & Maritime',
        collocations: ['rig the highline', 'highline transfer'],
        exampleEn: 'The deck division rigged the highline quickly so urgent radar parts could cross between ships.',
        exampleZh: '甲板分隊迅速架設高線傳遞纜，讓急需的雷達零件得以在兩艦之間運送。',
        isNavySpecial: true,
      },
      {
        id: 'b13-v18',
        bookId: 13,
        lessonNumber: 3,
        word: 'dispatch',
        pos: 'v. / n.',
        ipa: '/dɪˈspætʃ/',
        meaningZh: '派遣；發運；急電',
        definitionEn: 'To send personnel, vehicles, or supplies quickly to a specific destination.',
        category: 'Operations & Routine',
        collocations: ['dispatch a truck', 'urgent dispatch'],
        exampleEn: 'Base logistics dispatched two flatbed trucks immediately after receiving the emergency call.',
        exampleZh: '基地後勤單位接到緊急通報後，立刻派遣兩輛平板卡車出發。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v19',
        bookId: 13,
        lessonNumber: 4,
        word: 'stamina',
        pos: 'n.',
        ipa: '/ˈstæmənə/',
        meaningZh: '耐力；持久體力',
        definitionEn: 'The physical or mental strength needed to sustain prolonged effort.',
        category: 'Medical & Fitness',
        collocations: ['build stamina', 'remarkable stamina'],
        exampleEn: 'Interval sprints along the seawall help cadets build stamina for the annual fitness test.',
        exampleZh: '沿著海堤進行間歇衝刺能幫助官校生提升年度體能測驗所需的耐力。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v20',
        bookId: 13,
        lessonNumber: 4,
        word: 'scrimmage',
        pos: 'n. / v.',
        ipa: '/ˈskrɪmɪdʒ/',
        meaningZh: '分隊練習賽；模擬對抗',
        definitionEn: 'A practice match or informal game used by teams to prepare for formal competition.',
        category: 'Medical & Fitness',
        collocations: ['practice scrimmage', 'full-court scrimmage'],
        exampleEn: 'The coach scheduled a short scrimmage before Saturday’s championship match.',
        exampleZh: '教練在週六冠軍賽前安排了一場簡短的分隊練習賽。',
        isNavySpecial: false,
      },
    ],
  },
  {
    bookId: 14,
    dialogueTitle: 'Change of Command Rehearsal & Base Housing Inspection',
    dialogueSettingZh:
      '情境：美軍海軍基地司令部閱兵場與軍眷宿舍管理處前，少校 LCDR Harper 與台灣海軍中尉 LTJG Tsai 討論交接典禮的儀節流程與基地宿舍租賃規定。',
    dialogue: [
      {
        speaker: 'LTJG Tsai',
        roleZh: '台灣海軍中尉',
        lineEn:
          'Ma’am, has the rehearsal schedule for Friday’s change of command ceremony been approved yet?',
        lineZh:
          '長官，週五指揮權交接典禮的預演時程已經核准了嗎？',
      },
      {
        speaker: 'LCDR Harper',
        roleZh: '美軍海軍少校',
        lineEn:
          'Yes, it was signed this morning. The color guard will be positioned on the parade deck where the VIP canopy was set up yesterday.',
        lineZh:
          '是的，今天早上已經簽核完畢。護旗隊將部署在閱兵場昨天搭設貴賓遮棚的那個位置。',
      },
      {
        speaker: 'LTJG Tsai',
        roleZh: '台灣海軍中尉',
        lineEn:
          'Should the sideboys also be briefed near the quarterdeck before the admiral arrives?',
        lineZh:
          '在將軍抵達前，禮儀水手（sideboys）是否也應該先在梯口值更台附近接受簡報？',
      },
      {
        speaker: 'LCDR Harper',
        roleZh: '美軍海軍少校',
        lineEn:
          'Definitely. That briefing must be completed before 0830, when the bosun pipe signals the start of honors.',
        lineZh:
          '一定要。那場簡報必須在八點半之前完成，也就是水手哨音宣告開始致敬的那一刻。',
      },
      {
        speaker: 'LTJG Tsai',
        roleZh: '台灣海軍中尉',
        lineEn:
          'Understood. Also, my family’s off-base lease might have been delayed by the landlord, so I asked about temporary quarters.',
        lineZh:
          '收到。另外，我家人營外租屋的租約可能被房東延後了，所以我詢問了一下臨時軍舍的資訊。',
      },
      {
        speaker: 'LCDR Harper',
        roleZh: '美軍海軍少校',
        lineEn:
          'Good call. The housing office is right behind the commissary, where furnished units are assigned to visiting officers.',
        lineZh:
          '做得對。軍舍管理處就在軍中生鮮超市（commissary）正後方，附家具的單位都是在那裡分配給來訪軍官的。',
      },
      {
        speaker: 'LTJG Tsai',
        roleZh: '台灣海軍中尉',
        lineEn:
          'Are utilities and the monthly maintenance fee included in that occupancy agreement?',
        lineZh:
          '水電費和每月管理維護費有包含在入住協議裡面嗎？',
      },
      {
        speaker: 'LCDR Harper',
        roleZh: '美軍海軍少校',
        lineEn:
          'They are usually covered, though any damage deposit has to be processed before keys are issued.',
        lineZh:
          '通常都有涵蓋，不過任何押金都必須在發放鑰匙前完成辦理手續。',
      },
    ],
    lessons: [
      {
        id: 'b14-l1',
        lessonNumber: 1,
        titleEn: 'Passive Voice in Present & Past Tenses',
        titleZh: '被動語態基礎：現在與過去簡單／進行式',
        focusZh:
          '掌握軍事命令、典禮通知與房屋驗收報告中常用的被動語態結構，並能將主動句精準轉換為被動句。',
        objectivesEn: [
          'Convert active sentences to simple present and simple past passive voice accurately.',
          'Form present and past progressive passive structures (is/was being + V-pp).',
          'Choose passive voice when the action or object matters more than the agent.',
        ],
        patterns: [
          {
            id: 'b14-l1-p1',
            titleEn: 'Simple Present & Simple Past Passive',
            titleZh: '現在與過去簡單被動式',
            tenseTag: 'Passive (Simple)',
            formula: 'S + am/is/are/was/were + V-pp (+ by agent)',
            affirmative:
              'Official honors are rendered whenever a flag officer crosses the quarterdeck.',
            negative:
              'The parade deck was not cleared on time because of the early morning squall.',
            question:
              'Were the ceremonial citations printed before the change of command rehearsal?',
            shortAnswer: 'Yes, they were. / No, they weren’t.',
            explanationZh:
              '簡單式被動語態的核心結構為「be 動詞 + 過去分詞（V-pp）」。當執行者不明、眾所皆知或不如「受詞／事件本身」重要時（例如軍事規範、檢驗紀錄），優先使用被動語態。',
            pitfallZh:
              '常見錯誤是漏掉 be 動詞或誤用動詞原形（錯誤：The lease signed yesterday；正確：The lease was signed yesterday）。不及物動詞如 arrive、happen、occur 不可改成被動。',
          },
          {
            id: 'b14-l1-p2',
            titleEn: 'Progressive Passive: is/was being + V-pp',
            titleZh: '進行式被動語態：正在被……',
            tenseTag: 'Passive (Progressive)',
            formula: 'S + am/is/are/was/were + being + V-pp',
            affirmative:
              'The VIP canopy is being inspected right now by the base safety officer.',
            negative:
              'The vacant quarters were not being painted when our moving truck arrived.',
            question:
              'Are the new honor guard uniforms being altered at the base tailor shop?',
            shortAnswer: 'Yes, they are being altered today.',
            explanationZh:
              '進行式被動語態一定要保留 being，用來強調「某動作此刻（或過去某一瞬間）正在被執行」。',
            pitfallZh:
              'ECL 經典陷阱：把進行式被動寫成 been（錯誤：The deck is been washed；正確：The deck is being washed）。',
          },
        ],
      },
      {
        id: 'b14-l2',
        lessonNumber: 2,
        titleEn: 'Perfect & Future Passive Voice',
        titleZh: '完成式與未來式被動語態',
        focusZh:
          '運用已經被完成（has/have been + V-pp）與將會被執行（will be + V-pp）來撰寫軍舍報修、典禮籌備與行政進度回報。',
        objectivesEn: [
          'Apply present and past perfect passive structures to track completed milestones.',
          'Construct future passive sentences using will be + V-pp and be going to be + V-pp.',
          'Decide when to retain or omit the by-agent phrase for concise military style.',
        ],
        patterns: [
          {
            id: 'b14-l2-p1',
            titleEn: 'Present & Past Perfect Passive',
            titleZh: '現在與過去完成被動式',
            tenseTag: 'Passive (Perfect)',
            formula: 'S + have/has/had + been + V-pp',
            affirmative:
              'Every furnished unit near the commissary has already been reserved for incoming trainees.',
            negative:
              'The landlord’s paperwork had not been verified before the tenant asked for an extension.',
            question:
              'Has the damage deposit been refunded since you cleared base housing?',
            shortAnswer: 'Yes, it has been refunded.',
            explanationZh:
              '完成式被動語態必須使用 been（have/has/had + been + V-pp）。現在完成被動強調截至目前的已完成狀態；過去完成被動則強調「在另一過去事件之前就已經被完成」。',
            pitfallZh:
              '切勿漏掉 been（錯誤：The memo has sent；正確：The memo has been sent），也不要將 been 與 being 混淆。',
          },
          {
            id: 'b14-l2-p2',
            titleEn: 'Future Passive & By-Agent Omission',
            titleZh: '未來式被動與 by 受詞省略原則',
            tenseTag: 'Passive (Future)',
            formula: 'S + will be / am/is/are going to be + V-pp',
            affirmative:
              'Keys to Building 12 will be issued after the final walkthrough is logged.',
            negative:
              'The ceremony is not going to be postponed unless lightning strikes nearby.',
            question:
              'Will the monthly maintenance fee be adjusted when the lease renews in July?',
            shortAnswer: 'No, it will remain unchanged.',
            explanationZh:
              '未來被動可用 will be + V-pp 或 be going to be + V-pp。當行為者為一般泛指（people、someone、they）時，應省略 by someone / by them，使軍務通報簡潔俐落。',
            pitfallZh:
              '不可把未來被動寫成 will V-pp（錯誤：The report will submitted；正確：The report will be submitted）。',
          },
        ],
      },
      {
        id: 'b14-l3',
        lessonNumber: 3,
        titleEn: 'Modal Passive & Past Modal Passive',
        titleZh: '情態助動詞被動式：現在規範與過去檢討',
        focusZh:
          '運用 must/should/can be + V-pp 發布典禮與租屋強制規定，並以 should/must/could have been + V-pp 進行事後檢討。',
        objectivesEn: [
          'Use modal passive forms (must/should/may/can be + V-pp) for regulations and directives.',
          'Form past modal passive structures to critique or deduce past events.',
          'Differentiate active modal commands from passive procedural requirements.',
        ],
        patterns: [
          {
            id: 'b14-l3-p1',
            titleEn: 'Modal Passive: must / should / can be + V-pp',
            titleZh: '現在情態被動式：規範與許可',
            tenseTag: 'Modal Passive',
            formula: 'S + modal (must/should/can/may) + be + V-pp',
            affirmative:
              'Written notice must be submitted thirty days prior to lease termination or eviction review.',
            negative:
              'Personal vehicles cannot be parked along the ceremonial color guard lane.',
            question:
              'Should the bosun pipe rehearsal be recorded for the new watch officers?',
            shortAnswer: 'Yes, it should be recorded.',
            explanationZh:
              '情態助動詞（must、should、can、could、may、might）後面固定接原形動詞，因此其被動語態公式一律為「modal + be + V-pp」。',
            pitfallZh:
              '不可在 must/can/should 後面直接加 V-pp 或 been（錯誤：The form must signed；正確：The form must be signed）。',
          },
          {
            id: 'b14-l3-p2',
            titleEn: 'Past Modal Passive: should / must / could have been + V-pp',
            titleZh: '過去情態被動式：事後檢討與推測',
            tenseTag: 'Past Modal Passive',
            formula: 'S + modal + have been + V-pp',
            affirmative:
              'The quarterdeck awning should have been lowered before the storm gusts arrived.',
            negative:
              'The eviction letter couldn’t have been sent by mistake; it carries two signatures.',
            question:
              'Might the missing housing receipt have been filed under last quarter’s tenant folder?',
            shortAnswer: 'It might have been. Let’s check.',
            explanationZh:
              '過去情態被動用來評價「過去本應被做好但沒做到的事」（should have been + V-pp）或推測「過去某事必然／可能已經被執行」（must/might/could have been + V-pp）。',
            pitfallZh:
              '結構中的 been 極容易漏寫（錯誤：The lease should have signed yesterday；正確：should have been signed），ALCPT 閱測與文法題極常考此差異。',
          },
        ],
      },
      {
        id: 'b14-l4',
        lessonNumber: 4,
        titleEn: 'Adjective Clauses with where & when',
        titleZh: '關係副詞形容詞子句：where 與 when',
        focusZh:
          '學習用 where 修飾地點名詞、用 when 修飾時間名詞，精準描述營區設施位置與典禮時間節點。',
        objectivesEn: [
          'Combine location details into clear adjective clauses introduced by where.',
          'Describe ceremony and lease milestones accurately using when clauses.',
          'Distinguish where/when from which/that by checking whether the clause needs a preposition.',
        ],
        patterns: [
          {
            id: 'b14-l4-p1',
            titleEn: 'Adjective Clauses of Place: where',
            titleZh: '地點形容詞子句：where（等於 in/at/on which）',
            tenseTag: 'Adjective Clause (where)',
            formula: 'Place noun + where + S + V (+ O)',
            affirmative:
              'That is the parade deck where every commissioning ceremony is held.',
            negative:
              'We avoided the annex where maintenance fees are billed separately from base housing.',
            question:
              'Is the commissary the building where incoming families pick up welcome packets?',
            shortAnswer: 'No, that’s the housing office next door.',
            explanationZh:
              'where 引導修飾「地點」的形容詞子句，意義相當於 in/at/on which，後面必須接「完整的子句」（主詞＋動詞＋必要受詞），不可再重複介系詞 in/at/there。',
            pitfallZh:
              '切忌寫出冗餘介系詞或副詞（錯誤：the office where we signed the lease at / where we live there；正確：where we signed the lease）。若子句缺少主詞或直接受詞，則要改用 which 或 that。',
          },
          {
            id: 'b14-l4-p2',
            titleEn: 'Adjective Clauses of Time: when',
            titleZh: '時間形容詞子句：when（等於 on/in/at which）',
            tenseTag: 'Adjective Clause (when)',
            formula: 'Time noun + when + S + V (+ O)',
            affirmative:
              'July is the month when annual off-base housing leases are usually renewed.',
            negative:
              'Do not schedule loud drills during the hour when the color guard practices.',
            question:
              'Do you remember the exact date when your previous landlord returned the deposit?',
            shortAnswer: 'Yes, it was the tenth of March.',
            explanationZh:
              'when 修飾時間先行詞（如 day、month、hour、moment、year），相當於 on/in/at which，後方同樣需要接完整子句，不可再留有多餘的介系詞或 then。',
            pitfallZh:
              '區分陷阱：The day when we inspected the unit（正確）vs. The day which we spent inspecting the unit（此時 day 為 spent 的受詞，必須用 which / that，不能用 when）。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b14-v13',
        bookId: 14,
        lessonNumber: 1,
        word: 'parade deck',
        pos: 'n.',
        ipa: '/pəˈreɪd dɛk/',
        meaningZh: '閱兵場；集合廣場',
        definitionEn: 'A large open paved area on a military base used for drills, formations, and ceremonies.',
        category: 'Base Life & Facilities',
        collocations: ['assemble on the parade deck', 'ceremonial parade deck'],
        exampleEn: 'All graduating officers formed in neat rows on the parade deck before sunrise.',
        exampleZh: '所有結訓軍官在日出前於閱兵場整齊列隊。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v14',
        bookId: 14,
        lessonNumber: 1,
        word: 'color guard',
        pos: 'n.',
        ipa: '/ˈkʌlər ɡɑrd/',
        meaningZh: '護旗隊；掌旗班',
        definitionEn: 'A ceremonial military unit assigned to carry and protect national and organizational flags.',
        category: 'Ranks & Personnel',
        collocations: ['joint color guard', 'present colors with the color guard'],
        exampleEn: 'The joint color guard marched smartly to the center stand during the anthem.',
        exampleZh: '聯合護旗隊在國歌演奏時精神抖擻地步入司令台中央。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v15',
        bookId: 14,
        lessonNumber: 2,
        word: 'quarterdeck',
        pos: 'n.',
        ipa: '/ˈkwɔrtərˌdɛk/',
        meaningZh: '梯口值更台；艦尾上層甲板',
        definitionEn: 'The ceremonial area of a ship or base where arrivals, departures, and official honors occur.',
        category: 'Naval & Maritime',
        collocations: ['cross the quarterdeck', 'quarterdeck watch'],
        exampleEn: 'Visiting officers must salute the ensign and request permission before stepping onto the quarterdeck.',
        exampleZh: '來訪軍官踏上梯口值更台前，必須向國旗敬禮並請求登艦許可。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v16',
        bookId: 14,
        lessonNumber: 2,
        word: 'landlord',
        pos: 'n.',
        ipa: '/ˈlændˌlɔrd/',
        meaningZh: '房東；出租人',
        definitionEn: 'A person or company that owns property and rents it to tenants.',
        category: 'Base Life & Facilities',
        collocations: ['notify the landlord', 'private landlord'],
        exampleEn: 'The tenant must notify the landlord in writing thirty days before moving out.',
        exampleZh: '房客必須在搬出前三十天以書面通知房東。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v17',
        bookId: 14,
        lessonNumber: 3,
        word: 'eviction',
        pos: 'n.',
        ipa: '/ɪˈvɪkʃən/',
        meaningZh: '強制遷離；驅逐退租',
        definitionEn: 'The legal process of forcing a tenant to leave a rented property.',
        category: 'Finance & Admin',
        collocations: ['eviction notice', 'avoid eviction'],
        exampleEn: 'Military legal assistance can review an unfair eviction notice issued to deployed personnel.',
        exampleZh: '軍方免費法律扶助辦公室可以協助審閱開給部署人員的不公平退租通知。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v18',
        bookId: 14,
        lessonNumber: 3,
        word: 'maintenance fee',
        pos: 'n.',
        ipa: '/ˈmeɪntənəns fi/',
        meaningZh: '管理維護費',
        definitionEn: 'A recurring charge paid to cover upkeep, repairs, and shared building services.',
        category: 'Finance & Admin',
        collocations: ['monthly maintenance fee', 'waive the maintenance fee'],
        exampleEn: 'Always check whether the monthly maintenance fee covers landscaping and trash collection.',
        exampleZh: '務必確認每月管理維護費是否包含園藝整理與垃圾清運。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v19',
        bookId: 14,
        lessonNumber: 4,
        word: 'furnished',
        pos: 'adj.',
        ipa: '/ˈfɜrnɪʃt/',
        meaningZh: '附家具的',
        definitionEn: 'Equipped with essential furniture and appliances ready for immediate occupancy.',
        category: 'Base Life & Facilities',
        collocations: ['fully furnished apartment', 'furnished quarters'],
        exampleEn: 'International officers on short TDY orders usually prefer fully furnished quarters.',
        exampleZh: '執行短期臨時差旅任務的國際軍官通常偏好附完整家具的軍舍。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v20',
        bookId: 14,
        lessonNumber: 4,
        word: 'commissary',
        pos: 'n.',
        ipa: '/ˈkɑməˌsɛri/',
        meaningZh: '軍中生鮮超市／副食供應站',
        definitionEn: 'A tax-free grocery store operated on a military base for service members and families.',
        category: 'Base Life & Facilities',
        collocations: ['shop at the commissary', 'commissary privileges'],
        exampleEn: 'Base housing is conveniently located within walking distance of the commissary and clinic.',
        exampleZh: '基地軍舍位置便利，步行即可抵達軍中生鮮超市與診所。',
        isNavySpecial: false,
      },
    ],
  },
  {
    bookId: 15,
    dialogueTitle: 'Overseas Port Call, Customs & TDY Liberty Brief',
    dialogueSettingZh:
      '情境：艦上士官長餐廳與梯口簡報區，美國海軍上尉 LT Bennett 與台灣海軍少尉 ENS Cheng 在靠泊海外港口前核對臨時差旅（TDY）報帳、海關申報與離艦休假（liberty）規定。',
    dialogue: [
      {
        speaker: 'LT Bennett',
        roleZh: '美軍海軍上尉',
        lineEn:
          'We were going to hold the liberty brief on the flight deck, but the squall forced us inside. Have you packed your passport and orders?',
        lineZh:
          '我們原本要在飛行甲板舉行休假簡報，但陣風驟雨逼得我們移到室內。你把護照和派令都收好了嗎？',
      },
      {
        speaker: 'ENS Cheng',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Yes, sir. I wish the exchange rate were better this week, though—my per diem won’t stretch very far downtown.',
        lineZh:
          '報告長官，收好了。不過我希望這週的匯率能好一點——我的日支費在市區恐怕撐不了多久。',
      },
      {
        speaker: 'LT Bennett',
        roleZh: '美軍海軍上尉',
        lineEn:
          'If I were you, I would keep every itemized receipt so your travel voucher gets approved without delays.',
        lineZh:
          '如果我是你，我會保留每一張明細收據，這樣你的差旅核銷單才能順利核准不會延誤。',
      },
      {
        speaker: 'ENS Cheng',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Good point. What would happen if someone forgot to complete the customs declaration before crossing the pier?',
        lineZh:
          '說得有道理。如果有人在通過碼頭前忘了填寫海關申報單，會怎麼樣？',
      },
      {
        speaker: 'LT Bennett',
        roleZh: '美軍海軍上尉',
        lineEn:
          'Port security would detain their luggage until an officer from the consulate verified the paperwork.',
        lineZh:
          '港口安檢人員會暫扣他們的行李，直到領事館人員核實文件為止。',
      },
      {
        speaker: 'ENS Cheng',
        roleZh: '台灣海軍少尉',
        lineEn:
          'That sounds stressful. Is there still a strict curfew for junior officers staying in shore billeting?',
        lineZh:
          '聽起來壓力很大。住在岸上臨時軍舍的初級軍官，現在還是有嚴格的宵禁時間嗎？',
      },
      {
        speaker: 'LT Bennett',
        roleZh: '美軍海軍上尉',
        lineEn:
          'Yes, everyone must report back to the gangway or sign in with the shore patrol before 2300.',
        lineZh:
          '沒錯，所有人必須在晚上十一點前回到舷梯，或是向岸巡隊完成簽到。',
      },
      {
        speaker: 'ENS Cheng',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Understood. I wish I could stay an extra day after the exercise, but our embarkation schedule is already locked.',
        lineZh:
          '瞭解。真希望演習結束後我能多留一天，不過我們的登艦時程早就鎖定了。',
      },
    ],
    lessons: [
      {
        id: 'b15-l1',
        lessonNumber: 1,
        titleEn: 'Type 2 Unreal Conditionals',
        titleZh: '第二類假設語氣：與現在事實相反',
        focusZh:
          '使用「If + 過去式 / were, would/could/might + 原形動詞」討論海外差旅的假設情境與應變建議。',
        objectivesEn: [
          'Construct Type 2 unreal conditionals using past simple or were in the if-clause.',
          'Differentiate would, could, and might to express certainty, ability, or possibility in results.',
          'Apply If I were you to give professional guidance on TDY and customs procedures.',
        ],
        patterns: [
          {
            id: 'b15-l1-p1',
            titleEn: 'Type 2 Conditional: If + V2 / were, would + V',
            titleZh: '第二條件句：現在假設與建議',
            tenseTag: 'Type 2 Conditional',
            formula: 'If + S + V2 (or were), S + would + V',
            affirmative:
              'If I were the travel clerk, I would review every TDY voucher before submitting it.',
            negative:
              'If the exchange rate weren’t so volatile, sailors would exchange cash at the pier.',
            question:
              'Would you request billeting on base if off-base hotels exceeded your per diem?',
            shortAnswer: 'Yes, I definitely would.',
            explanationZh:
              '第二條件句用來描述「與現在事實相反」或「實現機率極低」的假設。注意在正式英文與 ALCPT 考試中，if 子句的 be 動詞無論人稱一律優先使用 were（If I were / If he were）。',
            pitfallZh:
              '絕對不可在 if 子句內放 would（錯誤：If I would have a visa, I would fly；正確：If I had a visa, I would fly）。',
          },
          {
            id: 'b15-l1-p2',
            titleEn: 'Unreal Results with could / might',
            titleZh: '假設結果子句中的 could 與 might',
            tenseTag: 'Type 2 Conditional (could/might)',
            formula: 'If + S + V2 / were, S + could/might + V',
            affirmative:
              'If the consulate opened earlier, our detachment could clear passport renewals before noon.',
            negative:
              'If we didn’t declare the extra gear, customs might delay our entire liberty party.',
            question:
              'Could you reimburse the taxi fare if the hotel weren’t listed on your orders?',
            shortAnswer: 'No, I might not be able to.',
            explanationZh:
              '結果子句除了 would（一定會），也可替換為 could（就能夠）或 might（或許會），以精準表達可能性與能力差異。',
            pitfallZh:
              '語意混淆陷阱：切勿把 Type 1（真實未來：If it rains, we will cancel）與 Type 2（假設情境：If it rained, we would cancel）混搭成 If it rained, we will cancel。',
          },
        ],
      },
      {
        id: 'b15-l2',
        lessonNumber: 2,
        titleEn: 'Future-in-the-Past & Changed Plans',
        titleZh: '過去未來式：原訂計畫與行程取消',
        focusZh:
          '在港埠與差旅回報中使用 was/were going to 與 was supposed to 說明原本打算進行、後來卻因天候或任務異動而取消的安排。',
        objectivesEn: [
          'Use was/were going to + V to describe unfulfilled intentions and altered travel plans.',
          'Contrast was supposed to (expected duty) with was going to (personal or team intention).',
          'Report schedule shifts clearly during port call and embarkation briefings.',
        ],
        patterns: [
          {
            id: 'b15-l2-p1',
            titleEn: 'Unfulfilled Plans: was / were going to + V',
            titleZh: '原本打算但未實現：was / were going to',
            tenseTag: 'Future-in-the-Past',
            formula: 'S + was/were going to + V (, but + past reason)',
            affirmative:
              'We were going to hold the liberty brief on deck, but heavy rain moved us below.',
            negative:
              'The patrol team wasn’t going to enforce an early curfew until the weather alert hit.',
            question:
              'Were you going to visit the consulate today before your layover got shortened?',
            shortAnswer: 'Yes, I was, but I had to reschedule.',
            explanationZh:
              'was/were going to + 原形動詞專門表達「過去當時打算做某事，但實際上通常沒做成（常搭配 but 說明原因）」，是 ALCPT 聽力理解非常高頻的轉折訊號。',
            pitfallZh:
              '聽力題陷阱：當聽到 I was going to submit the declaration today, but...，答案意味著「其實還沒繳交」，切勿誤判為已完成動作。',
          },
          {
            id: 'b15-l2-p2',
            titleEn: 'Expected Schedules: was supposed to / would',
            titleZh: '原訂職責與過去轉述：was supposed to / would',
            tenseTag: 'Past Obligation / Plan',
            formula: 'S + was/were supposed to + V | S + said (that) + S + would + V',
            affirmative:
              'The shore patrol was supposed to meet our launch at the gangway at 2200.',
            negative:
              'The clerk said the reimbursement check would not clear until after the port call.',
            question:
              'Was the bus supposed to take everyone back to billeting right after dinner?',
            shortAnswer: 'Yes, it was supposed to arrive at 1930.',
            explanationZh:
              'was/were supposed to 強調「照規定或排程本該發生」；間接轉述過去說過的未來計畫時，will 必須退位成 would。',
            pitfallZh:
              '注意間接引語時態一致：不可寫 He told me yesterday that the flight will depart late，正確應改為 would depart late。',
          },
        ],
      },
      {
        id: 'b15-l3',
        lessonNumber: 3,
        titleEn: 'Expressing Present Wishes',
        titleZh: '與現在事實相反的願望：wish 句型',
        focusZh:
          '掌握 wish + 過去式／were 與 wish + could/would 的語法轉換，自然表達差旅中的無奈、期望與改進願望。',
        objectivesEn: [
          'Express unreal present wishes with wish + past simple or subjunctive were.',
          'Use wish + could for desired abilities and wish + would for external changes or annoyance.',
          'Avoid using present tense or will directly inside a wish noun clause.',
        ],
        patterns: [
          {
            id: 'b15-l3-p1',
            titleEn: 'Present Wish: wish + V2 / were',
            titleZh: '現在願望：wish + 過去式或 were',
            tenseTag: 'Wish (Present)',
            formula: 'S + wish(es) + (that) + S + V2 / were',
            affirmative:
              'I wish the base exchange rate were higher during our four-day port call.',
            negative:
              'ENS Cheng wishes his return itinerary didn’t include a ten-hour overnight layover.',
            question:
              'Do you ever wish our ship stayed in port one extra day after joint drills?',
            shortAnswer: 'Yes, I wish we had more liberty time.',
            explanationZh:
              'wish 表達「真希望現在事實並非如此」時，後方子句動詞必須往後退一個時態（現在退成過去式，be 動詞優先用 were）。若願望內容為否定，則用 didn’t + V 或 weren’t。',
            pitfallZh:
              '高頻扣分陷阱：wish 後面絕對不可接現在式或 am/is/are（錯誤：I wish I have a passport；正確：I wish I had a passport）。',
          },
          {
            id: 'b15-l3-p2',
            titleEn: 'Wish for Ability or Change: wish + could / would',
            titleZh: '能力或他人行為的願望：wish + could / would',
            tenseTag: 'Wish (could / would)',
            formula: 'S + wish(es) + S + could + V (ability) / S2 + would + V (change)',
            affirmative:
              'I wish I could accompany the shore patrol, and I wish the storm would pass quickly.',
            negative:
              'The officer wishes the contractor wouldn’t delay the customs declaration stamps.',
            question:
              'Do you wish the consulate could process emergency visas over the weekend?',
            shortAnswer: 'Yes, that would save a lot of stress.',
            explanationZh:
              '想要自己擁有某種辦不到的能力時用 wish + I could；希望「別人或外在環境／天氣」改變行為時，則使用 wish + 另一主詞 + would。',
            pitfallZh:
              '主詞相同時不可用 would（錯誤：I wish I would speak Japanese fluently；正確：I wish I could speak Japanese fluently）。',
          },
        ],
      },
      {
        id: 'b15-l4',
        lessonNumber: 4,
        titleEn: 'Hypothetical Questions & Overseas Travel',
        titleZh: '假設應變問答與海外港口替代條件',
        focusZh:
          '透過假設情境問答與 If it were not for ...（若非……）句型，訓練軍官在海外突發狀況下的英文應變說明能力。',
        objectivesEn: [
          'Respond fluently to What would you do if ...? travel and customs contingencies.',
          'Replace long negative conditional clauses with If it weren’t for or Without.',
          'Integrate TDY, liberty, and shore patrol vocabulary into hypothetical problem-solving.',
        ],
        patterns: [
          {
            id: 'b15-l4-p1',
            titleEn: 'Contingency Prompts: What would you do if ...?',
            titleZh: '突發狀況應變問句：What would you do if ...?',
            tenseTag: 'Hypothetical Question',
            formula: 'What/Where/How + would + S + V + if + S + V2/were ...?',
            affirmative:
              'What would you do if you lost your passport during shore liberty overseas?',
            negative:
              'How would the team clear customs if the digital declaration portal went offline?',
            question:
              'Who would you notify first if you missed the curfew at the gangway?',
            shortAnswer: 'I would call the duty officer and shore patrol right away.',
            explanationZh:
              '軍官海外簡報與口試最常使用 What would you do if ...? 測試危機處理思維。回答時同樣要保持主句使用 would / could + 原形動詞，切勿滑回 will。',
            pitfallZh:
              '問句與答句時態要一致：若題目問 What would you do if ...?，回答不可用 I will call ...，必須回答 I would call ...。',
          },
          {
            id: 'b15-l4-p2',
            titleEn: 'Replacement Condition: If it weren’t for / Without',
            titleZh: '若非……替代句型：If it weren’t for 與 Without',
            tenseTag: 'Conditional Equivalent',
            formula: 'If it were not for + N, S + would + V / Without + N, S + would + V',
            affirmative:
              'If it weren’t for the shore patrol’s escort, junior sailors wouldn’t find the billeting annex.',
            negative:
              'Without a stamped travel voucher, finance could not approve your reimbursement.',
            question:
              'Would the embarkation finish on time if it weren’t for the customs inspection delay?',
            shortAnswer: 'Yes, we would already be underway.',
            explanationZh:
              'If it weren’t for + 名詞（若非有……）可濃縮改寫為介系詞片語 Without + 名詞，兩者在第二條件句中語意完全相等，皆搭配 would/could + V。',
            pitfallZh:
              '注意 If it weren’t for 後方只能接名詞或名詞片語，不可直接接完整子句。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b15-v13',
        bookId: 15,
        lessonNumber: 1,
        word: 'voucher',
        pos: 'n.',
        ipa: '/ˈvaʊtʃər/',
        meaningZh: '核銷憑證；報帳單',
        definitionEn: 'An official document authorizing payment or reimbursement for authorized expenses.',
        category: 'Finance & Admin',
        collocations: ['travel voucher', 'submit a voucher'],
        exampleEn: 'Every trainee must submit a finalized travel voucher within five days of returning from TDY.',
        exampleZh: '每位受訓人員必須在臨時差旅結束返隊五日內提交核銷報帳單。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v14',
        bookId: 15,
        lessonNumber: 1,
        word: 'billeting',
        pos: 'n.',
        ipa: '/ˈbɪlɪtɪŋ/',
        meaningZh: '軍事臨時住宿安排；軍舍',
        definitionEn: 'Temporary lodging assigned to military personnel on travel or training orders.',
        category: 'Base Life & Facilities',
        collocations: ['on-base billeting', 'billeting office'],
        exampleEn: 'Check in at the base billeting office before 1800 to claim your assigned room.',
        exampleZh: '請在十八點前至基地臨時住宿辦公室報到，領取分配到的房間。',
        isNavySpecial: true,
      },
      {
        id: 'b15-v15',
        bookId: 15,
        lessonNumber: 2,
        word: 'curfew',
        pos: 'n.',
        ipa: '/ˈkɜrfju/',
        meaningZh: '宵禁；歸營時限',
        definitionEn: 'A strict deadline by which personnel must return to quarters or ship during liberty.',
        category: 'Operations & Routine',
        collocations: ['strict curfew', 'enforce a curfew'],
        exampleEn: 'The commanding officer set a 2300 curfew for all enlisted personnel on shore liberty.',
        exampleZh: '艦長對所有離艦休假的士兵訂定了晚上十一點的歸艦宵禁。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v16',
        bookId: 15,
        lessonNumber: 2,
        word: 'shore patrol',
        pos: 'n.',
        ipa: '/ʃɔr pəˈtroʊl/',
        meaningZh: '岸巡隊（海軍憲警勤務）',
        definitionEn: 'Naval personnel assigned to maintain order and assist sailors ashore in port.',
        category: 'Naval & Maritime',
        collocations: ['joint shore patrol', 'report to shore patrol'],
        exampleEn: 'The shore patrol helped two lost cadets navigate back to the fleet landing pier.',
        exampleZh: '岸巡隊協助兩名迷路的官校生順利返回艦隊登岸碼頭。',
        isNavySpecial: true,
      },
      {
        id: 'b15-v17',
        bookId: 15,
        lessonNumber: 3,
        word: 'passport',
        pos: 'n.',
        ipa: '/ˈpæsˌpɔrt/',
        meaningZh: '護照',
        definitionEn: 'An official government document certifying identity and citizenship for international travel.',
        category: 'Weather & Travel',
        collocations: ['official passport', 'renew a passport'],
        exampleEn: 'Officers traveling abroad on military orders must carry an official red-cover passport.',
        exampleZh: '持軍事派令出國的軍官必須攜帶公務護照。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v18',
        bookId: 15,
        lessonNumber: 3,
        word: 'declaration',
        pos: 'n.',
        ipa: '/ˌdɛkləˈreɪʃən/',
        meaningZh: '申報單；聲明',
        definitionEn: 'A formal written statement listing goods or items brought across a border.',
        category: 'Finance & Admin',
        collocations: ['customs declaration', 'signed declaration'],
        exampleEn: 'Complete the customs declaration carefully before passing through the terminal checkpoint.',
        exampleZh: '通過航廈檢查站前，請務必仔細填寫海關申報單。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v19',
        bookId: 15,
        lessonNumber: 4,
        word: 'exchange rate',
        pos: 'n.',
        ipa: '/ɪksˈtʃeɪndʒ reɪt/',
        meaningZh: '匯率',
        definitionEn: 'The value of one country’s currency expressed in terms of another currency.',
        category: 'Finance & Admin',
        collocations: ['favorable exchange rate', 'current exchange rate'],
        exampleEn: 'Check the current exchange rate at the base credit union before converting US dollars.',
        exampleZh: '在兌換美金之前，先到基地信用合作社確認當日匯率。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v20',
        bookId: 15,
        lessonNumber: 4,
        word: 'gangway',
        pos: 'n.',
        ipa: '/ˈɡæŋˌweɪ/',
        meaningZh: '舷梯；上下艦通道',
        definitionEn: 'A movable walkway or ramp connecting a docked ship to the pier.',
        category: 'Naval & Maritime',
        collocations: ['clear the gangway', 'guard the gangway'],
        exampleEn: 'Line up neatly along the gangway with your ID cards ready for inspection.',
        exampleZh: '請攜帶證件沿著舷梯整齊排隊等候查驗。',
        isNavySpecial: true,
      },
    ],
  },
  {
    bookId: 16,
    dialogueTitle: 'Flight Deck Post-Sortie Debrief & Crew Health Check',
    dialogueSettingZh:
      '情境：航空母艦／兩棲艦艦載機任務簡報室，美國海軍飛行官 CDR Patel 與台灣海軍中尉 LTJG Hsu 針對剛結束的海上巡邏架次進行任務後檢討（debrief），並評估組員疲勞與醫護狀態。',
    dialogue: [
      {
        speaker: 'CDR Patel',
        roleZh: '美軍海軍中校',
        lineEn:
          'Good job getting everyone safely back on deck. Still, that crosswind landing was rougher than expected—we should have checked the updated deck gusts sooner.',
        lineZh:
          '大家安全返艦做得很好。不過那次側風降落比預期還顛簸——我們剛剛應該更早確認最新的甲板陣風數據。',
      },
      {
        speaker: 'LTJG Hsu',
        roleZh: '台灣海軍中尉',
        lineEn:
          'Agreed, ma’am. My wingman noticed turbulence dropping just past the stern, so the catapult crew must have paused launches for a few minutes.',
        lineZh:
          '長官我同意。我的僚機注意到艦尾後方有下沉氣流，所以彈射器小組剛剛一定是暫停起飛了幾分鐘。',
      },
      {
        speaker: 'CDR Patel',
        roleZh: '美軍海軍中校',
        lineEn:
          'They did. How is your copilot holding up after the pre-flight hydraulic delay and the four-hour sortie?',
        lineZh:
          '確實如此。經過起飛前的液壓延誤加上四小時的飛行架次，你的副駕駛撐得住嗎？',
      },
      {
        speaker: 'LTJG Hsu',
        roleZh: '台灣海軍中尉',
        lineEn:
          'He looks pale from dehydration and fatigue. I told him he’d better not skip the corpsman’s triage check.',
        lineZh:
          '他因為脫水和疲勞臉色很蒼白。我已經跟他說他最好不要跳過醫護兵的檢傷評估。',
      },
      {
        speaker: 'CDR Patel',
        roleZh: '美軍海軍中校',
        lineEn:
          'He’d better get evaluated right away—minor dehydration can turn into serious disorientation or even a fall on the wet arresting wire area.',
        lineZh:
          '他最好馬上接受評估——輕微脫水也可能演變成嚴重迷航，甚至在潮濕的攔截索區域跌倒。',
      },
      {
        speaker: 'LTJG Hsu',
        roleZh: '台灣海軍中尉',
        lineEn:
          'Yes, ma’am. Thankfully there was no concussion when his helmet bumped the canopy frame during turbulence.',
        lineZh:
          '是的長官。幸好亂流時他的頭盔撞到座艙罩邊框並沒有造成腦震盪。',
      },
      {
        speaker: 'CDR Patel',
        roleZh: '美軍海軍中校',
        lineEn:
          'For tomorrow’s debrief, I’d rather we mentor the junior aviators individually than criticize them in front of the whole squadron.',
        lineZh:
          '明天的任務檢討，我寧願我們個別指導年輕飛行員，也不要在整個中隊面前公開苛責。',
      },
      {
        speaker: 'LTJG Hsu',
        roleZh: '台灣海軍中尉',
        lineEn:
          'I’d rather you led the leadership segment anyway—your feedback always lifts morale without sacrificing accountability.',
        lineZh:
          '反正我也寧願由您主持領導統御段落——您的回饋總能在不犧牲問責精神的前提下提振士氣。',
      },
    ],
    lessons: [
      {
        id: 'b16-l1',
        lessonNumber: 1,
        titleEn: 'Past Modals of Regret & Criticism',
        titleZh: '過去情態檢討：should have 與 could have',
        focusZh:
          '在任務後檢討（debrief）中精準運用 should have / shouldn’t have 與 could have / might have 表達後悔、改善建議與錯失的機會。',
        objectivesEn: [
          'Evaluate past operational decisions using should have and ought to have + V-pp.',
          'Express unfulfilled past options using could have and might have + V-pp.',
          'Maintain crisp spoken reductions and correct past participle forms in debriefings.',
        ],
        patterns: [
          {
            id: 'b16-l1-p1',
            titleEn: 'Regret & Advice in Hindsight: should have + V-pp',
            titleZh: '事後懊悔與批評：should (not) have + V-pp',
            tenseTag: 'Past Modal (should have)',
            formula: 'S + should / ought to (+ not) + have + V-pp',
            affirmative:
              'We should have verified the pre-flight altimeter calibration before taxiing out.',
            negative:
              'The crew shouldn’t have delayed hydration breaks during the four-hour sortie.',
            question:
              'Should the flight lead have postponed the launch until turbulence eased?',
            shortAnswer: 'Yes, he should have—safety takes priority.',
            explanationZh:
              'should have + V-pp 表示「過去本來應該做但沒做」；shouldn’t have + V-pp 表示「過去本不該做卻做了」。ought to have + V-pp 語氣相近，用於任務檢討與領導回饋。',
            pitfallZh:
              '聽力與書寫雙重陷阱：口語常縮讀成 should’ve，切勿誤寫成 should of（錯誤：You should of checked；正確：You should have checked）。',
          },
          {
            id: 'b16-l1-p2',
            titleEn: 'Missed Opportunities: could have / might have + V-pp',
            titleZh: '原本可以卻沒做到：could have / might have',
            tenseTag: 'Past Modal (could have)',
            formula: 'S + could / might + have + V-pp',
            affirmative:
              'Your wingman could have caught the arresting wire earlier with a shallower approach.',
            negative:
              'Without quick triage, severe dehydration might have grounded the pilot all week.',
            question:
              'Could the deck team have cleared the catapult lane before the squall reached us?',
            shortAnswer: 'Maybe, but visibility dropped too fast.',
            explanationZh:
              'could have + V-pp 表達過去「本來有能力或機會做到的事（但未實現）」；might have + V-pp 則強調「原本可能發生的結果」。',
            pitfallZh:
              '區別語氣：should have 強調「責任與對錯」，could have 強調「能力與選項」；ECL 常在選項中互換這兩者測驗語意。',
          },
        ],
      },
      {
        id: 'b16-l2',
        lessonNumber: 2,
        titleEn: 'Past Modals of Deduction',
        titleZh: '對過去事件的邏輯推測：must have / can’t have',
        focusZh:
          '根據現場證據推論過去發生的原因，區分高度確定（must have）、不可能（can’t/couldn’t have）與不確定（may/might have）。',
        objectivesEn: [
          'Express near-certain past conclusions using must have + V-pp.',
          'Rule out impossible past causes using can’t have or couldn’t have + V-pp.',
          'Use may/might have + V-pp when deck evidence remains inconclusive.',
        ],
        patterns: [
          {
            id: 'b16-l2-p1',
            titleEn: 'Strong Past Certainty: must have + V-pp',
            titleZh: '高度確定推測：must have + V-pp',
            tenseTag: 'Past Deduction (must have)',
            formula: 'S + must have + V-pp',
            affirmative:
              'The catapult crew must have paused launches because the deck lights turned red.',
            negative:
              'The launch could not have cleared the bow before the deck officer gave the green flare.',
            question:
              'How exhausted must the watch team have felt after twelve hours on station?',
            shortAnswer: 'They must have been completely drained.',
            explanationZh:
              '看到明確跡象而得出約 90%–95% 肯定的過去推測時，用 must have + V-pp（當時一定……）。',
            pitfallZh:
              'ALCPT 經典考點：表示「當時一定不是……」的否定推測不能用 must not have，必須使用 couldn’t have 或 can’t have。',
          },
          {
            id: 'b16-l2-p2',
            titleEn: 'Impossibility & Low Certainty: couldn’t / may have + V-pp',
            titleZh: '否定推測與可能推測：couldn’t / may have',
            tenseTag: 'Past Deduction (Negative/May)',
            formula: 'S + couldn’t/can’t have + V-pp | S + may/might have + V-pp',
            affirmative:
              'The helmet bump may have bruised his temple, though X-rays show no concussion.',
            negative:
              'He couldn’t have missed the pre-flight checklist; his signature is on line four.',
            question:
              'Could the altimeter lag have been caused by rapid cabin pressure changes?',
            shortAnswer: 'Yes, it may have been.',
            explanationZh:
              'couldn’t/can’t have + V-pp 表示「絕對不可能發生過」；may/might/could have + V-pp 表示「也許曾經發生（約 30%–50% 把握）」。',
            pitfallZh:
              '注意 past modal 後面一律接過去分詞（V-pp），不可接過去式或原形動詞（錯誤：He couldn’t have forget；正確：He couldn’t have forgotten）。',
          },
        ],
      },
      {
        id: 'b16-l3',
        lessonNumber: 3,
        titleEn: 'Strong Advice & Warnings',
        titleZh: '強烈勸告與安全警告：had better (not)',
        focusZh:
          '區分一般建議（should）與附帶後果的緊急警告（had better），正確處理縮寫 ’d better 與否定詞 not 的位置。',
        objectivesEn: [
          'Distinguish urgent warnings with had better from general advice with should.',
          'Form negative warnings accurately as had better not + base verb.',
          'Recognize ’d better versus ’d rather reductions in rapid military speech.',
        ],
        patterns: [
          {
            id: 'b16-l3-p1',
            titleEn: 'Urgent Warning: had better + V',
            titleZh: '緊急勸告：had better + 原形動詞',
            tenseTag: 'Strong Advice (had better)',
            formula: 'S + had better (’d better) + V',
            affirmative:
              'You had better report that dizziness to the flight surgeon before evening ops.',
            negative:
              'You had better not ignore recurring headaches after a rough landing.',
            question:
              'Hadn’t the crew better inspect the arresting wire right after the hard trap?',
            shortAnswer: 'Yes, they’d better check it immediately.',
            explanationZh:
              'had better 雖含 had，但語意指向「現在或未來」，語氣比 should 強烈許多，隱含「最好現在就照做，否則會有不良後果」。口語常縮寫成 You’d better / He’d better。',
            pitfallZh:
              '不可誤加 to 或改用過去式動詞（錯誤：You had better to go / You had better went；正確：You had better go）。',
          },
          {
            id: 'b16-l3-p2',
            titleEn: 'Negative Warning: had better not + V',
            titleZh: '否定警告：had better not + 原形動詞',
            tenseTag: 'Negative Warning',
            formula: 'S + had better (’d better) + not + V',
            affirmative:
              'A fatigued pilot had better not launch without an extra hour of recovery.',
            negative:
              'Maintenance crews had better not leave loose tools anywhere near the flight deck intake.',
            question:
              'We’d better not skip the post-sortie debrief even if everyone is tired, right?',
            shortAnswer: 'Definitely not—we’ll keep it concise.',
            explanationZh:
              'had better 的否定形固定將 not 放在 better 之後、原形動詞之前：had better not + V。',
            pitfallZh:
              '聽力必辨：縮寫 ’d 在 ’d better 後接原形，在 ’d rather 後也接原形，但 ’d 在 ’d finished 後則是 had + V-pp。務必聽清楚後接詞彙。',
          },
        ],
      },
      {
        id: 'b16-l4',
        lessonNumber: 4,
        titleEn: 'Preferences in Command & Aviation',
        titleZh: '領導與任務偏好表達：would rather 雙句型',
        focusZh:
          '精熟同一主詞偏好（would rather + V than + V）與不同主詞偏好（would rather + 主詞 + 過去式），優雅表達決策立場。',
        objectivesEn: [
          'Express same-subject preferences accurately with would rather + V than + V.',
          'Apply past simple verbs after would rather when stating a preference for someone else’s action.',
          'Contrast would rather with prefer to avoid mixing to-infinitives and than.',
        ],
        patterns: [
          {
            id: 'b16-l4-p1',
            titleEn: 'Same-Subject Preference: would rather + V (than + V)',
            titleZh: '同主詞偏好：would rather + V than + V',
            tenseTag: 'Preference (would rather)',
            formula: 'S + would rather (not) + V1 + than + V2',
            affirmative:
              'I would rather mentor junior aviators privately than embarrass them in group debriefs.',
            negative:
              'The commander would rather not reschedule the sortie unless crosswinds exceed limits.',
            question:
              'Would you rather lead the morning brief or take notes for the squadron log?',
            shortAnswer: 'I’d rather lead the brief.',
            explanationZh:
              '同主詞時，would rather 與 than 後方皆接「原形動詞」（不加 to）；否定形為 would rather not + V。',
            pitfallZh:
              '常見混用錯誤：would rather to stay（錯誤，多餘 to）或 would rather stay instead of leaving（應該用 than leave）。',
          },
          {
            id: 'b16-l4-p2',
            titleEn: 'Different-Subject Preference: would rather + S + V2',
            titleZh: '不同主詞偏好：would rather + 主詞 + 過去式',
            tenseTag: 'Preference (Subjunctive)',
            formula: 'S1 + would rather + S2 + V2 / didn’t + V (present/future preference)',
            affirmative:
              'I’d rather you led the leadership segment during tomorrow’s safety stand-down.',
            negative:
              'The flight surgeon would rather the copilot didn’t fly until tomorrow afternoon.',
            question:
              'Would you rather the deck crew delayed the next launch by ten minutes?',
            shortAnswer: 'Yes, I’d rather they took their time.',
            explanationZh:
              '當「我希望別人做／不做某事」時，would rather 後面接完整子句，且該子句動詞雖表現在或未來，仍須使用「過去簡單式（或 didn’t + V / were）」，與 wish 規則類似。',
            pitfallZh:
              'ALCPT 高階文法題最愛考：I’d rather you don’t go（錯誤）必須改成 I’d rather you didn’t go；I’d rather he stays（錯誤）必須改成 I’d rather he stayed。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b16-v13',
        bookId: 16,
        lessonNumber: 1,
        word: 'debrief',
        pos: 'v. / n.',
        ipa: '/diˈbrif/',
        meaningZh: '任務後檢討；聽取回報',
        definitionEn: 'To question personnel after a mission or hold a structured post-mission review.',
        category: 'Operations & Routine',
        collocations: ['post-sortie debrief', 'debrief the flight crew'],
        exampleEn: 'Every aircrew gathers immediately after landing to debrief tactics and safety issues.',
        exampleZh: '每位機組員落地後會立刻集合，針對戰術與飛安問題進行任務檢討。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v14',
        bookId: 16,
        lessonNumber: 1,
        word: 'mentor',
        pos: 'v. / n.',
        ipa: '/ˈmɛntɔr/',
        meaningZh: '指導；培育；導師',
        definitionEn: 'To guide and advise a less experienced officer or colleague in professional growth.',
        category: 'Ranks & Personnel',
        collocations: ['mentor junior officers', 'trusted mentor'],
        exampleEn: 'Senior division officers should actively mentor newly commissioned ensigns.',
        exampleZh: '資深分隊長應該主動指導剛任官的少尉。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v15',
        bookId: 16,
        lessonNumber: 2,
        word: 'dehydration',
        pos: 'n.',
        ipa: '/ˌdihaɪˈdreɪʃən/',
        meaningZh: '脫水',
        definitionEn: 'A dangerous loss of body fluids that impairs focus and physical performance.',
        category: 'Medical & Fitness',
        collocations: ['prevent dehydration', 'mild dehydration'],
        exampleEn: 'Heat on the steel flight deck can cause rapid dehydration if crews skip water breaks.',
        exampleZh: '如果人員跳過補水休息，鋼製飛行甲板的高溫很快就會引起脫水。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v16',
        bookId: 16,
        lessonNumber: 2,
        word: 'concussion',
        pos: 'n.',
        ipa: '/kənˈkʌʃən/',
        meaningZh: '腦震盪',
        definitionEn: 'A temporary brain injury caused by a blow or jolt to the head.',
        category: 'Medical & Fitness',
        collocations: ['suffer a concussion', 'rule out a concussion'],
        exampleEn: 'The corpsman checked the sailor’s pupils and memory to rule out a concussion.',
        exampleZh: '醫護兵檢查該名水兵的瞳孔與記憶力，以排除腦震盪的可能性。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v17',
        bookId: 16,
        lessonNumber: 3,
        word: 'pre-flight',
        pos: 'adj.',
        ipa: '/ˌpri ˈflaɪt/',
        meaningZh: '起飛前的',
        definitionEn: 'Occurring before an aircraft takes off, especially safety and systems checks.',
        category: 'Operations & Routine',
        collocations: ['pre-flight inspection', 'pre-flight checklist'],
        exampleEn: 'No aircraft may taxi until the pilot completes every item on the pre-flight checklist.',
        exampleZh: '在飛行員完成起飛前檢查表的每個項目之前，任何航空器都不得滑行。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v18',
        bookId: 16,
        lessonNumber: 3,
        word: 'catapult',
        pos: 'n.',
        ipa: '/ˈkætəˌpʌlt/',
        meaningZh: '彈射器（航艦起飛裝置）',
        definitionEn: 'A deck-mounted mechanical device that accelerates naval aircraft to launch speed.',
        category: 'Naval & Maritime',
        collocations: ['steam catapult', 'catapult crew'],
        exampleEn: 'The catapult crew verified steam pressure before signaling the next fighter forward.',
        exampleZh: '彈射器小組確認蒸汽壓力後，才示意下一架戰機滑行就位。',
        isNavySpecial: true,
      },
      {
        id: 'b16-v19',
        bookId: 16,
        lessonNumber: 4,
        word: 'arresting wire',
        pos: 'n.',
        ipa: '/əˈrɛstɪŋ ˈwaɪər/',
        meaningZh: '攔截索；阻攔鋼纜',
        definitionEn: 'A heavy steel cable stretched across a carrier deck to catch landing aircraft.',
        category: 'Naval & Maritime',
        collocations: ['catch the arresting wire', 'inspect the arresting wire'],
        exampleEn: 'Deck crew inspected the arresting wire after every tenth recovery for fraying.',
        exampleZh: '甲板人員每回收十架次航空器後便檢查攔截索是否有磨損斷股。',
        isNavySpecial: true,
      },
      {
        id: 'b16-v20',
        bookId: 16,
        lessonNumber: 4,
        word: 'wingman',
        pos: 'n.',
        ipa: '/ˈwɪŋmən/',
        meaningZh: '僚機飛行員；支援搭檔',
        definitionEn: 'A pilot flying behind and slightly to the side of a flight leader to provide support.',
        category: 'Ranks & Personnel',
        collocations: ['reliable wingman', 'signal your wingman'],
        exampleEn: 'His wingman maintained tight visual contact while descending through the overcast layer.',
        exampleZh: '穿越厚重雲層下降時，他的僚機始終保持緊密的目視接觸。',
        isNavySpecial: true,
      },
    ],
  },
  {
    bookId: 17,
    dialogueTitle: 'Dry-Dock Overhaul Walkthrough & Watch Handover',
    dialogueSettingZh:
      '情境：乾塢船台旁與輪機控制室外，美國海軍輪機士官長 EMCS Dawson 與台灣海軍少尉 ENS Yang 進行大修進度查核與交接班（handover）確認。',
    dialogue: [
      {
        speaker: 'EMCS Dawson',
        roleZh: '美軍輪機士官長',
        lineEn:
          'The shipyard contractors finished the propeller shaft welding last night, didn’t they?',
        lineZh:
          '船廠承包商昨晚完成螺旋槳軸的焊接工程了，不是嗎？',
      },
      {
        speaker: 'ENS Yang',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Yes, they did, though I’m wondering if they already had the keel inspected for corrosion.',
        lineZh:
          '是的，他們完成了。不過我想知道他們是否已經請人檢查過龍骨的鏽蝕情況了。',
      },
      {
        speaker: 'EMCS Dawson',
        roleZh: '美軍輪機士官長',
        lineEn:
          'They got it checked at 0600 this morning. Could you tell me where the signed discrepancy logbook is stored?',
        lineZh:
          '他們今天早上六點就請人檢查完了。你能告訴我已簽核的缺失紀錄簿放在哪裡嗎？',
      },
      {
        speaker: 'ENS Yang',
        roleZh: '台灣海軍少尉',
        lineEn:
          'It’s on the engineering desk inside the dry-dock trailer. That overnight shift was exhausting, wasn’t it?',
        lineZh:
          '放在乾塢工程貨櫃的輪機辦公桌上。昨晚的夜班真的讓人筋疲力竭，對吧？',
      },
      {
        speaker: 'EMCS Dawson',
        roleZh: '美軍輪機士官長',
        lineEn:
          'It sure was. A couple of new watchstanders looked overwhelmed during the midnight handover.',
        lineZh:
          '確實如此。有兩位新進值更員在午夜交接班時看起來手忙腳亂、壓力很大。',
      },
      {
        speaker: 'ENS Yang',
        roleZh: '台灣海軍少尉',
        lineEn:
          'I’ll have the leading petty officer walk them through the calibration checklist before noon.',
        lineZh:
          '我會請首席士官在中午前帶他們再順一次校準檢查表。',
      },
      {
        speaker: 'EMCS Dawson',
        roleZh: '美軍輪機士官長',
        lineEn:
          'Great idea. Also, let’s get the hull repainting scheduled as soon as the humidity drops, shall we?',
        lineZh:
          '好主意。另外，等濕度一下降我們就安排船體重新上漆，好嗎？',
      },
      {
        speaker: 'ENS Yang',
        roleZh: '台灣海軍少尉',
        lineEn:
          'Sounds good, Senior Chief. I’ll verify the exact start window with the dockmaster right now.',
        lineZh:
          '沒問題，士官長。我現在就去向船塢長確認確切的開工時段。',
      },
    ],
    lessons: [
      {
        id: 'b17-l1',
        lessonNumber: 1,
        titleEn: 'Tag Questions for Verification',
        titleZh: '附加問句：交接查核與特殊變化',
        focusZh:
          '在值更交接與大修驗收時正確使用肯定／否定相反的附加問句，並掌握 I am、祈使句與 Let’s 的特殊附加尾巴。',
        objectivesEn: [
          'Match tag question polarity and auxiliary verbs accurately across tenses.',
          'Form special tags for I am, imperatives, and Let’s suggestions correctly.',
          'Use rising vs. falling intonation mentally to distinguish genuine checks from confirmation.',
        ],
        patterns: [
          {
            id: 'b17-l1-p1',
            titleEn: 'Standard Tag Questions: Polarity & Auxiliaries',
            titleZh: '標準附加問句：正負相反與助動詞對齊',
            tenseTag: 'Tag Questions',
            formula: 'Positive statement, neg aux + pronoun? | Negative statement, pos aux + pronoun?',
            affirmative:
              'The welders calibrated the torque wrench before sealing the bulkhead, didn’t they?',
            negative:
              'The keel inspection hasn’t turned up any severe corrosion yet, has it?',
            question:
              'The sonar dome looks completely aligned after overhaul, doesn’t it?',
            shortAnswer: 'Yes, it does. / No, it doesn’t.',
            explanationZh:
              '附加問句核心口訣為「前肯後否、前否後肯」，主詞一律改寫成「代名詞」，且動詞時態必須與主句一致（一般動詞用 do/does/did，be 動詞與助動詞照抄）。',
            pitfallZh:
              '遇含有否定意涵副詞（如 never、hardly、seldom、rarely）的句子，前句視為否定，因此附加問句要用肯定形（例如 He rarely skips a logbook entry, does he?）。',
          },
          {
            id: 'b17-l1-p2',
            titleEn: 'Special Tags: I’m, Let’s & Imperatives',
            titleZh: '特殊附加問句：I’m / Let’s / 祈使句',
            tenseTag: 'Special Tag Questions',
            formula: 'I am ..., aren’t I? | Let’s ..., shall we? | Imperative ..., will you?',
            affirmative:
              'Let’s verify the hull coating logbook before the dockmaster arrives, shall we?',
            negative:
              'Don’t close the watertight valve before signing the handover sheet, will you?',
            question:
              'I’m responsible for checking the propeller clearance tonight, aren’t I?',
            shortAnswer: 'Yes, you are.',
            explanationZh:
              '三種必背特例：I am ... 接 aren’t I?；Let’s ...（我們一起……）接 shall we?；肯定或否定祈使句通常接 will you?（禮貌邀請或叮嚀）。',
            pitfallZh:
              'ALCPT 常以 I am ..., amn’t I? 或 Let’s ..., don’t we? 作為誘答選項，務必一眼識破並選出 aren’t I? 與 shall we?。',
          },
        ],
      },
      {
        id: 'b17-l2',
        lessonNumber: 2,
        titleEn: 'Embedded Questions & Indirect Speech',
        titleZh: '間接嵌入問句：直述句語序規則',
        focusZh:
          '將直接問句優雅地嵌入 Could you tell me / I wonder / Do you know 之後，確保語序恢復成「主詞＋動詞」。',
        objectivesEn: [
          'Embed Wh- questions accurately using statement word order without do/does/did.',
          'Embed yes/no questions with if or whether and correct verb agreement.',
          'Maintain polite military inquiry phrasing when speaking with contractors or seniors.',
        ],
        patterns: [
          {
            id: 'b17-l2-p1',
            titleEn: 'Wh- Embedded Questions: Statement Order',
            titleZh: 'Wh- 間接疑問句：直述句語序',
            tenseTag: 'Embedded Question (Wh-)',
            formula: 'Intro phrase + Wh- word + S + V (NO aux inversion)',
            affirmative:
              'Could you tell me where the signed discrepancy logbook is stored?',
            negative:
              'I’m not sure why the shipyard delayed the propeller welding test.',
            question:
              'Do you know when the dockmaster plans to flood the dry dock?',
            shortAnswer: 'No, I don’t know the exact hour yet.',
            explanationZh:
              '嵌入問句（如 Could you tell me ...、I wonder ...、Please explain ...）後方必須恢復「直述句語序（主詞在前、動詞在後）」，同時移除多餘的 do/does/did 並還原動詞時態變化。',
            pitfallZh:
              '最常犯的語序錯誤：Could you tell me where is the logbook?（錯誤，不可倒裝）；正確應為 where the logbook is。',
          },
          {
            id: 'b17-l2-p2',
            titleEn: 'Yes/No Embedded Questions: if / whether',
            titleZh: 'Yes/No 間接疑問句：使用 if 或 whether',
            tenseTag: 'Embedded Question (if/whether)',
            formula: 'Intro phrase + if / whether + S + V (+ or not)',
            affirmative:
              'I’m wondering whether the contractors already inspected the keel for corrosion.',
            negative:
              'The chief didn’t say if the midnight handover was pushed back or not.',
            question:
              'Can you confirm whether the mandatory pressure test passed this morning?',
            shortAnswer: 'Yes, it passed with zero leaks.',
            explanationZh:
              '一般是非問句改成嵌入問句時，前面要補上連接詞 if 或 whether（是否），後面同樣維持「主詞＋動詞」的直述語序。若直接接 or not，只能用 whether or not。',
            pitfallZh:
              '切勿誤用 that 取代 if/whether 表達「是否」（錯誤：I don’t know that he signed the log；正確：if / whether he signed the log）。',
          },
        ],
      },
      {
        id: 'b17-l3',
        lessonNumber: 3,
        titleEn: 'Participial Adjectives (-ing vs. -ed)',
        titleZh: '分詞形容詞精析：-ing（令人）vs. -ed（感到）',
        focusZh:
          '精準區分描述環境與任務性質的現在分詞（exhausting、grueling）以及描述人員心理感受的過去分詞（overwhelmed、exhausted）。',
        objectivesEn: [
          'Use -ing adjectives to describe causes, shifts, manuals, and shipyard conditions.',
          'Use -ed adjectives to describe watchstanders’ emotional and mental reactions.',
          'Avoid misusing -ing adjectives for personal feelings in briefings and exams.',
        ],
        patterns: [
          {
            id: 'b17-l3-p1',
            titleEn: '-ing Adjectives: Describing Causes & Events',
            titleZh: '現在分詞形容詞：描述令人產生感受的事物',
            tenseTag: 'Participial Adj (-ing)',
            formula: 'Thing / Event / Person (as source) + be/V + V-ing adj',
            affirmative:
              'The overnight welding shift inside the dry dock was truly exhausting.',
            negative:
              'Unclear handover diagrams are confusing for newly assigned watchstanders.',
            question:
              'Did you find the mandatory keel safety module surprising or routine?',
            shortAnswer: 'It was surprisingly thorough.',
            explanationZh:
              '字尾 -ing 的分詞形容詞（如 exhausting、confusing、grueling、overwhelming）具有主動「令人感到……」之意，多用來修飾「造成情緒或疲勞的來源（班次、手冊、程序、事件）」。',
            pitfallZh:
              '若想說「這場簡報很無聊」，要用 The briefing was boring，而不是 bored；只有人「覺得」無聊才用 bored。',
          },
          {
            id: 'b17-l3-p2',
            titleEn: '-ed Adjectives: Describing Human Feelings',
            titleZh: '過去分詞形容詞：描述人的主觀感受',
            tenseTag: 'Participial Adj (-ed)',
            formula: 'Person + be/feel/look/seem + V-ed adj (+ prep)',
            affirmative:
              'Two junior watchstanders looked overwhelmed during the midnight handover.',
            negative:
              'After reviewing the checklist twice, the crew felt relaxed and confident.',
            question:
              'Were the inspectors surprised by the early corrosion along the lower keel?',
            shortAnswer: 'Yes, they were surprised and ordered immediate sanding.',
            explanationZh:
              '字尾 -ed 的分詞形容詞（如 exhausted、confused、overwhelmed、disoriented）具有被動「感到……」之意，幾乎皆用來修飾人或有情感的對象，常搭配特定介系詞（interested in、worried about、confused by）。',
            pitfallZh:
              '常見錯配：I am exhausting（變成「我令人筋疲力竭」），正確表達「我累壞了」必須說 I am exhausted。',
          },
        ],
      },
      {
        id: 'b17-l4',
        lessonNumber: 4,
        titleEn: 'Causative Verbs (Active & Passive)',
        titleZh: '使役動詞：主動指派與被動委外修繕',
        focusZh:
          '運用 have/make/let/get 指派部屬執行任務，並以 have/get + 物 + V-pp 精準敘述委託船廠執行的保養工程。',
        objectivesEn: [
          'Differentiate active causative verb patterns (have/make/let + O + V vs. get + O + to V).',
          'Apply passive causatives (have/get + object + V-pp) for dry-dock and contractor work.',
          'Use causative forms clearly when delegating watch handover tasks.',
        ],
        patterns: [
          {
            id: 'b17-l4-p1',
            titleEn: 'Active Causatives: have / make / let / get + person',
            titleZh: '主動使役動詞：指派／強制／允許／說服',
            tenseTag: 'Causative (Active)',
            formula: 'have/make/let + person + V | get + person + to V',
            affirmative:
              'I will have the leading petty officer review the calibration checklist with the recruits.',
            negative:
              'The safety officer won’t let contractors enter the tank without fresh air testing.',
            question:
              'How did you get the busy shipyard supervisor to prioritize our propeller check?',
            shortAnswer: 'I showed him the operational deadline.',
            explanationZh:
              '主動使役句重點在於後接動詞形式：have（指派）、make（要求強制）、let（允許）後接「原形動詞」；唯獨 get（說服／設法請人）必須接「to + 原形動詞」。',
            pitfallZh:
              'ALCPT 高頻對比：不可把 get 接成原形（錯誤：I got him check the valve；正確：I got him to check the valve），也不可在 have/make/let 主動句多加 to。',
          },
          {
            id: 'b17-l4-p2',
            titleEn: 'Passive Causatives: have / get + object + V-pp',
            titleZh: '被動使役動詞：委外或請人處理事物',
            tenseTag: 'Causative (Passive)',
            formula: 'S + have/get + object + V-pp (+ by agent)',
            affirmative:
              'We are going to have the entire hull repainted once the humidity drops.',
            negative:
              'The crew hasn’t gotten the sonar dome pressure-tested yet.',
            question:
              'Where did the engineering officer get the rusted keel plates welded?',
            shortAnswer: 'He got them welded in Dry Dock 3.',
            explanationZh:
              '當焦點是「請別人把某個東西修好／完成」，而不是自己動手做時，使用「have/get + 受詞（物）+ 過去分詞（V-pp）」。兩者在被動使役中完全同義，get 較口語。',
            pitfallZh:
              '務必確認受詞是「被處理的事物」而非人，且後方一定要用過去分詞（錯誤：have the hull repaint；正確：have the hull repainted）。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b17-v13',
        bookId: 17,
        lessonNumber: 1,
        word: 'handover',
        pos: 'n.',
        ipa: '/ˈhændˌoʊvər/',
        meaningZh: '交接；換班移交',
        definitionEn: 'The formal transfer of watch duties, status, and responsibility to the relief team.',
        category: 'Operations & Routine',
        collocations: ['watch handover', 'smooth handover'],
        exampleEn: 'Every outgoing watch officer must conduct a thorough face-to-face handover.',
        exampleZh: '每位卸任值更官都必須進行徹底且當面的交接工作。',
        isNavySpecial: true,
      },
      {
        id: 'b17-v14',
        bookId: 17,
        lessonNumber: 1,
        word: 'logbook',
        pos: 'n.',
        ipa: '/ˈlɔɡˌbʊk/',
        meaningZh: '日誌簿；值更／維修紀錄簿',
        definitionEn: 'An official bound record of ship events, inspections, watch turnovers, or maintenance.',
        category: 'Operations & Routine',
        collocations: ['engineering logbook', 'sign the logbook'],
        exampleEn: 'Record every pressure fluctuation clearly in the central engineering logbook.',
        exampleZh: '請將每一次壓力波動都清楚記錄在中央輪機紀錄簿內。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v15',
        bookId: 17,
        lessonNumber: 2,
        word: 'welding',
        pos: 'n.',
        ipa: '/ˈwɛldɪŋ/',
        meaningZh: '焊接工程',
        definitionEn: 'The process of joining metal parts permanently using intense heat.',
        category: 'Maintenance & Tech',
        collocations: ['underwater welding', 'welding inspection'],
        exampleEn: 'Hot-work permits are mandatory before any welding begins near fuel tanks.',
        exampleZh: '在油艙附近進行任何焊接工程前，都必須取得動火作業許可證。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v16',
        bookId: 17,
        lessonNumber: 2,
        word: 'propeller',
        pos: 'n.',
        ipa: '/prəˈpɛlər/',
        meaningZh: '螺旋槳；推進器',
        definitionEn: 'A rotating set of blades that drives a ship through water or an aircraft through air.',
        category: 'Naval & Maritime',
        collocations: ['propeller shaft', 'twin propeller'],
        exampleEn: 'Divers cleared a tangled fishing net from the port propeller before sea trials.',
        exampleZh: '潛水員在海試前清除了纏繞在左舷螺旋槳上的漁網。',
        isNavySpecial: true,
      },
      {
        id: 'b17-v17',
        bookId: 17,
        lessonNumber: 3,
        word: 'corrosion',
        pos: 'n.',
        ipa: '/kəˈroʊʒən/',
        meaningZh: '鏽蝕；腐蝕',
        definitionEn: 'The gradual destruction of metal caused by chemical reactions with seawater or air.',
        category: 'Maintenance & Tech',
        collocations: ['saltwater corrosion', 'prevent corrosion'],
        exampleEn: 'Routine hull coatings protect submerged steel plates from rapid saltwater corrosion.',
        exampleZh: '定期船體塗裝能保護浸水鋼板免於遭受快速的海水腐蝕。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v18',
        bookId: 17,
        lessonNumber: 3,
        word: 'keel',
        pos: 'n.',
        ipa: '/kil/',
        meaningZh: '龍骨（船底中線主結構）',
        definitionEn: 'The central longitudinal structural beam along the very bottom of a ship.',
        category: 'Naval & Maritime',
        collocations: ['lay the keel', 'inspect the keel'],
        exampleEn: 'Dry-docking gives shipyard engineers direct access to examine the keel and hull welds.',
        exampleZh: '入塢大修讓船廠工程師得以直接檢查龍骨與船殼焊道。',
        isNavySpecial: true,
      },
      {
        id: 'b17-v19',
        bookId: 17,
        lessonNumber: 4,
        word: 'exhausting',
        pos: 'adj.',
        ipa: '/ɪɡˈzɔstɪŋ/',
        meaningZh: '令人筋疲力竭的',
        definitionEn: 'Draining almost all physical or mental energy.',
        category: 'Medical & Fitness',
        collocations: ['exhausting shift', 'exhausting overhaul'],
        exampleEn: 'Monitoring ballast pumps during an exhausting twelve-hour watch demands discipline.',
        exampleZh: '在令人筋疲力竭的十二小時值更期間監看壓載泵需要高度紀律。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v20',
        bookId: 17,
        lessonNumber: 4,
        word: 'overwhelmed',
        pos: 'adj.',
        ipa: '/ˌoʊvərˈwɛlmd/',
        meaningZh: '感到不堪重負的；手忙腳亂的',
        definitionEn: 'Feeling buried or mentally overloaded by too many tasks or pressures at once.',
        category: 'Medical & Fitness',
        collocations: ['feel overwhelmed', 'overwhelmed by paperwork'],
        exampleEn: 'New watchstanders sometimes feel overwhelmed until they memorize the emergency matrix.',
        exampleZh: '新進值更員在熟記緊急應變表之前，有時會感到手忙腳亂。',
        isNavySpecial: false,
      },
    ],
  },
  {
    bookId: 18,
    dialogueTitle: 'Multinational Bridge Simulator & Joint Interoperability Drill',
    dialogueSettingZh:
      '情境：多國聯合戰術訓練中心駕駛台模擬器內，美國海軍戰術教官 CDR Morales 與台灣海軍上尉 LT Wu 在跨國護航演練前確認航向操艦指令與協同通信標準。',
    dialogue: [
      {
        speaker: 'CDR Morales',
        roleZh: '美軍戰術教官中校',
        lineEn:
          'Welcome back to the bridge simulator, Lieutenant. It is essential for every multinational watch team to synchronize radio protocol before crossing the channel.',
        lineZh:
          '歡迎回到駕駛台模擬器，上尉。每個多國聯訓值更小組在穿越海峽前，都必須同步無線電通信規約，這一點至關重要。',
      },
      {
        speaker: 'LT Wu',
        roleZh: '台灣海軍上尉',
        lineEn:
          'Agreed, sir. Getting used to rapid coalition voice calls takes practice, especially when visibility drops inside the simulator.',
        lineZh:
          '長官我同意。適應快速的多國聯軍無線電呼叫需要練習，特別是在模擬器能見度驟降的時候。',
      },
      {
        speaker: 'CDR Morales',
        roleZh: '美軍戰術教官中校',
        lineEn:
          'It takes time to acclimate, so don’t hesitate to confirm any ambiguous bearing. Neither the conning officer nor the helm wants guesswork.',
        lineZh:
          '適應需要時間，所以遇到任何模稜兩可的方位角千萬別猶豫直接複誦確認。操艦值更官跟舵手都不想靠猜的。',
      },
      {
        speaker: 'LT Wu',
        roleZh: '台灣海軍上尉',
        lineEn:
          'Yes, sir. I’m used to hearing metric distances back home, so converting yards mentally helps avoid miscommunication.',
        lineZh:
          '是，長官。我以前習慣聽公制距離，所以在腦中即時換算碼數有助於避免溝通誤差。',
      },
      {
        speaker: 'CDR Morales',
        roleZh: '美軍戰術教官中校',
        lineEn:
          'Good habit. Our liaison officer recommends both monitoring the tactical net and logging every course change cleanly.',
        lineZh:
          '好習慣。我們的聯絡官建議不僅要監聽戰術頻道，也要把每一次航向變更清楚登錄。',
      },
      {
        speaker: 'LT Wu',
        roleZh: '台灣海軍上尉',
        lineEn:
          'Understood. Should we avoid changing speed abruptly until the escort frigate acknowledges?',
        lineZh:
          '收到。我們是不是應該避免在護衛艦複誦確認前突然改變航速？',
      },
      {
        speaker: 'CDR Morales',
        roleZh: '美軍戰術教官中校',
        lineEn:
          'Exactly. Not only does abrupt maneuvering confuse the coalition screen, but it also tests the bridge watch’s clearance margins.',
        lineZh:
          '完全正確。突然的機動動作不僅會混淆聯軍護衛網，也會考驗駕駛台值更人員的安全距離裕度。',
      },
      {
        speaker: 'LT Wu',
        roleZh: '台灣海軍上尉',
        lineEn:
          'Copy that. The crew is ready to take the helm whenever you start the scenario.',
        lineZh:
          '收到。只要您一啟動模擬想定，我們全體組員就準備好接手操舵了。',
      },
    ],
    lessons: [
      {
        id: 'b18-l1',
        lessonNumber: 1,
        titleEn: 'Anticipatory It & Infinitive Subjects',
        titleZh: '虛主詞 It 句型：評估重要性與耗時',
        focusZh:
          '熟練使用 It is + 形容詞 + (for sb) + to V 與 It takes + 時間 + to V，在聯訓簡報中流暢表達必要條件與訓練耗時。',
        objectivesEn: [
          'Construct formal evaluations using It is + adjective + (for someone) + to-infinitive.',
          'State required training durations accurately with It takes + time + (for someone) + to V.',
          'Avoid placing bare verbs or redundant pronoun subjects in anticipatory It clauses.',
        ],
        patterns: [
          {
            id: 'b18-l1-p1',
            titleEn: 'Evaluation Pattern: It is + adj + (for sb) + to V',
            titleZh: '虛主詞評估句：It is + adj + (for sb) + to V',
            tenseTag: 'Anticipatory It (Adj)',
            formula: 'It + be + adj (+ for/of someone) + to + V',
            affirmative:
              'It is essential for every multinational crew to synchronize radio protocol before sailing.',
            negative:
              'It isn’t safe to alter course near a shoal without confirming the updated bearing.',
            question:
              'Is it difficult for exchange officers to operate the new bridge simulator?',
            shortAnswer: 'Not after the first two orientation sessions.',
            explanationZh:
              '為了避免頭重腳輕，英文常用虛主詞 It 置於句首，把真正主詞「to + V」移到句尾。描述事物特性用 for + 人；若形容詞評估的是「人的品格」（如 kind、careless、wise），則改用 of + 人。',
            pitfallZh:
              '常見錯誤：It is essential to every officer follow protocol（錯誤）；正確應為 for every officer to follow protocol。',
          },
          {
            id: 'b18-l1-p2',
            titleEn: 'Duration Pattern: It takes + time + to V',
            titleZh: '耗時虛主詞句：It takes + 時間 + (for sb) + to V',
            tenseTag: 'Anticipatory It (Time)',
            formula: 'It + take(s)/took/will take (+ sb) + time + to + V',
            affirmative:
              'It takes several weeks to acclimate to high-tempo coalition voice procedures.',
            negative:
              'It didn’t take long for the conning officer to master the helm commands.',
            question:
              'How long will it take the liaison team to finalize the joint exercise plan?',
            shortAnswer: 'It will take about forty-eight hours.',
            explanationZh:
              '表示「做某件事需要花費多少時間」時，固定搭配 It takes/took + 時間 + to V（而非主詞人搭配 takes）。若主詞是人，動詞要用 spend（spend + time + V-ing）。',
            pitfallZh:
              'ALCPT 必考對比：I took two hours to finish（錯誤，人不能當 take 的主詞）；應寫成 It took me two hours to finish 或 I spent two hours finishing。',
          },
        ],
      },
      {
        id: 'b18-l2',
        lessonNumber: 2,
        titleEn: 'Gerunds vs. Infinitives',
        titleZh: '動名詞（V-ing）與不定詞（to V）精準辨析',
        focusZh:
          '掌握動名詞作主詞與介系詞受詞的鐵律，並熟記常見高頻動詞後方接 V-ing 還是 to V 及語意轉換差異。',
        objectivesEn: [
          'Use gerunds accurately as sentence subjects and objects of prepositions.',
          'Distinguish verbs requiring gerunds (avoid, suggest, finish) from those requiring infinitives (decide, plan, agree).',
          'Recognize meaning shifts with remember, stop, and forget when followed by V-ing vs. to V.',
        ],
        patterns: [
          {
            id: 'b18-l2-p1',
            titleEn: 'Gerunds as Subjects & After Prepositions',
            titleZh: '動名詞作主詞與介系詞受詞',
            tenseTag: 'Gerund (V-ing)',
            formula: 'V-ing (singular V) | Prep (in/on/at/by/before/without) + V-ing',
            affirmative:
              'Converting yards to meters mentally prevents confusion during rapid bearing calls.',
            negative:
              'Do not issue a new helm command without verifying clearance from the officer of the deck.',
            question:
              'How did the liaison improve interoperability? — By standardizing tactical glossaries.',
            shortAnswer: 'Consistent practice really pays off.',
            explanationZh:
              '動名詞（V-ing）當整個句子主詞時一律視為「單數」，搭配單數動詞（is / prevents / helps）。任何介系詞（of、in、by、without、before、after、instead of）後接動詞時，一律改為 V-ing。',
            pitfallZh:
              '高頻陷阱：介系詞 to（如 look forward to、be committed to、object to）後面同樣必須接 V-ing，不可看到 to 就直覺填原形動詞。',
          },
          {
            id: 'b18-l2-p2',
            titleEn: 'Verbs Followed by V-ing vs. to V',
            titleZh: '特定動詞後的動名詞與不定詞搭配',
            tenseTag: 'Gerund vs. Infinitive',
            formula: 'avoid/consider/finish/recommend + V-ing | decide/plan/refuse/agree + to V',
            affirmative:
              'The instructor recommends logging every course change and plans to review them after lunch.',
            negative:
              'We should avoid changing speed abruptly while the escort frigate is maneuvering.',
            question:
              'Did the conning officer remember to update the chart before sounding the drill alarm?',
            shortAnswer: 'Yes, he remembered updating it twice.',
            explanationZh:
              'enjoy、avoid、finish、suggest、recommend、keep、mind 後固定接 V-ing；decide、plan、expect、refuse、promise、manage 後固定接 to V。remember / forget / stop 接 V-ing 表「已經做過的動作」，接 to V 表「將要去做的動作」。',
            pitfallZh:
              'ECL 常考 stop V-ing（停止正在做的事）vs. stop to V（停下來去做另一件事），以及 avoid to V（絕對錯誤，必須用 avoid V-ing）。',
          },
        ],
      },
      {
        id: 'b18-l3',
        lessonNumber: 3,
        titleEn: 'Adaptation: used to / be used to / get used to',
        titleZh: '習慣與適應三兄弟：used to / be used to / get used to',
        focusZh:
          '徹底區分「過去曾經習慣但現在不再」（used to + V）與「現在已經習慣／正在逐漸適應」（be/get used to + V-ing / 名詞）。',
        objectivesEn: [
          'Contrast past habits (used to + V) with present familiarity (be used to + V-ing / noun).',
          'Describe the ongoing process of adapting to coalition drills with get used to + V-ing.',
          'Catch the preposition-to trap across speaking, reading, and listening tests.',
        ],
        patterns: [
          {
            id: 'b18-l3-p1',
            titleEn: 'Familiarity: be used to + V-ing / Noun',
            titleZh: '目前已經習慣：be used to + V-ing / 名詞',
            tenseTag: 'be used to + V-ing',
            formula: 'S + am/is/are/was/were + used to + (V-ing / noun)',
            affirmative:
              'LT Wu is already used to hearing rapid multinational voice calls on the tactical net.',
            negative:
              'The junior watchstander isn’t used to working inside a darkened bridge simulator yet.',
            question:
              'Are you used to reading nautical bearings in yards instead of meters?',
            shortAnswer: 'Yes, I’m getting more comfortable with it.',
            explanationZh:
              'be used to 等於 be accustomed to，這裡的 to 是「介系詞」，因此後方必須接「動名詞（V-ing）或名詞」，用來表示「已經習慣某事物或動作」。對照過去習慣 used to + 原形動詞（以前常……，現在不再）。',
            pitfallZh:
              'ALCPT 萬年頭號陷阱：I am used to wake up early（錯誤，把 be used to 誤當 used to）；正確必須是 I am used to waking up early。',
          },
          {
            id: 'b18-l3-p2',
            titleEn: 'Process of Adapting: get used to + V-ing / Noun',
            titleZh: '逐漸適應過程：get used to + V-ing / 名詞',
            tenseTag: 'get used to + V-ing',
            formula: 'S + get/got/will get/is getting + used to + (V-ing / noun)',
            affirmative:
              'The exchange crew quickly got used to coordinating with the US Navy liaison.',
            negative:
              'It takes patience to get used to standing night watches after a long transit.',
            question:
              'Will the new cadets get used to strict bridge protocol before deployment?',
            shortAnswer: 'Yes, they will adjust within a few weeks.',
            explanationZh:
              'get used to 強調「從不習慣到習慣的轉變過程」，可搭配各種時態（is getting used to、got used to、will get used to），後方同樣必須接 V-ing 或名詞。',
            pitfallZh:
              '注意 be/get used to 的名詞用法也很常見（如 get used to the climate、is used to jet lag），且 used 在這三個句型裡不可漏寫字尾 -d（never write get use to）。',
          },
        ],
      },
      {
        id: 'b18-l4',
        lessonNumber: 4,
        titleEn: 'Correlative Conjunctions & Parallelism',
        titleZh: '對等關聯連接詞與平行結構',
        focusZh:
          '掌握 both...and、either...or、neither...nor 及 not only...but also 的主詞動詞一致性與詞性平行原則。',
        objectivesEn: [
          'Apply correct verb agreement rules with both...and (plural) and either...or / neither...nor (proximity).',
          'Maintain strict parallel grammatical forms across correlative pairs.',
          'Elevate operational briefings using not only ... but also for clear emphasis.',
        ],
        patterns: [
          {
            id: 'b18-l4-p1',
            titleEn: 'Agreement: both...and / either...or / neither...nor',
            titleZh: '關聯連接詞的主詞動詞一致性',
            tenseTag: 'Correlative Conjunctions',
            formula: 'both A and B + plural V | either A or B / neither A nor B + V (agrees with B)',
            affirmative:
              'Both the conning officer and the liaison confirm the protocol before departure.',
            negative:
              'Neither the helm nor the lookout watches want guesswork in zero visibility.',
            question:
              'Is either the bridge team or the CIC watchstanders logging the bearing shifts?',
            shortAnswer: 'Yes, the bridge team is logging them.',
            explanationZh:
              'both A and B 一律視為複數，接複數動詞。either A or B 與 neither A nor B 則採「就近原則」，動詞單複數完全依照靠近動詞的那個主詞（B）來決定。',
            pitfallZh:
              'ECL 最愛考就近原則陷阱：Neither the captain nor the ensigns was informed（錯誤，ensigns 為複數），正確應改為 were informed。',
          },
          {
            id: 'b18-l4-p2',
            titleEn: 'Parallel Emphasis: not only ... but also',
            titleZh: '強調平行結構：not only ... but also',
            tenseTag: 'Parallel Structure',
            formula: 'not only + X + but also + X (identical grammatical form)',
            affirmative:
              'The joint drill improves not only tactical interoperability but also crew confidence.',
            negative:
              'Abrupt maneuvering not only confuses the escort frigate but also shrinks clearance margins.',
            question:
              'Does the curriculum include both live helm training and simulator debriefs?',
            shortAnswer: 'Yes, it covers both thoroughly.',
            explanationZh:
              'not only 與 but also 後方連接的成分必須維持「完全相同的詞性與結構」（名詞配名詞、動詞配動詞、動名詞配動名詞、介系詞片語配介系詞片語）。若將 Not only 放句首加強語氣，第一子句須倒裝。',
            pitfallZh:
              '破壞平行結構是最常見的寫作扣分點（錯誤：not only monitors the net but also logging changes；正確：not only monitors the net but also logs changes）。',
          },
        ],
      },
    ],
    extraVocab: [
      {
        id: 'b18-v13',
        bookId: 18,
        lessonNumber: 1,
        word: 'liaison',
        pos: 'n.',
        ipa: '/ˈliəˌzɑn/',
        meaningZh: '聯絡官；協調溝通管道',
        definitionEn: 'An officer or person who coordinates communication between allied units or organizations.',
        category: 'Ranks & Personnel',
        collocations: ['liaison officer', 'maintain liaison'],
        exampleEn: 'The bilateral liaison officer clarified every radio call sign before the exercise began.',
        exampleZh: '雙邊聯絡官在演習開始前釐清了每一個無線電呼號。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v14',
        bookId: 18,
        lessonNumber: 1,
        word: 'protocol',
        pos: 'n.',
        ipa: '/ˈproʊtəˌkɔl/',
        meaningZh: '規約；通信／作業程序',
        definitionEn: 'An official set of rules governing communication, etiquette, or technical operations.',
        category: 'Operations & Routine',
        collocations: ['radio protocol', 'safety protocol'],
        exampleEn: 'Following standardized radio protocol prevents misunderstandings across multinational fleets.',
        exampleZh: '遵循標準化無線電規約能防止多國艦隊之間產生誤解。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v15',
        bookId: 18,
        lessonNumber: 2,
        word: 'bearing',
        pos: 'n.',
        ipa: '/ˈbɛrɪŋ/',
        meaningZh: '方位；方位角（航海）',
        definitionEn: 'The compass direction of a target or landmark measured in degrees relative to north or the ship.',
        category: 'Naval & Maritime',
        collocations: ['true bearing', 'report the bearing'],
        exampleEn: 'The lookout spotted a surface contact bearing zero-four-five degrees at six miles.',
        exampleZh: '瞭望兵在方位零四五度、距離六海浬處目視發現水面目標。',
        isNavySpecial: true,
      },
      {
        id: 'b18-v16',
        bookId: 18,
        lessonNumber: 2,
        word: 'helm',
        pos: 'n.',
        ipa: '/hɛlm/',
        meaningZh: '舵輪；操舵職位',
        definitionEn: 'The steering wheel and position used to control a ship’s heading.',
        category: 'Naval & Maritime',
        collocations: ['take the helm', 'steady at the helm'],
        exampleEn: 'The junior quartermaster took the helm and steadied the ship on course two-seven-zero.',
        exampleZh: '初級舵手接手舵輪，將艦艇穩定保持在航向二七零度。',
        isNavySpecial: true,
      },
      {
        id: 'b18-v17',
        bookId: 18,
        lessonNumber: 3,
        word: 'multinational',
        pos: 'adj.',
        ipa: '/ˌmʌltiˈnæʃənəl/',
        meaningZh: '多國的；跨國聯軍的',
        definitionEn: 'Involving personnel, ships, or forces from three or more countries.',
        category: 'Ranks & Personnel',
        collocations: ['multinational task force', 'multinational exercise'],
        exampleEn: 'Three allied navies joined the multinational task force for anti-submarine drills.',
        exampleZh: '三個盟邦海軍加入了這支多國特遣部隊進行反潛演練。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v18',
        bookId: 18,
        lessonNumber: 3,
        word: 'acclimate',
        pos: 'v.',
        ipa: '/ˈækləˌmeɪt/',
        meaningZh: '適應（新環境／氣候／節奏）',
        definitionEn: 'To adjust gradually to a new environment, schedule, or operational standard.',
        category: 'Weather & Travel',
        collocations: ['acclimate quickly', 'acclimate to the routine'],
        exampleEn: 'It usually takes visiting officers one week to acclimate to the humid coastal climate.',
        exampleZh: '來訪軍官通常需要一週時間才能適應潮濕的沿海氣候。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v19',
        bookId: 18,
        lessonNumber: 4,
        word: 'synchronize',
        pos: 'v.',
        ipa: '/ˈsɪŋkrəˌnaɪz/',
        meaningZh: '使同步；協同一致',
        definitionEn: 'To coordinate actions, clocks, or systems so they operate together at the exact same time.',
        category: 'Operations & Routine',
        collocations: ['synchronize watches', 'synchronize operations'],
        exampleEn: 'Both escort commanders synchronized their radar sweeps before entering the strait.',
        exampleZh: '兩位護衛艦艦長在進入海峽前同步了各自的雷達掃描時程。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v20',
        bookId: 18,
        lessonNumber: 4,
        word: 'conning',
        pos: 'n.',
        ipa: '/ˈkɑnɪŋ/',
        meaningZh: '操艦指揮（航向與車速控制）',
        definitionEn: 'The direct act of issuing steering and engine orders to guide a vessel safely.',
        category: 'Naval & Maritime',
        collocations: ['conning officer', 'assume the conning station'],
        exampleEn: 'Careful conning is vital when navigating a destroyer alongside a narrow harbor pier.',
        exampleZh: '在狹窄軍港碼頭旁操縱驅逐艦靠泊時，審慎的操艦指揮至關重要。',
        isNavySpecial: true,
      },
    ],
  },
];
