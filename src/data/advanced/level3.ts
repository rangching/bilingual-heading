import type { AdvancedBook } from '../../types/curriculum';

export const LEVEL_III_BOOKS: AdvancedBook[] = [
  {
    id: 13,
    level: 3,
    track: 'reserve',
    titleEn: 'ALC Book 13: Logistics, Sports & Ability Modals',
    titleZh: 'ALC 第 13 冊：軍需後勤、體能競賽與能力情態助動詞',
    eclTarget: '35–40',
    primaryTense: 'Modals (could / be able to), Phrasal Verbs & So / Too / Either / Neither',
    themeSummaryZh:
      '第 13 冊正式進入 Level III 儲備班，重點涵蓋過去一般能力 could 與特定事件成功 was/were able to 的辨析、可分離與不可分離片語動詞的代名詞位置，以及表示附和與省略的 so / too / either / neither 句型。主題結合美軍 Lackland 基地倉儲補給、海上整補作業與軍校體能聯賽。',
    navyNoteZh:
      '艦艇後勤與海上整補（UNREP / RAS）仰賴精準的申領單（requisition）、盤點（inventory）與貨艙配載指令。在跨國聯訓溝通時，區分「平時具備能力（could）」與「本次成功排除故障（was able to）」，能避免誤判裝備妥善率與任務執行狀態。',
    patterns: [
      {
        id: 'b13-p1',
        titleEn: 'Modals of Ability & Possibility: could / be able to',
        titleZh: '能力與可能性助動詞：could 與 be able to 辨析',
        tenseTag: 'Modals (could / be able to)',
        formula: 'S + could + V / S + be (am/is/are/was/were/will be) able to + V',
        affirmative:
          'Although the crane jammed during underway replenishment, the deck crew was able to hoist the final pallet before dusk.',
        negative:
          'Because of thick fog near Zuoying harbor, the launch could not depart on schedule.',
        question:
          'Will the logistics team be able to clear all backorders before the frigate sails on Friday?',
        shortAnswer: 'Yes, they will be able to. / No, they won’t.',
        explanationZh:
          'could 用於表達過去的一般能力或現在／未來的可能性與禮貌請求；而 be able to 可搭配所有時態（例如 will be able to、have been able to）。談論過去某次特定事件「成功完成」時，肯定句必須使用 was/were able to（相當於 managed to），而非 could。',
        pitfallZh:
          'ALCPT/ECL 高頻陷阱：過去單一事件的肯定成功不可寫成 could（錯誤：The technician could fix the radar in ten minutes yesterday. 正確：was able to fix）。另外 will could 是絕對錯誤，未來能力必須用 will be able to。',
      },
      {
        id: 'b13-p2',
        titleEn: 'Separable & Inseparable Phrasal Verbs',
        titleZh: '可分離與不可分離片語動詞（代名詞位置規則）',
        tenseTag: 'Phrasal Verbs',
        formula: 'Separable: V + obj + particle / V + pronoun + particle | Inseparable: V + prep + obj/pronoun',
        affirmative:
          'Please fill out the requisition form carefully and turn it in to the quartermaster before 1600.',
        negative:
          'Do not put off the monthly inventory check, or the supply office will run out of spare gaskets.',
        question:
          'Did Chief Lin look into the missing cargo manifests, or did he hand them over to base logistics?',
        shortAnswer: 'He looked into them this morning.',
        explanationZh:
          '可分離片語動詞（如 turn in、fill out、put off、call off、hand out）若受詞為名詞，可置於中間或後方；若受詞為人稱代名詞（it / them），則必須夾在動詞與副詞介系詞中間（turn it in）。不可分離片語動詞（如 look into、run into、get over、run out of）的受詞無論名詞或代名詞，一律置於最後。',
        pitfallZh:
          '考試極常考代名詞位置：turn in it、fill out them、call off it 皆為錯誤結構，必須寫成 turn it in、fill them out、call it off。',
      },
      {
        id: 'b13-p3',
        titleEn: 'Agreement & Ellipsis: so / too / either / neither',
        titleZh: '附和句與簡短省略：so / too / either / neither',
        tenseTag: 'Agreement & Ellipsis',
        formula: 'Aff: so + aux + S / S + aux, too | Neg: neither + aux + S / S + neg aux, either',
        affirmative:
          'The Lackland squadron has completed its PT test, and so has the Navy exchange detachment.',
        negative:
          'ENS Chen did not miss the morning briefing, and neither did his roommate.',
        question:
          'Are you competing in the base triathlon? — Yes, I am, and my watch partner is, too.',
        shortAnswer: 'So am I. / Neither can I.',
        explanationZh:
          '附和肯定句用「so + 助動詞/be + 主詞」或「主詞 + 助動詞/be, too」；附和否定句用「neither + 肯定助動詞/be + 主詞」或「主詞 + 否定助動詞/be, either」。核心原則是助動詞與時態必須和前句完全一致（一般動詞用 do/does/did，完成式用 have/has/had，情態動詞照抄）。',
        pitfallZh:
          '雙重否定是最大陷阱：neither 後面必須接肯定助動詞（neither did I，不可寫 neither didn’t I）；且 either 只能搭配否定句尾（I didn’t either，不可寫 I did either 或 either did I）。',
      },
    ],
    vocabulary: [
      {
        id: 'b13-v01',
        bookId: 13,
        lessonNumber: 1,
        word: 'requisition',
        pos: 'n. / v.',
        ipa: '/ˌrɛkwɪˈzɪʃən/',
        meaningZh: '申領單；正式請領',
        definitionEn: 'An official written order or request for military supplies or equipment.',
        category: 'Finance & Admin',
        collocations: ['submit a requisition', 'emergency requisition'],
        exampleEn: 'The engineering officer submitted an urgent requisition for three hydraulic pumps before deployment.',
        exampleZh: '輪機官在部署前提交了一份緊急申領單，請求撥發三具液壓泵。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v02',
        bookId: 13,
        lessonNumber: 1,
        word: 'inventory',
        pos: 'n.',
        ipa: '/ˈɪnvənˌtɔri/',
        meaningZh: '盤點；庫存清單',
        definitionEn: 'A complete, itemized list of goods, spare parts, or stock on hand.',
        category: 'Operations & Routine',
        collocations: ['conduct an inventory', 'annual inventory check'],
        exampleEn: 'All supply clerks must conduct a physical inventory of cold-weather gear by Friday.',
        exampleZh: '所有補給文書必須在週五前完成防寒裝備的實物盤點。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v03',
        bookId: 13,
        lessonNumber: 1,
        word: 'backorder',
        pos: 'n.',
        ipa: '/ˈbækˌɔrdər/',
        meaningZh: '欠撥；缺貨待補訂單',
        definitionEn: 'An order for an item that cannot be filled immediately because it is out of stock.',
        category: 'Finance & Admin',
        collocations: ['place on backorder', 'clear a backorder'],
        exampleEn: 'Two radar waveguides remained on backorder for three weeks at the depot.',
        exampleZh: '兩組雷達波導管在補給站維持了三週的缺貨待補狀態。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v04',
        bookId: 13,
        lessonNumber: 2,
        word: 'replenishment',
        pos: 'n.',
        ipa: '/rɪˈplɛnɪʃmənt/',
        meaningZh: '整補；補給作業',
        definitionEn: 'The act of refilling fuel, ammunition, food, or parts, especially for ships at sea.',
        category: 'Naval & Maritime',
        collocations: ['underway replenishment', 'replenishment at sea'],
        exampleEn: 'Both destroyers stayed alongside the oiler for two hours during underway replenishment.',
        exampleZh: '兩艘驅逐艦在海上整補期間伴隨油彈補給艦航行了兩個小時。',
        isNavySpecial: true,
      },
      {
        id: 'b13-v05',
        bookId: 13,
        lessonNumber: 2,
        word: 'turn in',
        pos: 'phr. v.',
        ipa: '/tɜrn ˈɪn/',
        meaningZh: '繳回；上交',
        definitionEn: 'To return issued equipment, keys, or completed paperwork to an authority.',
        category: 'Operations & Routine',
        collocations: ['turn in gear', 'turn in a report'],
        exampleEn: 'Cadets are required to turn in their temporary base passes before signing out.',
        exampleZh: '軍校學生在辦理離營簽退前，必須將臨時基地通行證繳回。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v06',
        bookId: 13,
        lessonNumber: 2,
        word: 'warehouse',
        pos: 'n.',
        ipa: '/ˈwɛrˌhaʊs/',
        meaningZh: '倉庫；軍需庫房',
        definitionEn: 'A large building used to store bulk goods, rations, or spare equipment.',
        category: 'Base Life & Facilities',
        collocations: ['central warehouse', 'storage warehouse'],
        exampleEn: 'Forklifts moved crates of emergency rations from the Lackland warehouse to the cargo apron.',
        exampleZh: '堆高機將一箱箱戰備口糧從拉克蘭基地倉庫運往貨機停機坪。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v07',
        bookId: 13,
        lessonNumber: 3,
        word: 'endurance',
        pos: 'n.',
        ipa: '/ɪnˈdʊrəns/',
        meaningZh: '耐力；持久力',
        definitionEn: 'The physical or mental ability to sustain prolonged effort or hardship.',
        category: 'Medical & Fitness',
        collocations: ['physical endurance', 'build endurance'],
        exampleEn: 'Distance swimming builds the cardiovascular endurance required for naval rescue swimmers.',
        exampleZh: '長距離游泳能培養海軍救難泳士所需的心肺耐力。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v08',
        bookId: 13,
        lessonNumber: 3,
        word: 'tournament',
        pos: 'n.',
        ipa: '/ˈtʊrnəmənt/',
        meaningZh: '錦標賽；聯賽',
        definitionEn: 'A series of competitive matches among several teams or individuals to decide a champion.',
        category: 'Base Life & Facilities',
        collocations: ['intramural tournament', 'win a tournament'],
        exampleEn: 'The joint DLIELC volleyball tournament brought together students from twelve partner nations.',
        exampleZh: '美軍語言學校聯合排球錦標賽匯集了來自十二個友邦的學員。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v09',
        bookId: 13,
        lessonNumber: 3,
        word: 'tiebreaker',
        pos: 'n.',
        ipa: '/ˈtaɪˌbreɪkər/',
        meaningZh: '加賽；決勝局',
        definitionEn: 'An extra period, game, or rule used to decide the winner when scores are equal.',
        category: 'Base Life & Facilities',
        collocations: ['sudden-death tiebreaker', 'force a tiebreaker'],
        exampleEn: 'After two hours of intense play, the exchange students’ basketball squad won in a thrilling tiebreaker.',
        exampleZh: '經過兩小時激烈纏鬥，交換學員籃球隊在驚險的加賽中勝出。',
        isNavySpecial: false,
      },
      {
        id: 'b13-v10',
        bookId: 13,
        lessonNumber: 4,
        word: 'quartermaster',
        pos: 'n.',
        ipa: '/ˈkwɔrtərˌmæstər/',
        meaningZh: '航海士官；（陸軍）軍需補給官',
        definitionEn: 'A naval petty officer responsible for navigation logs, signaling, and helmsmanship (or army supply officer).',
        category: 'Naval & Maritime',
        collocations: ['chief quartermaster', 'quartermaster of the watch'],
        exampleEn: 'The quartermaster logged the exact time the frigate cleared the breakwater.',
        exampleZh: '當值航海士官在航海日誌中精確記錄了巡防艦駛離防波堤的時間。',
        isNavySpecial: true,
      },
      {
        id: 'b13-v11',
        bookId: 13,
        lessonNumber: 4,
        word: 'cargo hold',
        pos: 'n. phr.',
        ipa: '/ˈkɑrɡoʊ ˌhoʊld/',
        meaningZh: '貨艙',
        definitionEn: 'The enclosed lower interior space of a vessel where freight and supplies are stowed.',
        category: 'Naval & Maritime',
        collocations: ['forward cargo hold', 'secure the cargo hold'],
        exampleEn: 'Crew members lashed down heavy generators inside the forward cargo hold ahead of the storm.',
        exampleZh: '船員在暴風雨來臨前將重型發電機固定於前貨艙內。',
        isNavySpecial: true,
      },
      {
        id: 'b13-v12',
        bookId: 13,
        lessonNumber: 4,
        word: 'maneuver',
        pos: 'n. / v.',
        ipa: '/məˈnuvər/',
        meaningZh: '機動操演；靈巧操控',
        definitionEn: 'A planned, skillful movement of ships, aircraft, or troops during operations or drills.',
        category: 'Naval & Maritime',
        collocations: ['tactical maneuver', 'evasive maneuver'],
        exampleEn: 'Executing a tight station-keeping maneuver requires seamless coordination between bridge and engine room.',
        exampleZh: '執行緊密的艦隊陣位維持機動操演，需要艦橋與機艙無縫配合。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b13-q01',
        bookId: 13,
        skill: 'tense',
        stemEn:
          'Even though the starboard winch failed twice yesterday afternoon, the deck team ______ offload all thirty crates before sunset.',
        options: ['was able to', 'could', 'will be able to', 'can'],
        correctIndex: 0,
        explanationEn:
          'Use "was/were able to" rather than "could" to express successful completion of a single, specific action in the past.',
        explanationZh:
          '表達過去某一次特定事件「最終成功達成」時，肯定句應使用 was/were able to，而非一般能力助動詞 could。',
      },
      {
        id: 'b13-q02',
        bookId: 13,
        skill: 'grammar',
        stemEn:
          'The supply officer signed the calibration slips and told the clerk to ______ before the vault locked at 1700.',
        options: ['turn in them', 'turn them in', 'turn out it', 'turn them over to'],
        correctIndex: 1,
        explanationEn:
          '"Turn in" is a separable phrasal verb; when the direct object is a pronoun ("them"), it must sit between the verb and the particle.',
        explanationZh:
          'turn in 為可分離片語動詞，當受詞是代名詞 them 時，必須放在動詞與副詞之間（turn them in）。',
      },
      {
        id: 'b13-q03',
        bookId: 13,
        skill: 'grammar',
        stemEn:
          'The first platoon hasn’t received its cold-weather boots yet, and ______ the second platoon.',
        options: ['so hasn’t', 'either hasn’t', 'neither has', 'neither hasn’t'],
        correctIndex: 2,
        explanationEn:
          'To agree with a negative present perfect clause ("hasn’t received"), use "neither + affirmative auxiliary (has) + subject".',
        explanationZh:
          '附和否定現在完成式時，應使用「neither + 肯定助動詞 has + 主詞」，避免雙重否定。',
      },
      {
        id: 'b13-q04',
        bookId: 13,
        skill: 'vocabulary',
        stemEn:
          'Because three critical valves were out of stock at the depot, our maintenance unit had to place them on ______.',
        options: ['tiebreaker', 'endurance', 'tournament', 'backorder'],
        correctIndex: 3,
        explanationEn:
          'A "backorder" is a supply order delayed because the requested item is temporarily out of stock.',
        explanationZh:
          'backorder 指因庫存不足而暫時無法立即撥發的欠撥／缺貨待補訂單。',
      },
      {
        id: 'b13-q05',
        bookId: 13,
        skill: 'tense',
        stemEn:
          'If the convoy stays on schedule, the transport squadron ______ deliver the generators to the island base by Tuesday.',
        options: ['will could', 'is could', 'will be able to', 'was able to'],
        correctIndex: 2,
        explanationEn:
          'Modal "could" cannot follow "will"; use "will be able to" to express future ability.',
        explanationZh:
          '英文不能連用兩個情態助動詞（will could 錯誤），表達未來能力必須改用 will be able to。',
      },
      {
        id: 'b13-q06',
        bookId: 13,
        skill: 'context',
        stemEn:
          'ENS Hsu: "I really struggled with the two-mile run in the Texas heat today." — LT Morales: "______; the humidity felt unusually high."',
        options: ['So did I', 'Neither did I', 'So was I', 'I did either'],
        correctIndex: 0,
        explanationEn:
          'The previous statement is affirmative in the past simple ("struggled"), so "So did I" matches both polarity and tense.',
        explanationZh:
          '前句為過去簡單式肯定句（struggled），附和肯定且搭配一般動詞過去式時應回答 So did I。',
      },
      {
        id: 'b13-q07',
        bookId: 13,
        skill: 'vocabulary',
        stemEn:
          'During underway ______, the frigate pulled alongside the oiler to receive fuel and fresh produce while maintaining 12 knots.',
        options: ['requisition', 'warehouse', 'inventory', 'replenishment'],
        correctIndex: 3,
        explanationEn:
          '"Underway replenishment" (UNREP) is the standard naval term for transferring fuel and cargo between ships moving at sea.',
        explanationZh:
          'underway replenishment（UNREP）為標準海軍術語，指艦艇在航行中進行油料與物資的海上整補。',
      },
      {
        id: 'b13-q08',
        bookId: 13,
        skill: 'grammar',
        stemEn:
          'The inspector general promised to ______ the delayed shipment as soon as the port authority emailed the manifest.',
        options: ['look it into', 'look into it', 'run it out of', 'put off it'],
        correctIndex: 1,
        explanationEn:
          '"Look into" (investigate) is an inseparable phrasal verb, so the pronoun "it" must follow the preposition.',
        explanationZh:
          'look into（調查）屬於不可分離片語動詞，代名詞受詞 it 必須置於整個片語後方。',
      },
      {
        id: 'b13-q09',
        bookId: 13,
        skill: 'tense',
        stemEn:
          'Five years ago, Chief Wu ______ swim 1,000 meters in under twenty minutes, though a knee injury slowed him down later.',
        options: ['should', 'will be able to', 'has been able to', 'could'],
        correctIndex: 3,
        explanationEn:
          '"Could" properly describes a general, repeated physical ability in the past.',
        explanationZh:
          '描述過去一段時期所具備的「一般能力」而非單次突發成功事件時，使用 could 最為道地。',
      },
      {
        id: 'b13-q10',
        bookId: 13,
        skill: 'vocabulary',
        stemEn:
          'Heavy diesel drums must be double-lashed inside the forward ______ before the ship clears the harbor breakwater.',
        options: ['tiebreaker', 'endurance', 'cargo hold', 'warehouse'],
        correctIndex: 2,
        explanationEn:
          'A "cargo hold" is the lower interior compartment of a ship designed for storing freight and supplies.',
        explanationZh:
          'cargo hold 指船艦內部用來裝載貨物與補給品的貨艙。',
      },
      {
        id: 'b13-q11',
        bookId: 13,
        skill: 'context',
        stemEn:
          'Midshipman Liao never misses a navigation check, and ______.',
        options: ['so does his partner', 'neither does his partner', 'his partner does either', 'so doesn’t his partner'],
        correctIndex: 1,
        explanationEn:
          '"Never" gives the main clause a negative meaning, so the agreeing clause requires "neither + affirmative auxiliary (does) + subject".',
        explanationZh:
          'never 使前句具有否定意義，因此後半句附和須用否定倒裝結構 neither does his partner。',
      },
      {
        id: 'b13-q12',
        bookId: 13,
        skill: 'tense',
        stemEn:
          'No one on the pier ______ locate the missing pallet list until the night watch unlocked the container.',
        options: ['was able to', 'will be able to', 'were able to', 'have been able to'],
        correctIndex: 0,
        explanationEn:
          'The indefinite pronoun "no one" takes a singular past verb ("was able to") matching the past time clause "until ... unlocked".',
        explanationZh:
          '不定代名詞 no one 視為單數，且搭配過去時間子句 unlocked，因此應選單數過去式 was able to。',
      },
      {
        id: 'b13-q13',
        bookId: 13,
        skill: 'grammar',
        stemEn:
          'The commander won’t cancel Friday’s field exercise, and the deputy commander won’t ______.',
        options: ['neither', 'either', 'too', 'also'],
        correctIndex: 1,
        explanationEn:
          'Use "either" at the end of a negative clause to express agreement with a preceding negative statement.',
        explanationZh:
          '在否定句句尾表達「也不」時，必須使用 either，不可使用 too 或 neither。',
      },
      {
        id: 'b13-q14',
        bookId: 13,
        skill: 'vocabulary',
        stemEn:
          'Because the two intramural soccer teams were deadlocked at 2–2 after extra time, the referee announced a penalty ______.',
        options: ['tiebreaker', 'requisition', 'maneuver', 'quartermaster'],
        correctIndex: 0,
        explanationEn:
          'A "tiebreaker" decides the winner when competitors end regulation or extra time with equal scores.',
        explanationZh:
          'tiebreaker 指兩隊平手時用來分出勝負的加賽或決勝局。',
      },
      {
        id: 'b13-q15',
        bookId: 13,
        skill: 'context',
        stemEn:
          'Why did the logistics chief ask the sailors to postpone unloading until 0700?',
        options: [
          'They had already filed every requisition last month.',
          'The volleyball tournament ended in a tiebreaker.',
          'The ship had extra space in its cargo hold.',
          'The harbor crane was down for inspection, so nobody could lift the containers safely.',
        ],
        correctIndex: 3,
        explanationEn:
          'An inoperable crane directly explains why unloading heavy containers had to be postponed until safe lifting could resume.',
        explanationZh:
          '港區吊車停機檢修導致無法安全吊掛貨櫃，是最合乎邏輯的延後卸貨原因。',
      },
    ],
  },
  {
    id: 14,
    level: 3,
    track: 'reserve',
    titleEn: 'ALC Book 14: Passive Voice, Clauses & Ceremonies',
    titleZh: 'ALC 第 14 冊：全時態被動語態、關係副詞與海軍典禮',
    eclTarget: '40–45',
    primaryTense: 'Passive Voice (All Tenses & Modals) & Adjective Clauses (where / when)',
    themeSummaryZh:
      '第 14 冊系統性整合英文被動語態（含進行式、完成式、未來式與情態助動詞被動），並深入訓練形容詞子句中的關係副詞 where 與 when。情境涵蓋海軍艦艇成軍與主官交接典禮、禮賓儀節及基地宿舍租賃合約管理。',
    navyNoteZh:
      '在正式軍事命令、安全通報與成軍典禮司儀稿中，英文極常使用被動語態來強調「受詞／任務本身」而非特定執行者（例如 All weapons must be cleared before boarding）。熟悉 being / been / be 三種被動助動詞變化，是突破儲備班 ECL 35–60 核心門檻的關鍵門檻。',
    patterns: [
      {
        id: 'b14-p1',
        titleEn: 'Passive Voice Across Tenses',
        titleZh: '全時態被動語態（進行式／完成式／未來式）',
        tenseTag: 'Passive Voice (All Tenses)',
        formula: 'Continuous: be + being + V-pp | Perfect: have/has/had + been + V-pp | Future: will + be + V-pp',
        affirmative:
          'The parade deck is being inspected right now, and all ceremony chairs have already been arranged.',
        negative:
          'The off-base lease had not been signed before the housing inspector arrived.',
        question:
          'Have the new destroyer’s sea trials been completed yet?',
        shortAnswer: 'Yes, they have. / No, not yet.',
        explanationZh:
          '被動語態核心骨架永遠是「be + 過去分詞（V-pp）」，時態則由 be 動詞承擔：進行被動加入 being（is being painted），完成被動加入 been（has been approved），未來被動加入 will be（will be commissioned）。不及物動詞（如 happen、occur、arrive、consist）沒有被動語態。',
        pitfallZh:
          'ALCPT/ECL 最常見錯誤是漏掉 been 或 being（錯誤：The form has approved. 正確：has been approved），以及誤將不及物動詞寫成被動（錯誤：The incident was happened at sea. 正確：happened at sea）。',
      },
      {
        id: 'b14-p2',
        titleEn: 'Modal Passive & Past Modal Passive',
        titleZh: '情態助動詞被動語態（現在／未來／過去）',
        tenseTag: 'Modal Passive',
        formula: 'S + modal (must/should/can/may) + be + V-pp | Past: S + modal + have been + V-pp',
        affirmative:
          'Security deposits must be refunded within thirty days after a tenant vacates base housing.',
        negative:
          'Confidential sailing schedules should not be discussed in unsecure hallways.',
        question:
          'Could the change-of-command ceremony have been delayed because of the thunderstorm?',
        shortAnswer: 'Yes, it could have been.',
        explanationZh:
          '一般情態助動詞（can / could / must / should / might / ought to）接被動時使用原形 be + V-pp；若指過去應該被執行卻未執行的事，則使用 modal + have been + V-pp。',
        pitfallZh:
          '常見混淆：must be + V-pp（現在／未來必須被…）vs. must have been + V-pp（過去必定已經被…）。另外切勿寫成 should be verify 或 must been signed。',
      },
      {
        id: 'b14-p3',
        titleEn: 'Adjective Clauses with where / when',
        titleZh: '關係副詞形容詞子句：where 與 when',
        tenseTag: 'Adjective Clauses (where / when)',
        formula: 'place + where + S + V (complete clause) | time + when + S + V (complete clause)',
        affirmative:
          'This is the historic pier where the frigate was commissioned five years ago.',
        negative:
          'Nobody forgets the rainy morning when the honor guard stood at attention for two hours.',
        question:
          'Is that the housing office where tenants submit their utility reimbursement forms?',
        shortAnswer: 'Yes, it is.',
        explanationZh:
          'where（= in/at/on which）修飾地點，when（= on/in/at which）修飾時間，兩者後方皆必須接「結構完整的子句（有主詞與受詞）」。若該地點或時間名詞在子句中擔任主詞或直接受詞，則仍須改用 which 或 that（例如 The pier which we visited yesterday is closed）。',
        pitfallZh:
          '兩大高頻陷阱：(1) 在子句內保留多餘的 there 或 then（錯誤：the pier where we docked there）；(2) 在「地點當受詞」時誤用 where（錯誤：the quarters where we inspected yesterday；正確：which/that we inspected）。',
      },
    ],
    vocabulary: [
      {
        id: 'b14-v01',
        bookId: 14,
        lessonNumber: 1,
        word: 'commissioning',
        pos: 'n.',
        ipa: '/kəˈmɪʃənɪŋ/',
        meaningZh: '成軍典禮；艦艇服役啟用',
        definitionEn: 'The formal naval ceremony placing a newly built warship into active service.',
        category: 'Naval & Maritime',
        collocations: ['commissioning ceremony', 'prior to commissioning'],
        exampleEn: 'Over five hundred guests attended the commissioning of the new patrol vessel in Kaohsiung.',
        exampleZh: '超過五百名貴賓出席了新式巡邏艦在高雄舉行的成軍典禮。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v02',
        bookId: 14,
        lessonNumber: 1,
        word: 'honor guard',
        pos: 'n. phr.',
        ipa: '/ˈɑnər ˌɡɑrd/',
        meaningZh: '儀隊；禮兵班',
        definitionEn: 'A ceremonial unit selected to escort dignitaries and pay military honors.',
        category: 'Ranks & Personnel',
        collocations: ['ceremonial honor guard', 'honor guard detail'],
        exampleEn: 'The honor guard presented arms as the visiting admiral walked across the quarterdeck.',
        exampleZh: '當來訪的將官步過後甲板時，儀隊執行舉槍敬禮。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v03',
        bookId: 14,
        lessonNumber: 1,
        word: 'change of command',
        pos: 'n. phr.',
        ipa: '/ˌtʃeɪndʒ əv kəˈmænd/',
        meaningZh: '主官交接典禮',
        definitionEn: 'A traditional military ceremony formally transferring authority from one commander to another.',
        category: 'Naval & Maritime',
        collocations: ['change of command ceremony', 'preside over a change of command'],
        exampleEn: 'The outgoing captain read his detachment orders during the change of command on the flight deck.',
        exampleZh: '卸任艦長在飛行甲板的主官交接典禮上宣讀了卸職令。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v04',
        bookId: 14,
        lessonNumber: 2,
        word: 'quarters',
        pos: 'n. pl.',
        ipa: '/ˈkwɔrtərz/',
        meaningZh: '營舍；官兵宿舍',
        definitionEn: 'Assigned living accommodations provided on a military base or aboard ship.',
        category: 'Base Life & Facilities',
        collocations: ['bachelor officer quarters', 'family quarters'],
        exampleEn: 'Visiting international officers are assigned to bachelor officer quarters near the language school.',
        exampleZh: '來訪的外籍軍官被安排入住鄰近語言學校的單身軍官宿舍。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v05',
        bookId: 14,
        lessonNumber: 2,
        word: 'lease',
        pos: 'n. / v.',
        ipa: '/lis/',
        meaningZh: '租約；租賃',
        definitionEn: 'A legal contract granting use of a house or apartment for a specified period and rent.',
        category: 'Finance & Admin',
        collocations: ['sign a lease', 'military clause in a lease'],
        exampleEn: 'Before signing an off-base lease, officers should have it reviewed by the legal office.',
        exampleZh: '軍官在簽署營外租約前，應先交由法務處審查條款。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v06',
        bookId: 14,
        lessonNumber: 2,
        word: 'occupancy',
        pos: 'n.',
        ipa: '/ˈɑkjəpənsi/',
        meaningZh: '入住；使用率／居住許可',
        definitionEn: 'The state or official authorization of living in or occupying a building or unit.',
        category: 'Base Life & Facilities',
        collocations: ['certificate of occupancy', 'full occupancy'],
        exampleEn: 'The renovated dormitory cannot open for occupancy until fire alarms are inspected.',
        exampleZh: '整修後的宿舍必須等到消防警報器檢驗合格後，才能開放進住。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v07',
        bookId: 14,
        lessonNumber: 3,
        word: 'tenant',
        pos: 'n.',
        ipa: '/ˈtɛnənt/',
        meaningZh: '承租人；住戶',
        definitionEn: 'A person who rents or occupies residential property from a landlord or housing office.',
        category: 'Base Life & Facilities',
        collocations: ['current tenant', 'tenant responsibility'],
        exampleEn: 'Each tenant is expected to keep the stairwell clear of bicycles and storage boxes.',
        exampleZh: '每位住戶都應保持樓梯間淨空，不得堆放腳踏車與置物箱。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v08',
        bookId: 14,
        lessonNumber: 3,
        word: 'utilities',
        pos: 'n. pl.',
        ipa: '/juˈtɪlətiz/',
        meaningZh: '水電瓦斯等公用設施費用',
        definitionEn: 'Essential household services such as electricity, water, natural gas, and trash collection.',
        category: 'Base Life & Facilities',
        collocations: ['utilities included', 'monthly utilities'],
        exampleEn: 'Monthly rent for the apartment near Lackland AFB does not cover utilities.',
        exampleZh: '拉克蘭基地附近這間公寓的月租金不包含水電瓦斯費用。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v09',
        bookId: 14,
        lessonNumber: 3,
        word: 'deposit',
        pos: 'n.',
        ipa: '/dɪˈpɑzɪt/',
        meaningZh: '押金；保證金',
        definitionEn: 'Money paid in advance as security against property damage or unpaid rent.',
        category: 'Finance & Admin',
        collocations: ['security deposit', 'refundable deposit'],
        exampleEn: 'Your security deposit will be returned once the landlord verifies there is no damage.',
        exampleZh: '房東確認屋況無損壞後，押金將會全額退還。',
        isNavySpecial: false,
      },
      {
        id: 'b14-v10',
        bookId: 14,
        lessonNumber: 4,
        word: 'bosun pipe',
        pos: 'n. phr.',
        ipa: '/ˈboʊsən ˌpaɪp/',
        meaningZh: '帆纜哨笛；水手長哨',
        definitionEn: 'A distinctive metallic whistle used aboard naval ships to pass commands and render honors.',
        category: 'Naval & Maritime',
        collocations: ['sound the bosun pipe', 'salute with the bosun pipe'],
        exampleEn: 'The watch piped the admiral aboard using a polished brass bosun pipe.',
        exampleZh: '值更人員吹奏擦拭發亮的黃銅帆纜哨笛，恭迎將官登艦。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v11',
        bookId: 14,
        lessonNumber: 4,
        word: 'sideboys',
        pos: 'n. pl.',
        ipa: '/ˈsaɪdˌbɔɪz/',
        meaningZh: '梯口禮兵；迎賓水兵',
        definitionEn: 'Sailors stationed in two facing rows at the quarterdeck gangway to honor visiting dignitaries.',
        category: 'Naval & Maritime',
        collocations: ['parade the sideboys', 'line up sideboys'],
        exampleEn: 'Six sideboys snapped to attention along the brow as the defense attaché arrived.',
        exampleZh: '武官抵達時，六名梯口禮兵在舷梯兩側立正敬禮。',
        isNavySpecial: true,
      },
      {
        id: 'b14-v12',
        bookId: 14,
        lessonNumber: 4,
        word: 'citation',
        pos: 'n.',
        ipa: '/saɪˈteɪʃən/',
        meaningZh: '表彰狀；嘉獎令',
        definitionEn: 'An official written statement praising a service member’s bravery or distinguished duty.',
        category: 'Ranks & Personnel',
        collocations: ['award citation', 'read the citation'],
        exampleEn: 'The adjutant read the commendation citation aloud before the commander pinned the medal.',
        exampleZh: '副官高聲宣讀嘉獎令，隨後由主官替受獎人員佩掛勳章。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b14-q01',
        bookId: 14,
        skill: 'tense',
        stemEn:
          'Right now, the ceremonial gangway ______ by the deck division ahead of the admiral’s arrival at 1000.',
        options: ['is painting', 'is being painted', 'has painted', 'was painted'],
        correctIndex: 1,
        explanationEn:
          '"Right now" requires present continuous, and the gangway receives the action, so use the present continuous passive "is being painted".',
        explanationZh:
          '時間副詞 right now 表示正在進行，且主詞 gangway 為動作接受者，故須使用現在進行被動式 is being painted。',
      },
      {
        id: 'b14-q02',
        bookId: 14,
        skill: 'grammar',
        stemEn:
          'All off-base rental contracts containing a military release clause ______ by the base legal officer before signing.',
        options: ['must review', 'must been reviewed', 'must be reviewed', 'must reviewing'],
        correctIndex: 2,
        explanationEn:
          'Modal verbs form the passive with "modal + be + past participle": "must be reviewed".',
        explanationZh:
          '情態助動詞的被動結構為「modal + be + V-pp」，因此正確答案為 must be reviewed。',
      },
      {
        id: 'b14-q03',
        bookId: 14,
        skill: 'grammar',
        stemEn:
          'Pier 4 is the exact location ______ the guided-missile frigate will be formally commissioned next month.',
        options: ['which', 'when', 'what', 'where'],
        correctIndex: 3,
        explanationEn:
          'The relative adverb "where" introduces an adjective clause modifying a place ("location") when the clause is grammatically complete.',
        explanationZh:
          '先行詞 location 為地點，且後方子句（the frigate will be commissioned）結構完整，應選關係副詞 where。',
      },
      {
        id: 'b14-q04',
        bookId: 14,
        skill: 'vocabulary',
        stemEn:
          'Before receiving keys to the apartment, the incoming tenant had to pay a one-month security ______.',
        options: ['deposit', 'citation', 'occupancy', 'quarters'],
        correctIndex: 0,
        explanationEn:
          'A "security deposit" is money held to protect a landlord against unpaid rent or property damage.',
        explanationZh:
          'security deposit 指租屋時預付的押金／保證金。',
      },
      {
        id: 'b14-q05',
        bookId: 14,
        skill: 'tense',
        stemEn:
          'By the time the housing inspector arrived, the leaky bathroom faucet ______ by the maintenance crew.',
        options: ['had been repaired', 'was repairing', 'has been repaired', 'repaired'],
        correctIndex: 0,
        explanationEn:
          'An action completed before another past event ("arrived") takes the past perfect passive: "had been repaired".',
        explanationZh:
          '在過去某個時間點（inspector arrived）之前就已經被修好，應使用過去完成被動式 had been repaired。',
      },
      {
        id: 'b14-q06',
        bookId: 14,
        skill: 'grammar',
        stemEn:
          'The base housing office ______ we toured yesterday had much larger family quarters than expected.',
        options: ['where', 'in that', 'when', 'that'],
        correctIndex: 3,
        explanationEn:
          '"Toured" requires a direct object ("the office"), so use the relative pronoun "that" or "which", NOT "where".',
        explanationZh:
          '子句中的及物動詞 toured 缺少直接受詞，先行詞在子句中作受詞而非副詞，故必須用關係代名詞 that 或 which，不可用 where。',
      },
      {
        id: 'b14-q07',
        bookId: 14,
        skill: 'vocabulary',
        stemEn:
          'Six ______ stood in two neat rows at the top of the brow to render honors as the fleet commander boarded.',
        options: ['tenants', 'sideboys', 'utilities', 'leases'],
        correctIndex: 1,
        explanationEn:
          '"Sideboys" are sailors stationed at the gangway in facing ranks to honor visiting naval dignitaries.',
        explanationZh:
          'sideboys 為海軍禮儀中的梯口禮兵，在舷梯兩側列隊迎接高級長官或貴賓。',
      },
      {
        id: 'b14-q08',
        bookId: 14,
        skill: 'tense',
        stemEn:
          'A sudden electrical failure ______ in Building 14 during last night’s commissioning rehearsal.',
        options: ['was occurred', 'has been occurred', 'occurred', 'is occurred'],
        correctIndex: 2,
        explanationEn:
          '"Occur" is an intransitive verb and can never be used in the passive voice.',
        explanationZh:
          'occur（發生）為不及物動詞，英文中絕對不可寫成被動語態，因此選 occurred。',
      },
      {
        id: 'b14-q09',
        bookId: 14,
        skill: 'context',
        stemEn:
          'Every officer remembers the morning ______ the fleet commander pinned the unit citation on the squadron flag.',
        options: ['where', 'which', 'when', 'who'],
        correctIndex: 2,
        explanationEn:
          '"When" modifies the time noun "morning" and introduces a complete adjective clause.',
        explanationZh:
          '先行詞 morning 為時間，後方子句主詞受詞皆完整，須使用關係副詞 when。',
      },
      {
        id: 'b14-q10',
        bookId: 14,
        skill: 'vocabulary',
        stemEn:
          'The apartment advertisement states "$1,200 per month plus ______," meaning electricity and water are billed separately.',
        options: ['utilities', 'sideboys', 'citations', 'honor guards'],
        correctIndex: 0,
        explanationEn:
          '"Utilities" refers to essential building services such as water, electricity, gas, and trash collection.',
        explanationZh:
          'plus utilities 表示租金不包含水、電、瓦斯等公用設施費用，須由住戶另付。',
      },
      {
        id: 'b14-q11',
        bookId: 14,
        skill: 'tense',
        stemEn:
          'Those confidential ceremony guest lists ______ left unattended on the quarterdeck desk last evening.',
        options: ['should not be', 'should not have been', 'must not being', 'ought not been'],
        correctIndex: 1,
        explanationEn:
          'Past criticism or regret in the passive voice uses "should not have been + past participle".',
        explanationZh:
          '針對昨晚已發生的疏失提出事後檢討，且主詞為受詞，應使用過去情態被動結構 should not have been left。',
      },
      {
        id: 'b14-q12',
        bookId: 14,
        skill: 'context',
        stemEn:
          'What does the official reading of a "citation" accomplish during a naval award ceremony?',
        options: [
          'It cancels the tenant’s off-base apartment lease.',
          'It assigns visiting officers to bachelor quarters.',
          'It schedules the next underway replenishment.',
          'It formally announces the specific accomplishments that earned the medal.',
        ],
        correctIndex: 3,
        explanationEn:
          'A military citation documents and publicly states the reasons a service member or unit is being honored.',
        explanationZh:
          '嘉獎令／表彰狀（citation）的作用是在頒獎典禮上正式宣讀受獎官兵或單位的具體功績。',
      },
      {
        id: 'b14-q13',
        bookId: 14,
        skill: 'grammar',
        stemEn:
          'Three new language labs ______ in the DLIELC annex before the next cohort arrives in September.',
        options: ['will open to', 'will have been open', 'will be opened', 'are opening to'],
        correctIndex: 2,
        explanationEn:
          'Labs cannot open themselves in this administrative sense; future passive "will be opened" expresses the scheduled completion.',
        explanationZh:
          '語言教室是被啟用的對象，搭配未來時間子句 arrives in September，應使用未來簡單被動式 will be opened。',
      },
      {
        id: 'b14-q14',
        bookId: 14,
        skill: 'context',
        stemEn:
          'Why did the housing office delay issuing a certificate of occupancy for the newly painted quarters?',
        options: [
          'The admiral’s change of command was scheduled for Friday.',
          'The smoke detectors had not yet been tested by fire safety personnel.',
          'The bosun pipe needed polishing before the ceremony.',
          'The tenants had already signed a two-year lease.',
        ],
        correctIndex: 1,
        explanationEn:
          'Fire safety inspections must be passed before an occupancy certificate can legally be issued.',
        explanationZh:
          '消防偵煙器尚未經過安檢測試，直接符合建築物無法核發入住許可（occupancy）的邏輯。',
      },
      {
        id: 'b14-q15',
        bookId: 14,
        skill: 'context',
        stemEn:
          'A visitor hears the shrill, rising notes of a ______ as a two-star admiral steps onto the quarterdeck. What is happening?',
        options: [
          'Traditional naval piping honors are being rendered to the visiting flag officer.',
          'An emergency abandonment drill is starting.',
          'A security deposit is being returned.',
          'The ship is requesting fuel backorders from shore.',
        ],
        correctIndex: 0,
        explanationEn:
          'The bosun pipe is traditionally sounded aboard warships to honor flag officers coming aboard or departing.',
        explanationZh:
          '海軍帆纜哨笛（bosun pipe）的鳴音是用於在梯口恭迎或歡送將官的傳統艦艇禮節。',
      },
    ],
  },
  {
    id: 15,
    level: 3,
    track: 'reserve',
    titleEn: 'ALC Book 15: Unreal Conditionals & Overseas TDY',
    titleZh: 'ALC 第 15 冊：第二條件句、過去未實現計畫與海外出差',
    eclTarget: '44–49',
    primaryTense: 'Type 2 Unreal Conditionals & Future-in-the-Past (was going to)',
    themeSummaryZh:
      '第 15 冊聚焦與現在或未來事實相反的第二條件句（If + V2/were, would + V）、搭配 wish 的假設語氣，以及用來表達「原本打算做卻臨時生變」的 was/were going to 句型。主題結合海外臨時出差（TDY）、海關簽證、差旅核銷與艦隊靠港休假（port call / liberty）。',
    navyNoteZh:
      '艦艇遠航（WestPac / 敦睦遠航）靠港期間，官兵需處理外幣兌換、領事館聯繫、登艦管制與岸上休假（liberty）規定。在撰寫應變想定簡報（What-if briefing）時，正確運用第二條件句能清楚呈現尚未發生但需預作規劃的假設情境。',
    patterns: [
      {
        id: 'b15-p1',
        titleEn: 'Type 2 Unreal Conditional: If + V2 / were, would + V',
        titleZh: '第二條件句：與現在或未來事實相反的假設',
        tenseTag: 'Type 2 Conditional',
        formula: 'If + S + V2 (were for all subjects), S + would/could/might + V',
        affirmative:
          'If the consulate issued our visas sooner, the exchange team would depart on Monday’s flight.',
        negative:
          'If I were in your boots, I would not exchange all my currency at the airport counter.',
        question:
          'Where would the frigate make a port call if the typhoon forced a route change?',
        shortAnswer: 'It would probably divert to Okinawa.',
        explanationZh:
          '第二條件句用來描述「與現在事實相反」或「未來不太可能發生」的假設情境。If 子句一律用過去式動詞，且 be 動詞在正式美軍英語與 ECL 測驗中，不分人稱一律用 were（If I were / If he were）；主要子句則用 would / could / might + 原形動詞。',
        pitfallZh:
          '絕對禁止在 If 子句內放入 would（錯誤：If I would have more per diem, I would stay closer to base. 正確：If I had more per diem...）。注意這裡的過去式並不表示「過去時間」，而是表示「非真實／假設距離」。',
      },
      {
        id: 'b15-p2',
        titleEn: 'Future-in-the-Past: was / were going to + V',
        titleZh: '過去未來式：原本打算但未實現的計畫（was going to）',
        tenseTag: 'was going to',
        formula: 'S + was/were going to + V (often followed by but + past reality)',
        affirmative:
          'We were going to tour the naval museum during our layover, but fog delayed the connecting flight.',
        negative:
          'The finance clerk wasn’t going to process the reimbursement until receipts were attached.',
        question:
          'Were you going to request extra liberty hours before the embarkation schedule moved up?',
        shortAnswer: 'Yes, I was, but now we have to sail early.',
        explanationZh:
          'was / were going to + 原形動詞用來表達「過去曾經打算要做某事，但後來因故取消或改變」。句尾通常搭配 but 子句說明實際發生的轉折。',
        pitfallZh:
          '時態一致性考點：表達「原本計畫要做」時，若後方轉折是過去式（but it rained / but the flight was canceled），前方務必用 was/were going to，而非 am/are going to。',
      },
      {
        id: 'b15-p3',
        titleEn: 'Present Wishes: wish + V2 / were',
        titleZh: '表達與現在事實相反的願望（wish 假設語氣）',
        tenseTag: 'Unreal Wish (Present)',
        formula: 'S + wish(es) + (that) + S + V2 / were / could + V',
        affirmative:
          'I wish our TDY itinerary allowed one free afternoon to visit the maritime academy.',
        negative:
          'The travelers wish they weren’t stuck in a seven-hour layover at the terminal.',
        question:
          'Do you ever wish you spoke fluent Japanese during joint port calls?',
        shortAnswer: 'Yes, I really wish I did.',
        explanationZh:
          'wish 後方接名詞子句表達對現況的遺憾或渴望改變時，與第二條件句相同，動詞必須退一階為過去式（were / had / could + V）。',
        pitfallZh:
          '常見錯誤是把 wish 後面的動詞維持現在式（錯誤：I wish I have a window bunk. 正確：I wish I had a window bunk.）。若主詞想表達自己對未來的期望，請用 hope + will，勿混用 wish。',
      },
    ],
    vocabulary: [
      {
        id: 'b15-v01',
        bookId: 15,
        lessonNumber: 1,
        word: 'itinerary',
        pos: 'n.',
        ipa: '/aɪˈtɪnəˌrɛri/',
        meaningZh: '行程表；差旅路線',
        definitionEn: 'A detailed written plan of a journey, listing dates, flights, hotels, and stops.',
        category: 'Weather & Travel',
        collocations: ['travel itinerary', 'revised itinerary'],
        exampleEn: 'Please print two copies of your TDY itinerary before clearing base transportation.',
        exampleZh: '辦理基地交通處手續前，請先列印兩份你的臨時出差行程表。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v02',
        bookId: 15,
        lessonNumber: 1,
        word: 'per diem',
        pos: 'n. / adv.',
        ipa: '/pər ˈdiəm/',
        meaningZh: '每日差旅津貼；日支費',
        definitionEn: 'A fixed daily allowance granted to military personnel to cover meals and incidental expenses on TDY.',
        category: 'Finance & Admin',
        collocations: ['daily per diem', 'per diem rate'],
        exampleEn: 'The per diem rate in Tokyo is significantly higher than at rural stateside bases.',
        exampleZh: '東京的每日差旅津貼標準明顯高於美國本土偏遠基地。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v03',
        bookId: 15,
        lessonNumber: 1,
        word: 'reimbursement',
        pos: 'n.',
        ipa: '/ˌriɪmˈbɜrsmənt/',
        meaningZh: '核銷；費用歸墊',
        definitionEn: 'Repayment of approved out-of-pocket expenses spent during official duty or travel.',
        category: 'Finance & Admin',
        collocations: ['travel reimbursement', 'claim reimbursement'],
        exampleEn: 'Keep every taxi receipt so you can claim full reimbursement upon returning to Taipei.',
        exampleZh: '請保留每一張計程車收據，以便返抵台北後申請全額核銷歸墊。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v04',
        bookId: 15,
        lessonNumber: 2,
        word: 'customs',
        pos: 'n.',
        ipa: '/ˈkʌstəmz/',
        meaningZh: '海關；入關檢查',
        definitionEn: 'The government agency that checks baggage, declarations, and restricted goods entering a country.',
        category: 'Weather & Travel',
        collocations: ['clear customs', 'customs declaration'],
        exampleEn: 'All defense delegates cleared customs quickly after presenting their official passports.',
        exampleZh: '所有國防代表團成員出示公務護照後，迅速完成海關通關。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v05',
        bookId: 15,
        lessonNumber: 2,
        word: 'layover',
        pos: 'n.',
        ipa: '/ˈleɪˌoʊvər/',
        meaningZh: '轉機停留；中轉等候時間',
        definitionEn: 'A short stop between connecting flights or legs of a trip.',
        category: 'Weather & Travel',
        collocations: ['four-hour layover', 'overnight layover'],
        exampleEn: 'Our itinerary includes a five-hour layover in Dallas before flying on to San Antonio.',
        exampleZh: '我們的行程包含在達拉斯停留五小時轉機，再飛往聖安東尼奧。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v06',
        bookId: 15,
        lessonNumber: 2,
        word: 'consulate',
        pos: 'n.',
        ipa: '/ˈkɑnsələt/',
        meaningZh: '領事館',
        definitionEn: 'A diplomatic office in a foreign city that assists citizens and issues visas.',
        category: 'Weather & Travel',
        collocations: ['report to the consulate', 'visiting consulate'],
        exampleEn: 'If a service member loses a passport abroad, the nearest consulate can issue an emergency replacement.',
        exampleZh: '若官兵在海外遺失護照，最近的領事館可核發緊急補發文件。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v07',
        bookId: 15,
        lessonNumber: 3,
        word: 'liberty',
        pos: 'n.',
        ipa: '/ˈlɪbərti/',
        meaningZh: '上岸休假；海軍外出假',
        definitionEn: 'Authorized short-term off-duty time ashore for naval personnel, usually ending before the next watch.',
        category: 'Naval & Maritime',
        collocations: ['shore liberty', 'liberty expires'],
        exampleEn: 'Shore liberty expires at 2300 sharp, so all sailors must return aboard via the liberty boat.',
        exampleZh: '上岸休假準時於 2300 結束，所有水兵必須搭乘交通艇返艦。',
        isNavySpecial: true,
      },
      {
        id: 'b15-v08',
        bookId: 15,
        lessonNumber: 3,
        word: 'port call',
        pos: 'n. phr.',
        ipa: '/ˈpɔrt ˌkɔl/',
        meaningZh: '靠港停留；訪港靠泊',
        definitionEn: 'A scheduled stop by a naval ship at a foreign or domestic harbor for rest, diplomacy, or resupply.',
        category: 'Naval & Maritime',
        collocations: ['goodwill port call', 'scheduled port call'],
        exampleEn: 'The training squadron made a three-day goodwill port call before heading back across the strait.',
        exampleZh: '訓練支隊在橫渡海峽返航前，進行了為期三天的敦睦靠港訪問。',
        isNavySpecial: true,
      },
      {
        id: 'b15-v09',
        bookId: 15,
        lessonNumber: 3,
        word: 'embarkation',
        pos: 'n.',
        ipa: '/ˌɛmbɑrˈkeɪʃən/',
        meaningZh: '登艦；裝載啟航',
        definitionEn: 'The process of boarding troops, passengers, or vehicles onto a ship or aircraft for departure.',
        category: 'Naval & Maritime',
        collocations: ['embarkation roster', 'embarkation pier'],
        exampleEn: 'Marine observers checked their gear at Pier 7 two hours prior to embarkation.',
        exampleZh: '陸戰隊觀察員在登艦前兩小時於七號碼頭完成裝備檢查。',
        isNavySpecial: true,
      },
      {
        id: 'b15-v10',
        bookId: 15,
        lessonNumber: 4,
        word: 'currency',
        pos: 'n.',
        ipa: '/ˈkɜrənsi/',
        meaningZh: '貨幣；通貨',
        definitionEn: 'The system of money officially used in a particular country.',
        category: 'Finance & Admin',
        collocations: ['foreign currency', 'local currency'],
        exampleEn: 'Sailors exchanged a small amount of dollars into local currency for buses and meals ashore.',
        exampleZh: '水兵們兌換了少量美元成當地貨幣，作為上岸搭車與用餐之用。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v11',
        bookId: 15,
        lessonNumber: 4,
        word: 'visa',
        pos: 'n.',
        ipa: '/ˈvizə/',
        meaningZh: '簽證',
        definitionEn: 'An official endorsement stamped in a passport permitting entry or stay in a foreign country.',
        category: 'Weather & Travel',
        collocations: ['official visa', 'multiple-entry visa'],
        exampleEn: 'Without a valid entry visa, the liaison officer cannot board the commercial flight.',
        exampleZh: '若無有效入境簽證，聯絡官無法搭乘該班民航客機。',
        isNavySpecial: false,
      },
      {
        id: 'b15-v12',
        bookId: 15,
        lessonNumber: 4,
        word: 'bunk',
        pos: 'n.',
        ipa: '/bʌŋk/',
        meaningZh: '艦上臥鋪；軍用上下舖',
        definitionEn: 'A narrow built-in bed or berth stacked inside a ship’s berthing compartment or barracks.',
        category: 'Naval & Maritime',
        collocations: ['top bunk', 'secure a bunk'],
        exampleEn: 'New ensigns quickly learn to stow their seabags neatly beneath the lower bunk.',
        exampleZh: '新任少尉很快就學會把黃埔袋整齊收納在下層臥鋪底下。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b15-q01',
        bookId: 15,
        skill: 'grammar',
        stemEn:
          'If the exchange detachment ______ more funding this quarter, it would schedule an extra week of simulator training.',
        options: ['has', 'would have', 'had', 'will have'],
        correctIndex: 2,
        explanationEn:
          'In Type 2 unreal conditionals, the if-clause uses the simple past ("had"), never "would".',
        explanationZh:
          '第二條件句的 if 子句必須使用過去簡單式（had），不可放入 would。',
      },
      {
        id: 'b15-q02',
        bookId: 15,
        skill: 'tense',
        stemEn:
          'I ______ visit the consulate Tuesday morning, but my connecting flight was canceled due to ice on the runway.',
        options: ['am going to', 'went to', 'will be going to', 'was going to'],
        correctIndex: 3,
        explanationEn:
          '"Was going to + base verb" expresses a past intention or plan that was interrupted or canceled.',
        explanationZh:
          'was going to + 原形動詞專門表達過去原本打算執行、但因故（航班取消）而未能實現的計畫。',
      },
      {
        id: 'b15-q03',
        bookId: 15,
        skill: 'grammar',
        stemEn:
          'If LT Lin ______ in charge of the embarkation roster, he wouldn’t allow uninspected bags onto the launch.',
        options: ['were', 'would be', 'is', 'has been'],
        correctIndex: 0,
        explanationEn:
          'In formal Type 2 conditionals, "were" is used for all subjects—including singular third-person subjects like "LT Lin".',
        explanationZh:
          '正式的第二條件句中，be 動詞不分主詞單複數與人稱，一律使用 were。',
      },
      {
        id: 'b15-q04',
        bookId: 15,
        skill: 'vocabulary',
        stemEn:
          'After returning from the two-week TDY in Texas, you must attach hotel receipts to file your travel ______.',
        options: ['layover', 'reimbursement', 'bunk', 'embarkation'],
        correctIndex: 1,
        explanationEn:
          '"Reimbursement" means official repayment for authorized travel expenses paid out of pocket.',
        explanationZh:
          'reimbursement 指檢附收據申請公務差旅費用的核銷與歸墊。',
      },
      {
        id: 'b15-q05',
        bookId: 15,
        skill: 'tense',
        stemEn:
          'Many junior sailors wish they ______ to sleep on the upper bunk next to the noisy ventilation shaft.',
        options: ['haven’t had', 'don’t have', 'won’t have', 'didn’t have'],
        correctIndex: 3,
        explanationEn:
          'Wishes about an undesirable present situation require the simple past ("didn’t have").',
        explanationZh:
          'wish 後方表達與現在事實相反的願望時，動詞須退為過去式 didn’t have。',
      },
      {
        id: 'b15-q06',
        bookId: 15,
        skill: 'vocabulary',
        stemEn:
          'Because the flight from Taipei to San Antonio wasn’t direct, our team endured a six-hour ______ in Seattle.',
        options: ['port call', 'per diem', 'layover', 'consulate'],
        correctIndex: 2,
        explanationEn:
          'A "layover" is the waiting period between connecting flights during air travel.',
        explanationZh:
          'layover 指搭乘轉機航班時，在中轉機場所需等候的停留時間。',
      },
      {
        id: 'b15-q07',
        bookId: 15,
        skill: 'context',
        stemEn:
          'Commander Davis: "We’re losing the afternoon breeze." — Navigator: "What ______ if we moved our port call up by twelve hours?"',
        options: ['would happen', 'happened', 'happens', 'will happen'],
        correctIndex: 0,
        explanationEn:
          'The if-clause uses past simple ("moved"), so the Type 2 result clause must use "would happen".',
        explanationZh:
          'if 子句採用過去式 moved 作為假設，主要疑問子句應配合使用 would happen。',
      },
      {
        id: 'b15-q08',
        bookId: 15,
        skill: 'vocabulary',
        stemEn:
          'Shore ______ expires strictly at 2200 tonight; anyone missing the final motor launch will be marked absent.',
        options: ['currency', 'liberty', 'reimbursement', 'itinerary'],
        correctIndex: 1,
        explanationEn:
          '"Liberty" is the standard naval term for authorized short-term off-duty time ashore.',
        explanationZh:
          'liberty 為海軍術語，指艦艇靠港時官兵獲准離艦上岸的短期休假。',
      },
      {
        id: 'b15-q09',
        bookId: 15,
        skill: 'grammar',
        stemEn:
          'If I ______ a direct flight, I wouldn’t miss the afternoon customs briefing at Lackland.',
        options: ['could book', 'can book', 'would book', 'will book'],
        correctIndex: 0,
        explanationEn:
          'Use "could + base verb" inside an unreal Type 2 if-clause to express hypothetical ability.',
        explanationZh:
          '第二條件句的 if 子句可用 could + 原形動詞表達「假使我能…」的假設能力。',
      },
      {
        id: 'b15-q10',
        bookId: 15,
        skill: 'tense',
        stemEn:
          'They were going to exchange dollars at the port booth, ______ they discovered the rate inside town was much better.',
        options: ['so', 'because', 'but', 'if'],
        correctIndex: 2,
        explanationEn:
          '"Was/were going to" indicating an unfulfilled plan is characteristically contrasted using "but".',
        explanationZh:
          'were going to 表達原本的打算，後方通常用轉折連接詞 but 引出實際改變計畫的原因。',
      },
      {
        id: 'b15-q11',
        bookId: 15,
        skill: 'vocabulary',
        stemEn:
          'The travel office pays officers a daily ______ to cover meals and incidental expenses while attending courses away from home station.',
        options: ['customs', 'embarkation', 'visa', 'per diem'],
        correctIndex: 3,
        explanationEn:
          '"Per diem" is a standardized daily allowance covering food and incidental travel costs on TDY.',
        explanationZh:
          'per diem 是軍方及政府機關出差時發給的每日膳雜津貼（日支費）。',
      },
      {
        id: 'b15-q12',
        bookId: 15,
        skill: 'context',
        stemEn:
          'A cadet loses his official passport two days before flying home from a foreign city. Where should he go first for an emergency document?',
        options: [
          'The hotel’s currency counter',
          'His country’s nearest consulate',
          'The ship’s lower cargo hold',
          'The airport baggage layover lounge',
        ],
        correctIndex: 1,
        explanationEn:
          'A consulate assists citizens abroad and issues emergency travel documents when passports are lost.',
        explanationZh:
          '海外遺失護照時，應立即聯繫本國最近的領事館（consulate）申請緊急旅行文件。',
      },
      {
        id: 'b15-q13',
        bookId: 15,
        skill: 'tense',
        stemEn:
          'Captain Wu wishes the overseas port call ______ postponed another day so the cadets could attend the joint reception.',
        options: ['isn’t', 'wouldn’t', 'hasn’t been', 'were'],
        correctIndex: 3,
        explanationEn:
          'In the context of "could attend," using "were" matches formal present-unreal wish grammar (were postponed).',
        explanationZh:
          '搭配 wish 表達與現況相反的願望，正式寫法應選過去假設語氣的 were（was/were postponed）。',
      },
      {
        id: 'b15-q14',
        bookId: 15,
        skill: 'context',
        stemEn:
          'Officer: "Did you remember to change your flight on the itinerary?" — Aide: "I ______, but the airline portal went offline for maintenance."',
        options: ['was going to', 'am going to', 'would go to', 'have gone to'],
        correctIndex: 0,
        explanationEn:
          '"I was going to" concisely explains an unfulfilled intention right before "but" introduces the obstacle.',
        explanationZh:
          '簡答「我本來要改的，但系統維護中」最精準的道地表達為 I was going to。',
      },
      {
        id: 'b15-q15',
        bookId: 15,
        skill: 'context',
        stemEn:
          'What does an "official visa" let a military officer do when arriving on TDY?',
        options: [
          'Bypass all safety briefs aboard the ship.',
          'Skip paying for meals beyond per diem limits.',
          'Legally enter a foreign country for government-authorized duty.',
          'Claim extra liberty hours without the commander’s signature.',
        ],
        correctIndex: 2,
        explanationEn:
          'An official visa grants authorized legal entry into a foreign country for government or military assignments.',
        explanationZh:
          '公務簽證（official visa）授權軍官合法入境外國執行公務或參訓。',
      },
    ],
  },
  {
    id: 16,
    level: 3,
    track: 'reserve',
    titleEn: 'ALC Book 16: Past Modals, Leadership & Aviation',
    titleZh: 'ALC 第 16 冊：過去情態助動詞、領導統御與艦載航空',
    eclTarget: '48–53',
    primaryTense: 'Past Modals (should have V-pp, had better) & Preferences (would rather)',
    themeSummaryZh:
      '第 16 冊進入進階推論與建言領域，重點包括過去情態助動詞（should have / must have / might have + V-pp）、具警告意味的 had better (not) + V，以及區分同主詞與異主詞的偏好句型 would rather。主題橫跨領導統御與問責、醫療檢傷與失溫處置，以及艦載航空飛行甲板作業。',
    navyNoteZh:
      '飛行甲板（flight deck）與艦橋當值（bridge watch）屬於零容錯環境，事後檢討會（debrief）常以 should have + V-pp 分析應改進之處，以 must have + V-pp 推斷故障原因；而緊急狀況則用 had better 發出立即警告。',
    patterns: [
      {
        id: 'b16-p1',
        titleEn: 'Past Modals: should have / must have / could have + V-pp',
        titleZh: '過去情態助動詞：檢討、強烈推論與可能性',
        tenseTag: 'Past Modals (should/must/could have V-pp)',
        formula: 'S + should / must / might / could + have + V-pp',
        affirmative:
          'The junior pilot should have double-checked the altimeter setting before entering heavy turbulence.',
        negative:
          'The deck crew shouldn’t have stayed on the exposed flight deck without hearing protection.',
        question:
          'Could the sensor alert have been triggered by salt spray rather than mechanical failure?',
        shortAnswer: 'Yes, it might have been.',
        explanationZh:
          'should have + V-pp 表示過去應該做卻沒做（事後責備或後悔）；must have + V-pp 表示對過去事件極高把握的邏輯推論（一定是…）；could / might have + V-pp 表示過去可能發生或原本有能力卻未做。',
        pitfallZh:
          '高頻考點：must have + V-pp 表「過去的推論」，不可誤用為「過去的義務」（過去義務應使用 had to）。同時注意助動詞後一律用原形 have，絕不可寫成 should has 或 must had。',
      },
      {
        id: 'b16-p2',
        titleEn: 'Strong Advice & Warning: had better (not) + V',
        titleZh: '強烈建議與警告：had better (not)',
        tenseTag: 'had better',
        formula: 'S + had better (’d better) + (not) + V (base form)',
        affirmative:
          'The rescue team had better treat the sailor for hypothermia before his core temperature drops further.',
        negative:
          'You’d better not skip the pre-flight briefing, or the squadron commander will ground your sortie.',
        question:
          'Had we better divert to the alternate airfield before the ceiling drops below minimums?',
        shortAnswer: 'Yes, we’d better.',
        explanationZh:
          'had better 雖含過去式字形 had，但語意完全指向「現在或即將發生的未來」，語氣比 should 更強烈，隱含「如果不這麼做就會有不良後果」。否定形是 had better not + 原形動詞。',
        pitfallZh:
          '兩大陷阱：(1) 否定不可寫成 hadn’t better 或 don’t had better，只能寫 had better not；(2) 後方不接 to（錯誤：had better to leave），只能接原形動詞（had better leave）。',
      },
      {
        id: 'b16-p3',
        titleEn: 'Expressing Preferences: would rather',
        titleZh: '表達偏好：would rather（同主詞與異主詞）',
        tenseTag: 'would rather',
        formula: 'Same subj: S + would rather + (not) + V (than + V) | Diff subj: S + would rather + S2 + V2 (were)',
        affirmative:
          'I would rather delegate routine paperwork to a reliable petty officer than miss the bridge watch.',
        negative:
          'The flight surgeon would rather the fatigued crew not fly a second night sortie today.',
        question:
          'Would you rather take the morning helicopter shuttle or wait for the weather to clear?',
        shortAnswer: 'I’d rather wait for the weather to clear.',
        explanationZh:
          '當偏好與執行動作的主詞相同時，would rather 後接原形動詞（可搭配 than + 原形動詞）；當後面換成另一個主詞（S2）時，表示「希望對方做／不做某事」，必須使用過去假設語氣（V2 / didn’t + V）。',
        pitfallZh:
          'ECL 經典區分題：would rather 後面絕不加 to（錯誤：would rather to stay），且異主詞句不可用現在式（錯誤：I’d rather he checks the gauge；正確：I’d rather he checked the gauge）。',
      },
    ],
    vocabulary: [
      {
        id: 'b16-v01',
        bookId: 16,
        lessonNumber: 1,
        word: 'accountability',
        pos: 'n.',
        ipa: '/əˌkaʊntəˈbɪləti/',
        meaningZh: '問責制；責任歸屬',
        definitionEn: 'The obligation of leaders and personnel to take responsibility for their decisions and actions.',
        category: 'Ranks & Personnel',
        collocations: ['personnel accountability', 'strict accountability'],
        exampleEn: 'Maintaining strict accountability during a drill ensures no sailor is left behind.',
        exampleZh: '演訓期間嚴格落實人員清點與責任歸屬，能確保沒有任何水兵落隊。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v02',
        bookId: 16,
        lessonNumber: 1,
        word: 'delegate',
        pos: 'v.',
        ipa: '/ˈdɛləˌɡeɪt/',
        meaningZh: '授權；委派任務',
        definitionEn: 'To entrust authority or specific duties to a qualified subordinate.',
        category: 'Ranks & Personnel',
        collocations: ['delegate authority', 'delegate tasks'],
        exampleEn: 'Effective department heads learn to delegate routine checks without losing oversight.',
        exampleZh: '高效率的部門主官懂得委派例行檢查，同時不失監督掌握。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v03',
        bookId: 16,
        lessonNumber: 1,
        word: 'morale',
        pos: 'n.',
        ipa: '/məˈræl/',
        meaningZh: '士氣；精神狀態',
        definitionEn: 'The confidence, enthusiasm, and discipline shared by a unit or group.',
        category: 'Ranks & Personnel',
        collocations: ['boost morale', 'high morale'],
        exampleEn: 'Hot meals and regular mail deliveries dramatically boost crew morale during long deployments.',
        exampleZh: '熱食與定期郵件投遞在長期遠航部署期間能大幅提振艦員士氣。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v04',
        bookId: 16,
        lessonNumber: 2,
        word: 'hypothermia',
        pos: 'n.',
        ipa: '/ˌhaɪpoʊˈθɜrmiə/',
        meaningZh: '失溫症；低體溫',
        definitionEn: 'A dangerous medical condition in which body temperature falls well below normal after cold exposure.',
        category: 'Medical & Fitness',
        collocations: ['severe hypothermia', 'prevent hypothermia'],
        exampleEn: 'Rescue swimmers monitor rescued mariners closely for early signs of hypothermia.',
        exampleZh: '救難泳士會密切監測獲救人員是否出現失溫症的早期徵兆。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v05',
        bookId: 16,
        lessonNumber: 2,
        word: 'triage',
        pos: 'n. / v.',
        ipa: '/triˈɑʒ/',
        meaningZh: '檢傷分類',
        definitionEn: 'The process of prioritizing patients for treatment according to the severity of their injuries.',
        category: 'Medical & Fitness',
        collocations: ['mass-casualty triage', 'triage station'],
        exampleEn: 'Corpsemen set up a triage station inside the hangar bay during the mass-casualty drill.',
        exampleZh: '醫護兵在大量傷患演練期間於機庫內設立檢傷分類站。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v06',
        bookId: 16,
        lessonNumber: 2,
        word: 'fatigue',
        pos: 'n.',
        ipa: '/fəˈtiɡ/',
        meaningZh: '疲勞；過度勞累',
        definitionEn: 'Extreme physical or mental exhaustion resulting from prolonged stress, labor, or lack of sleep.',
        category: 'Medical & Fitness',
        collocations: ['crew fatigue', 'combat fatigue'],
        exampleEn: 'Flight surgeons closely track watch rotation hours to prevent pilot fatigue.',
        exampleZh: '航空醫官嚴密追蹤輪值時數，以防止飛行員過度疲勞。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v07',
        bookId: 16,
        lessonNumber: 3,
        word: 'altimeter',
        pos: 'n.',
        ipa: '/ælˈtɪmətər/',
        meaningZh: '高度計',
        definitionEn: 'An aircraft instrument that measures altitude above sea level or terrain.',
        category: 'Maintenance & Tech',
        collocations: ['radar altimeter', 'reset the altimeter'],
        exampleEn: 'The copilot noticed the barometric altimeter lagged slightly during the rapid descent.',
        exampleZh: '副駕駛注意到氣壓高度計在快速下降過程中略有遲滯。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v08',
        bookId: 16,
        lessonNumber: 3,
        word: 'turbulence',
        pos: 'n.',
        ipa: '/ˈtɜrbjələns/',
        meaningZh: '亂流；湍流',
        definitionEn: 'Irregular, violent movement of air or water causing sudden bumps in flight.',
        category: 'Weather & Travel',
        collocations: ['severe turbulence', 'encounter turbulence'],
        exampleEn: 'Crew members fastened their harnesses after the transport encountered severe turbulence over the mountains.',
        exampleZh: '運輸機飛越山區遭遇劇烈亂流後，機組人員迅速繫緊安全帶。',
        isNavySpecial: false,
      },
      {
        id: 'b16-v09',
        bookId: 16,
        lessonNumber: 3,
        word: 'flight deck',
        pos: 'n. phr.',
        ipa: '/ˈflaɪt ˌdɛk/',
        meaningZh: '飛行甲板',
        definitionEn: 'The upper landing and launch platform aboard an aircraft carrier, amphibious ship, or frigate.',
        category: 'Naval & Maritime',
        collocations: ['clear the flight deck', 'flight deck crew'],
        exampleEn: 'Every sailor working on the flight deck wears color-coded jerseys to identify their duty.',
        exampleZh: '每位在飛行甲板作業的水兵皆穿著不同顏色的背心，以區分其執勤任務。',
        isNavySpecial: true,
      },
      {
        id: 'b16-v10',
        bookId: 16,
        lessonNumber: 4,
        word: 'bridge watch',
        pos: 'n. phr.',
        ipa: '/ˈbrɪdʒ ˌwɑtʃ/',
        meaningZh: '艦橋當值',
        definitionEn: 'Assigned duty hours spent on the ship’s bridge monitoring navigation, steering, and radar contacts.',
        category: 'Naval & Maritime',
        collocations: ['stand bridge watch', 'relieve the bridge watch'],
        exampleEn: 'ENS Lin stood a four-hour mid-night bridge watch during the strait transit.',
        exampleZh: '林少尉在通過海峽期間擔任了四小時的午夜艦橋當值。',
        isNavySpecial: true,
      },
      {
        id: 'b16-v11',
        bookId: 16,
        lessonNumber: 4,
        word: 'sortie',
        pos: 'n.',
        ipa: '/ˈsɔrti/',
        meaningZh: '飛行架次；出擊任務',
        definitionEn: 'A single operational flight or mission launched by a military aircraft.',
        category: 'Naval & Maritime',
        collocations: ['training sortie', 'abort a sortie'],
        exampleEn: 'The naval aviation detachment logged fourteen maritime patrol sorties in five days.',
        exampleZh: '海軍航空分遣隊在五天內記錄了十四架次海上巡邏飛行任務。',
        isNavySpecial: true,
      },
      {
        id: 'b16-v12',
        bookId: 16,
        lessonNumber: 4,
        word: 'ditching',
        pos: 'n.',
        ipa: '/ˈdɪtʃɪŋ/',
        meaningZh: '迫降海面；水上迫降',
        definitionEn: 'A controlled emergency landing of an aircraft on open water.',
        category: 'Naval & Maritime',
        collocations: ['ditching drill', 'emergency ditching'],
        exampleEn: 'All helicopter passengers practice underwater egress once a year in case of ditching.',
        exampleZh: '所有直升機乘員每年皆接受一次水下逃生訓練，以應對迫降海面的風險。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b16-q01',
        bookId: 16,
        skill: 'tense',
        stemEn:
          'The deck is completely soaked and the lifeboat covers are flapping wildly; a squall ______ passed through while we were below.',
        options: ['should have', 'would rather', 'had better', 'must have'],
        correctIndex: 3,
        explanationEn:
          'Strong logical deduction about a past event based on clear physical evidence uses "must have + past participle".',
        explanationZh:
          '依據眼前明確的證據（甲板全濕、救生艇帆布狂拍）對過去事件做出極高把握的推論，應使用 must have + V-pp。',
      },
      {
        id: 'b16-q02',
        bookId: 16,
        skill: 'grammar',
        stemEn:
          'The flight surgeon warned that the watch team ______ ignore the early warning signs of pilot fatigue.',
        options: ['had better not', 'hadn’t better', 'don’t had better', 'had better not to'],
        correctIndex: 0,
        explanationEn:
          'The negative form of "had better" is strictly "had better not + bare infinitive".',
        explanationZh:
          'had better 的否定形固定為 had better not + 原形動詞，不可加 to，也不可把 had 改成 hadn’t。',
      },
      {
        id: 'b16-q03',
        bookId: 16,
        skill: 'grammar',
        stemEn:
          'I would rather the supply officer ______ the helicopter spare parts today instead of waiting until Monday.',
        options: ['orders', 'ordered', 'will order', 'to order'],
        correctIndex: 1,
        explanationEn:
          'When "would rather" introduces a different subject ("the supply officer"), use the past subjunctive ("ordered").',
        explanationZh:
          'would rather 後方若接「不同主詞（the supply officer）」，動詞必須使用過去式假設語氣（ordered）。',
      },
      {
        id: 'b16-q04',
        bookId: 16,
        skill: 'vocabulary',
        stemEn:
          'After three ships rescued sailors from icy winter waters, medics immediately checked every survivor for ______.',
        options: ['morale', 'turbulence', 'hypothermia', 'altimeter'],
        correctIndex: 2,
        explanationEn:
          '"Hypothermia" is dangerously low body temperature caused by prolonged exposure to cold water or air.',
        explanationZh:
          'hypothermia（失溫症）指落入冰冷海水或暴露於低溫後導致的體溫過低危機。',
      },
      {
        id: 'b16-q05',
        bookId: 16,
        skill: 'tense',
        stemEn:
          'You ______ verified the altimeter calibration before launching into zero-visibility fog; it was an avoidable risk.',
        options: ['must', 'should have', 'had better', 'will have'],
        correctIndex: 1,
        explanationEn:
          '"Should have + past participle" expresses regret or criticism over an action that was neglected in the past.',
        explanationZh:
          'should have + V-pp 用於事後檢討「當時本應該做卻沒有做到」的行為。',
      },
      {
        id: 'b16-q06',
        bookId: 16,
        skill: 'vocabulary',
        stemEn:
          'A seasoned executive officer knows how to ______ routine administrative tasks to capable petty officers so she can focus on strategy.',
        options: ['abort', 'resupply', 'ditch', 'delegate'],
        correctIndex: 3,
        explanationEn:
          '"Delegate" means entrusting tasks or authority to qualified subordinates.',
        explanationZh:
          'delegate（授權、委派）指將日常行政或特定任務交給適任的下屬執行。',
      },
      {
        id: 'b16-q07',
        bookId: 16,
        skill: 'context',
        stemEn:
          'Why did the commander cancel the third helicopter ______ of the afternoon?',
        options: [
          'The unit’s morale was unusually high.',
          'The hospital ship finished setting up triage tables early.',
          'Severe turbulence and low ceilings made flight deck operations unsafe.',
          'Accountability rosters matched perfectly.',
        ],
        correctIndex: 2,
        explanationEn:
          'Severe turbulence and low cloud ceilings directly compromise safe launch and recovery on a flight deck.',
        explanationZh:
          '劇烈亂流與過低雲高會嚴重危及飛行甲板起降安全，是取消該架次飛行任務（sortie）的合理原因。',
      },
      {
        id: 'b16-q08',
        bookId: 16,
        skill: 'grammar',
        stemEn:
          'Captain Huang would rather ______ an extra safety brief than rush a fatigued crew onto the flight deck.',
        options: ['hold', 'to hold', 'holding', 'held'],
        correctIndex: 0,
        explanationEn:
          'With the same subject, "would rather" is followed by the bare infinitive ("hold"), paired with "than + bare infinitive" ("rush").',
        explanationZh:
          '同主詞偏好句型中，would rather 後方直接接原形動詞（hold），並與 than 後方的原形動詞（rush）保持對稱。',
      },
      {
        id: 'b16-q09',
        bookId: 16,
        skill: 'tense',
        stemEn:
          'The hangar hatch was unlocked when I arrived, but Chief Wang was on leave; someone else ______ forgotten to latch it.',
        options: ['had better', 'should', 'might have', 'can'],
        correctIndex: 2,
        explanationEn:
          '"Might have + past participle" expresses a reasonable possibility about a past event.',
        explanationZh:
          '表達對過去事件的合理推測與可能性（可能是別人忘了鎖）時，使用 might have + V-pp。',
      },
      {
        id: 'b16-q10',
        bookId: 16,
        skill: 'vocabulary',
        stemEn:
          'During the mass-casualty exercise, medical corpsmen used color-coded tags at the ______ station to treat critical injuries first.',
        options: ['altimeter', 'triage', 'sortie', 'bridge watch'],
        correctIndex: 1,
        explanationEn:
          '"Triage" is the medical system of classifying patients by urgency so severe cases receive immediate care.',
        explanationZh:
          'triage（檢傷分類）指在大量傷患狀況下依據傷勢輕重排定急救優先順序。',
      },
      {
        id: 'b16-q11',
        bookId: 16,
        skill: 'tense',
        stemEn:
          'We ______ inspect the survival rafts right now; the typhoon warning just upgraded to Condition Two.',
        options: ['should have', 'must have', 'would rather have', 'had better'],
        correctIndex: 3,
        explanationEn:
          '"Had better + base verb" conveys urgent present/near-future advice with serious consequences if ignored.',
        explanationZh:
          '颱風警報剛升級，針對眼前刻不容緩的預防措施，應使用語氣強烈的 had better。',
      },
      {
        id: 'b16-q12',
        bookId: 16,
        skill: 'vocabulary',
        stemEn:
          'Helicopter crews complete underwater egress training annually so they can evacuate safely in the event of an ocean ______.',
        options: ['ditching', 'morale', 'fatigue', 'accountability'],
        correctIndex: 0,
        explanationEn:
          '"Ditching" refers to a controlled emergency landing of an aircraft on water.',
        explanationZh:
          'ditching 指航空器遭遇緊急狀況時於海面進行的迫降。',
      },
      {
        id: 'b16-q13',
        bookId: 16,
        skill: 'grammar',
        stemEn:
          'Not one cadet slept through the alarm; the instructor ______ turned the volume up to maximum.',
        options: ['would rather', 'must have', 'had better', 'ought'],
        correctIndex: 1,
        explanationEn:
          'Using "must have + past participle" logically explains a past cause from the observed outcome ("not one slept through").',
        explanationZh:
          '從「沒有任何一位學員睡過頭」的結果回推過去原因，須使用強烈推論的 must have。',
      },
      {
        id: 'b16-q14',
        bookId: 16,
        skill: 'context',
        stemEn:
          'CDR Brooks: "Should I approve a four-day port rest for the engineering division?" — XO: "Yes, sir; it will do wonders for ______."',
        options: ['turbulence', 'ditching', 'morale', 'altimeters'],
        correctIndex: 2,
        explanationEn:
          'Rest after hard duty directly improves a crew’s confidence and spirit ("morale").',
        explanationZh:
          '高強度值勤後安排四天港口休整，最直接有助於提振部門士氣（morale）。',
      },
      {
        id: 'b16-q15',
        bookId: 16,
        skill: 'context',
        stemEn:
          'During an officer debrief, what does the statement "We shouldn’t have delegated the fuel check without a final sign-off" imply?',
        options: [
          'The team plans to delegate more fuel checks tomorrow.',
          'The fuel check was never needed for the sortie.',
          'The officer prefers delegating to standing bridge watch.',
          'Delegating without verification was a past mistake that leadership regrets.',
        ],
        correctIndex: 3,
        explanationEn:
          '"Shouldn’t have + past participle" expresses hindsight regret or criticism of a past action.',
        explanationZh:
          'shouldn’t have + V-pp 代表事後反思與後悔，暗示「當初不應該在沒有最終簽核的情況下就把油料檢查委派出去」。',
      },
    ],
  },
  {
    id: 17,
    level: 3,
    track: 'reserve',
    titleEn: 'ALC Book 17: Tags, Embedded Questions & Causatives',
    titleZh: 'ALC 第 17 冊：附加問句、嵌入問句、分詞形容詞與使役動詞',
    eclTarget: '52–56',
    primaryTense: 'Tag Questions, Embedded Questions, -ing/-ed Adjectives & Causatives',
    themeSummaryZh:
      '第 17 冊是 儲備班衝刺精進門檻（ECL 65+）的語法樞紐，一次攻克四大高頻考點：反意附加問句（含特殊句型）、嵌入間接問句（直述語序）、情緒分詞形容詞（-ing vs. -ed），以及被動使役句（have / get + O + V-pp）。情境聚焦艦艇進塢大修、設備校準查核與嚴格作戰訓練。',
    navyNoteZh:
      '在跨軍種驗收與乾塢維修（dry dock overhaul）會議中，軍官常用嵌入問句提出禮貌查證（Could you confirm whether the sonar dome has been sealed?），並以被動使役句回報委外維修項目（We had the bulkhead repainted），表達精準且專業。',
    patterns: [
      {
        id: 'b17-p1',
        titleEn: 'Tag Questions & Embedded Questions',
        titleZh: '附加問句與嵌入間接問句（直述語序）',
        tenseTag: 'Tag & Embedded Questions',
        formula: 'Tag: + statement, - aux + pron? | Embedded: Intro + wh-/if/whether + S + V (NO inversion)',
        affirmative:
          'Nobody missed the hull inspection, did they? / Could you tell me when the dry dock gate opens?',
        negative:
          'I am on the watch bill tonight, aren’t I? / Let’s verify the readings before lunch, shall we?',
        question:
          'Do you know whether the discrepancy on page four has been resolved yet?',
        shortAnswer: 'I’m not sure if it has been resolved.',
        explanationZh:
          '附加問句遵循「前肯後否、前否後肯」，主詞須轉為代名詞；注意特殊變化：I am -> aren’t I、Let’s -> shall we、含 nobody / seldom / rarely 的句子視為否定，附加問句用肯定（did they / does he）。嵌入問句則必須將問句還原為「主詞＋動詞」的直述語序，不可再倒裝或留 do/does/did。',
        pitfallZh:
          'ECL 兩大必考地雷：(1) 錯誤倒裝嵌入問句（錯誤：Tell me where is the sonar room. 正確：Tell me where the sonar room is.）；(2) 誤判否定字詞的附加問句（錯誤：He seldom misses drill, doesn’t he? 正確：does he?）。',
      },
      {
        id: 'b17-p2',
        titleEn: 'Participial Adjectives: -ing vs. -ed',
        titleZh: '分詞形容詞：-ing（令人…）與 -ed（感到…）',
        tenseTag: 'Participial Adjectives (-ing/-ed)',
        formula: 'V-ing = causes the feeling (describing source/thing) | V-ed = experiences the feeling (person)',
        affirmative:
          'The grueling twelve-hour simulator exercise left every exhausted cadet motivated to improve.',
        negative:
          'The instructions were not confusing, so nobody felt disoriented during the drill.',
        question:
          'Did the visiting officers find the dry-dock overhaul briefing interesting or overwhelming?',
        shortAnswer: 'They found it extremely interesting.',
        explanationZh:
          '現在分詞形容詞（-ing，如 confusing、exhausting、interesting）描述「造成情緒或特質的來源」；過去分詞形容詞（-ed，如 confused、exhausted、interested）描述「承受情緒的人或動物的感受」。',
        pitfallZh:
          '人也可以用 -ing！當一個人本身「讓人覺得無聊或令人印象深刻」時，要說 He is boring / convincing；只有表達「他自己覺得無聊／被說服」時，才說 He is bored / convinced。',
      },
      {
        id: 'b17-p3',
        titleEn: 'Causative Verbs: have / get + O + V-pp (Passive)',
        titleZh: '使役動詞被動結構：have / get + 受詞 + V-pp',
        tenseTag: 'Causatives (have/get + O + V-pp)',
        formula: 'Passive: S + have/get + O + V-pp | Active: S + have + sb + V / get + sb + to V',
        affirmative:
          'The captain had the radar dome calibrated and got the damaged bulkhead welded before sea trials.',
        negative:
          'We haven’t had the sonar array tested yet because the shipyard crane is busy.',
        question:
          'Where did the squadron get its tactical radios repaired?',
        shortAnswer: 'At the depot maintenance shop.',
        explanationZh:
          '表示「委託／安排他人替自己完成某件事」時，用 have / get + 物體受詞 + 過去分詞（V-pp）。若受詞是執行動作的人（主動使役），則 have / make / let 後接原形動詞（have the technician check it），但 get 後須接不定詞 to V（get the technician to check it）。',
        pitfallZh:
          '考題常混搭主動與被動使役：get him checked（誤）vs. get him to check the valve（正）；get the valve to check（誤）vs. get the valve checked（正）。',
      },
    ],
    vocabulary: [
      {
        id: 'b17-v01',
        bookId: 17,
        lessonNumber: 1,
        word: 'discrepancy',
        pos: 'n.',
        ipa: '/dɪˈskrɛpənsi/',
        meaningZh: '差異；帳物不符／紀錄出入',
        definitionEn: 'An unexpected difference or lack of agreement between two records, counts, or facts.',
        category: 'Finance & Admin',
        collocations: ['minor discrepancy', 'resolve a discrepancy'],
        exampleEn: 'The audit team flagged a discrepancy between the paper manifest and actual crate count.',
        exampleZh: '稽核小組標記了紙本艙單與實際貨箱數量之間的帳物不符差異。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v02',
        bookId: 17,
        lessonNumber: 1,
        word: 'overhaul',
        pos: 'n. / v.',
        ipa: '/ˈoʊvərˌhɔl/',
        meaningZh: '大修；徹底檢修',
        definitionEn: 'A comprehensive inspection, repair, and rebuilding of machinery, vehicles, or ships.',
        category: 'Maintenance & Tech',
        collocations: ['major overhaul', 'scheduled overhaul'],
        exampleEn: 'The destroyer entered the shipyard for a nine-month propulsion and combat-system overhaul.',
        exampleZh: '這艘驅逐艦進入船廠進行為期九個月的推進與作戰系統大修。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v03',
        bookId: 17,
        lessonNumber: 1,
        word: 'calibrate',
        pos: 'v.',
        ipa: '/ˈkæləˌbreɪt/',
        meaningZh: '校準；校正',
        definitionEn: 'To adjust and mark an instrument accurately against a known standard.',
        category: 'Maintenance & Tech',
        collocations: ['calibrate sensors', 'precisely calibrated'],
        exampleEn: 'Technicians must calibrate the pressure gauges before starting the boiler test.',
        exampleZh: '技師必須在啟動鍋爐測試前完成壓力錶校準。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v04',
        bookId: 17,
        lessonNumber: 2,
        word: 'mandatory',
        pos: 'adj.',
        ipa: '/ˈmændəˌtɔri/',
        meaningZh: '強制的；必修／必參加的',
        definitionEn: 'Required by law, military regulation, or official command; not optional.',
        category: 'Classroom & Study',
        collocations: ['mandatory briefing', 'mandatory training'],
        exampleEn: 'Annual cyber-awareness training is mandatory for all active-duty and civilian staff.',
        exampleZh: '年度資安意識訓練為所有現役官兵與文職人員的必修課程。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v05',
        bookId: 17,
        lessonNumber: 2,
        word: 'verify',
        pos: 'v.',
        ipa: '/ˈvɛrəˌfaɪ/',
        meaningZh: '查證；核實',
        definitionEn: 'To confirm that information, measurements, or identities are accurate and true.',
        category: 'Operations & Routine',
        collocations: ['verify coordinates', 'independently verify'],
        exampleEn: 'Two officers must independently verify target coordinates before authorizing live fire.',
        exampleZh: '在批准實彈射擊前，兩名軍官必須各自獨立核實目標座標。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v06',
        bookId: 17,
        lessonNumber: 2,
        word: 'clarify',
        pos: 'v.',
        ipa: '/ˈklærəˌfaɪ/',
        meaningZh: '釐清；闡明',
        definitionEn: 'To make a statement, rule, or instruction clearer and easier to understand.',
        category: 'Classroom & Study',
        collocations: ['clarify expectations', 'clarify a procedure'],
        exampleEn: 'The instructor paused the lecture to clarify the difference between active and passive causatives.',
        exampleZh: '教官暫停講課，釐清主動使役與被動使役結構之間的差異。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v07',
        bookId: 17,
        lessonNumber: 3,
        word: 'grueling',
        pos: 'adj.',
        ipa: '/ˈɡruəlɪŋ/',
        meaningZh: '精疲力竭的；嚴酷耗體力的',
        definitionEn: 'Extremely demanding, exhausting, and physically punishing.',
        category: 'Medical & Fitness',
        collocations: ['grueling schedule', 'grueling endurance course'],
        exampleEn: 'Cadets finished the grueling six-hour damage-control evolution soaked from head to toe.',
        exampleZh: '學員渾身濕透地完成了嚴酷耗體力的六小時損管演訓。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v08',
        bookId: 17,
        lessonNumber: 3,
        word: 'disoriented',
        pos: 'adj.',
        ipa: '/dɪsˈɔriˌɛntəd/',
        meaningZh: '迷失方向的；暈頭轉向的',
        definitionEn: 'Having lost one’s sense of direction, position, or bearings.',
        category: 'Medical & Fitness',
        collocations: ['become disoriented', 'temporarily disoriented'],
        exampleEn: 'In dense smoke below decks, sailors can quickly become disoriented without guideline ropes.',
        exampleZh: '在艙下濃煙之中，水兵若沒有導引繩索很快就會迷失方向。',
        isNavySpecial: false,
      },
      {
        id: 'b17-v09',
        bookId: 17,
        lessonNumber: 3,
        word: 'sonar dome',
        pos: 'n. phr.',
        ipa: '/ˈsoʊnɑr ˌdoʊm/',
        meaningZh: '聲納音鼓；聲納罩',
        definitionEn: 'A streamlined underwater housing beneath a ship’s bow that protects sensitive acoustic arrays.',
        category: 'Naval & Maritime',
        collocations: ['rubber sonar dome', 'inspect the sonar dome'],
        exampleEn: 'Shipyard divers inspected the bow sonar dome for barnacles and hairline cracks.',
        exampleZh: '船廠潛水員檢查艦艏聲納音鼓是否有藤壺附著與細微裂痕。',
        isNavySpecial: true,
      },
      {
        id: 'b17-v10',
        bookId: 17,
        lessonNumber: 4,
        word: 'dry dock',
        pos: 'n. phr.',
        ipa: '/ˈdraɪ ˌdɑk/',
        meaningZh: '乾塢；修船塢',
        definitionEn: 'A watertight basin that can be pumped dry so workers can inspect and repair a ship below the waterline.',
        category: 'Naval & Maritime',
        collocations: ['enter dry dock', 'dry dock maintenance'],
        exampleEn: 'Once the dry dock was pumped out, engineers examined the propeller shafts beneath the stern.',
        exampleZh: '乾塢抽乾海水後，工程人員檢視了艦尾下方的推進軸。',
        isNavySpecial: true,
      },
      {
        id: 'b17-v11',
        bookId: 17,
        lessonNumber: 4,
        word: 'bulkhead',
        pos: 'n.',
        ipa: '/ˈbʌlkˌhɛd/',
        meaningZh: '艙壁；水密隔艙牆',
        definitionEn: 'An interior upright dividing wall inside a ship that adds structural strength and watertight protection.',
        category: 'Naval & Maritime',
        collocations: ['watertight bulkhead', 'steel bulkhead'],
        exampleEn: 'Welders reinforced the corroded steel bulkhead separating the galley from the pump room.',
        exampleZh: '焊工補強了隔開廚房與泵房之間腐蝕的鋼製艙壁。',
        isNavySpecial: true,
      },
      {
        id: 'b17-v12',
        bookId: 17,
        lessonNumber: 4,
        word: 'hull',
        pos: 'n.',
        ipa: '/hʌl/',
        meaningZh: '船體；艦殼',
        definitionEn: 'The main watertight outer body of a vessel, excluding masts, engines, and rigging.',
        category: 'Naval & Maritime',
        collocations: ['hull integrity', 'clean the hull'],
        exampleEn: 'Anti-fouling paint applied to the hull helps maintain cruising speed and fuel efficiency.',
        exampleZh: '塗覆在船體上的防污漆有助於維持巡航速度與燃油效率。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b17-q01',
        bookId: 17,
        skill: 'grammar',
        stemEn:
          'Chief Chen rarely misses a mandatory calibration briefing, ______?',
        options: ['does he', 'doesn’t he', 'did he', 'is he'],
        correctIndex: 0,
        explanationEn:
          '"Rarely" makes the statement negative in meaning, so the tag question must be affirmative ("does he?").',
        explanationZh:
          'rarely 具否定意義，因此附加問句須採用肯定形式，並搭配現在簡單式助動詞 does，故為 does he?。',
      },
      {
        id: 'b17-q02',
        bookId: 17,
        skill: 'grammar',
        stemEn:
          'Could you clarify ______ before the dry dock basin starts flooding at 0800?',
        options: [
          'where is the final hull report',
          'where did the final hull report go',
          'where the final hull report is',
          'is the final hull report where',
        ],
        correctIndex: 2,
        explanationEn:
          'Embedded questions follow statement word order (subject + verb) without auxiliary inversion.',
        explanationZh:
          '嵌入問句必須保持直述語序（主詞 + 動詞），不可倒裝（正確：where the final hull report is）。',
      },
      {
        id: 'b17-q03',
        bookId: 17,
        skill: 'tense',
        stemEn:
          'Before deploying south, the engineering division had the main seawater pumps ______ at the naval shipyard.',
        options: ['overhauling', 'overhauled', 'to overhaul', 'overhaul'],
        correctIndex: 1,
        explanationEn:
          'In the passive causative structure "have + object + V-pp", the past participle ("overhauled") shows the pumps received the service.',
        explanationZh:
          '被動使役句型「have + 物體 + V-pp」表示委託他人將海水泵徹底檢修，故須選過去分詞 overhauled。',
      },
      {
        id: 'b17-q04',
        bookId: 17,
        skill: 'grammar',
        stemEn:
          'I’m still assigned to the afternoon damage-control locker, ______?',
        options: ['amn’t I', 'isn’t I', 'don’t I', 'aren’t I'],
        correctIndex: 3,
        explanationEn:
          'The standard tag question corresponding to affirmative "I am" is always "aren’t I?".',
        explanationZh:
          '肯定句主詞與動詞為 I am 時，英文標準附加問句固定寫作 aren’t I?。',
      },
      {
        id: 'b17-q05',
        bookId: 17,
        skill: 'vocabulary',
        stemEn:
          'After crawling through pitch-black smoke compartments, several trainees felt ______ until the instructor switched on the guide lights.',
        options: ['mandatory', 'disoriented', 'grueling', 'calibrated'],
        correctIndex: 1,
        explanationEn:
          '"Disoriented" describes people who have temporarily lost their sense of direction or spatial awareness.',
        explanationZh:
          'disoriented（迷失方向感的）用來形容人員因濃煙等干擾而失去空間方位感。',
      },
      {
        id: 'b17-q06',
        bookId: 17,
        skill: 'tense',
        stemEn:
          'The supply officer got the civilian vendor ______ the accounting discrepancy by Friday afternoon.',
        options: ['to resolve', 'resolved', 'resolve', 'resolving'],
        correctIndex: 0,
        explanationEn:
          'In the active causative structure "get + person + to + base verb", use the full infinitive ("to resolve").',
        explanationZh:
          '主動使役句中，get + 人 後方必須接不定詞 to + 原形動詞（to resolve），與 have + 人 + V 不同。',
      },
      {
        id: 'b17-q07',
        bookId: 17,
        skill: 'context',
        stemEn:
          'The six-hour underwater welding exam was so ______ that even the fittest divers looked utterly ______ afterward.',
        options: [
          'exhausted / exhausting',
          'exhausting / exhausting',
          'disoriented / grueling',
          'grueling / exhausted',
        ],
        correctIndex: 3,
        explanationEn:
          'Use -ing ("grueling") for the demanding event causing fatigue and -ed ("exhausted") for the divers feeling it.',
        explanationZh:
          '形容令人精疲力竭的測驗用 grueling（-ing 概念），形容感到筋疲力盡的潛水員則用 exhausted（-ed）。',
      },
      {
        id: 'b17-q08',
        bookId: 17,
        skill: 'vocabulary',
        stemEn:
          'Workers pumped millions of gallons out of the ______ so technicians could inspect the ship’s lower hull and propellers.',
        options: ['sonar dome', 'bulkhead', 'dry dock', 'discrepancy'],
        correctIndex: 2,
        explanationEn:
          'A "dry dock" is drained of water to expose a vessel’s submerged hull and running gear for repairs.',
        explanationZh:
          'dry dock（乾塢）是可抽乾海水的維修水池，方便工程人員檢查水線下的船體與螺旋槳。',
      },
      {
        id: 'b17-q09',
        bookId: 17,
        skill: 'tense',
        stemEn:
          'Let’s double-check the bulkhead hatch seals before lighting off the test pump, ______?',
        options: ['aren’t we', 'will we', 'do we', 'shall we'],
        correctIndex: 3,
        explanationEn:
          'Suggestions beginning with "Let’s" always take the tag question "shall we?".',
        explanationZh:
          '以 Let’s 開頭的提議句，標準附加問句固定使用 shall we?。',
      },
      {
        id: 'b17-q10',
        bookId: 17,
        skill: 'grammar',
        stemEn:
          'Do you happen to know ______ the annual fire-safety seminar is mandatory for reserve officers?',
        options: ['what', 'whether', 'which', 'did'],
        correctIndex: 1,
        explanationEn:
          'Use "whether" (or "if") to embed a yes/no question into a polite indirect question.',
        explanationZh:
          '嵌入原本為 yes/no 的問句時，必須使用連接詞 whether 或 if 引導名詞子句。',
      },
      {
        id: 'b17-q11',
        bookId: 17,
        skill: 'vocabulary',
        stemEn:
          'Technicians placed the ship’s pressure gauges on a precision bench to ______ them against national standards.',
        options: ['calibrate', 'clarify', 'overhaul', 'disorient'],
        correctIndex: 0,
        explanationEn:
          '"Calibrate" means adjusting measuring instruments so readings match verified reference standards.',
        explanationZh:
          'calibrate 指將壓力錶等量測儀器依標準值進行精密校準。',
      },
      {
        id: 'b17-q12',
        bookId: 17,
        skill: 'context',
        stemEn:
          'An audit clerk finds that the log lists 48 wrenches, but the toolbox holds only 45. What did she discover?',
        options: ['A hull overhaul', 'A mandatory briefing', 'A discrepancy', 'A sonar dome crack'],
        correctIndex: 2,
        explanationEn:
          'A mismatch between recorded inventory and actual physical count is called a "discrepancy".',
        explanationZh:
          '紀錄數量與實物數量不相符的狀況稱為 discrepancy（差異／帳物不符）。',
      },
      {
        id: 'b17-q13',
        bookId: 17,
        skill: 'vocabulary',
        stemEn:
          'The watertight steel ______ divides the engine room from the aft berthing compartment to prevent flooding from spreading.',
        options: ['seminar', 'overhaul', 'discrepancy', 'bulkhead'],
        correctIndex: 3,
        explanationEn:
          'A "bulkhead" is an upright interior ship wall that reinforces the hull and stops fire or water from spreading.',
        explanationZh:
          'bulkhead（水密艙壁）是用於區隔船內空間、防止進水或火勢蔓延的垂直隔牆。',
      },
      {
        id: 'b17-q14',
        bookId: 17,
        skill: 'context',
        stemEn:
          'Nobody on the night shift forgot to log the sonar readings, ______?',
        options: ['did they', 'didn’t they', 'did nobody', 'hasn’t he'],
        correctIndex: 0,
        explanationEn:
          'Indefinite pronouns like "nobody" are negative in meaning and take a plural pronoun ("they") in tag questions: "did they?".',
        explanationZh:
          'nobody 具否定意義，且在附加問句中須轉換為複數代名詞 they，因此選肯定助動詞 did they?。',
      },
      {
        id: 'b17-q15',
        bookId: 17,
        skill: 'context',
        stemEn:
          'Why did the captain say, "We’re getting the hull repainted at Kaohsiung next month" rather than "We’re repainting the hull"?',
        options: [
          'To confirm the hull needs no painting at all.',
          'To indicate shipyard specialists, not the ship’s crew alone, are contracted to perform the job.',
          'To ask a tag question about dry dock fees.',
          'To show the ship already completed its overhaul.',
        ],
        correctIndex: 1,
        explanationEn:
          'Using the causative "get + object + V-pp" emphasizes arranging for professionals or another party to do the work.',
        explanationZh:
          '被動使役句 get the hull repainted 強調安排專業船廠人員替艦艇進行重新塗裝，而非單純表示自己親自動手。',
      },
    ],
  },
  {
    id: 18,
    level: 3,
    track: 'reserve',
    titleEn: 'ALC Book 18: Gerunds, Used To & Correlatives',
    titleZh: 'ALC 第 18 冊：虛主詞 It、動名詞與不定詞、習慣與對等連接詞',
    eclTarget: '55–60',
    primaryTense: 'Anticipatory It, Gerunds/Infinitives, Be/Get Used To & Correlative Conjunctions',
    themeSummaryZh:
      '第 18 冊為 Level III 儲備班壓軸總結，全面整合四大高階結構：虛主詞 It 句型、動名詞與不定詞的動詞搭配與語意差異、be/get used to + V-ing 的適應概念，以及對等連接詞（not only...but also、neither...nor、either...or）的平行結構與就近原則。情境涵蓋跨軍種互通性、安全查核與艦橋模擬器結訓。',
    navyNoteZh:
      '完成儲備班 ECL 35–60 訓練並銜接精進班（ECL 65+），是軍校學員邁向美國專業軍事教育（PME）與聯軍協同作戰（coalition interoperability）的重要門檻。運用 Not only does... but it also... 等結構進行高階簡報，能讓你的英語表達更具軍事參謀的說服力與條理性。',
    patterns: [
      {
        id: 'b18-p1',
        titleEn: 'Anticipatory It & Gerunds vs. Infinitives',
        titleZh: '虛主詞 It 與動名詞 / 不定詞搭配規則',
        tenseTag: 'Anticipatory It & Gerunds/Infinitives',
        formula: 'It is + adj + (for sb) + to V | V + V-ing (avoid/enjoy/consider/finish) vs V + to V (decide/afford/refuse)',
        affirmative:
          'It is essential for coalition watchstanders to finish reviewing the updated signal book before sailing.',
        negative:
          'Our squadron cannot afford to delay obtaining security clearances any longer.',
        question:
          'Did the instructor remember to test the bridge simulator, or did he stop lecturing early?',
        shortAnswer: 'He remembered to test it before class.',
        explanationZh:
          '虛主詞 It 可避免過長的不定詞主詞，形成「It is + 形容詞 + for 人 + to V」。動詞後補語則須區分：enjoy、avoid、finish、suggest、consider、postpone 後接動名詞 V-ing；decide、refuse、afford、agree、manage 後接 to V。特殊雙義動詞中，remember/forget + to V 指「記得/忘記去做」，+ V-ing 指「記得/忘記曾做過」；stop + to V 指「停下來去做另一件事」，+ V-ing 指「停止該動作」。',
        pitfallZh:
          'ALCPT/ECL 超高頻考題：避免將 suggest/avoid/enjoy 後接 to V（錯誤：He suggested to postpone the drill. 正確：suggested postponing）。另外 remember locking the hatch（記得鎖過）與 remember to lock the hatch（記得要去鎖）語意截然不同。',
      },
      {
        id: 'b18-p2',
        titleEn: 'Be Used To / Get Used To + V-ing / Noun',
        titleZh: '適應與習慣：be / get used to + V-ing（辨析 used to + V）',
        tenseTag: 'be/get used to + V-ing',
        formula: 'S + be/get + used to + V-ing / noun  (vs. Past habit: S + used to + V)',
        affirmative:
          'After two weeks in Texas, the visiting cadets are finally getting used to speaking English all day.',
        negative:
          'New sailors are not used to standing four-hour mid-night watches underway.',
        question:
          'Have you gotten used to navigating inside the darkened bridge simulator yet?',
        shortAnswer: 'Yes, I’m getting used to it quickly.',
        explanationZh:
          'be used to（習慣於…）與 get used to（逐漸適應…）裡的 to 是「介系詞」，因此後方必須接名詞或動名詞（V-ing）。相對地，過去習慣 used to + 原形動詞只描述「過去曾經如此但現在已不再」。',
        pitfallZh:
          '最大陷阱是混淆三種外形相似的結構：(1) used to sail（過去常航行）；(2) be used to sailing（習慣航行）；(3) A radar is used to detect ships（被動語態：被用來偵測）。看清語意與主詞是否為工具！',
      },
      {
        id: 'b18-p3',
        titleEn: 'Correlative Conjunctions & Parallel Structure',
        titleZh: '對等連接詞（平行結構、就近原則與句首倒裝）',
        tenseTag: 'Correlative Conjunctions',
        formula: 'not only A but also B | either A or B | neither A nor B (verb agrees with B!) | both A and B (plural)',
        affirmative:
          'Neither the commanding officer nor the watchstanders were satisfied with the drill score.',
        negative:
          'Not only does interoperability save time, but it also strengthens coalition trust.',
        question:
          'Is either the bridge simulator or the navigation charts scheduled for maintenance tomorrow?',
        shortAnswer: 'Neither the simulator nor the charts are.',
        explanationZh:
          'correlative conjunctions（成對連接詞）前後連接的詞性與結構必須對稱（平行結構）。主詞一致性規則：both A and B 一律接複數動詞；而 either A or B、neither A nor B、not only A but also B 採「就近原則」，動詞單複數取決於最靠近動詞的 B。若 Not only 放句首，前半子句須進行助動詞倒裝（Not only does/is/has...）。',
        pitfallZh:
          'ECL 80 分級殺手題：(1) 忽略就近原則（錯誤：Neither the sailors nor the captain were late. 正確：was late）；(2) 忘記 Not only 句首倒裝（錯誤：Not only he passed ECL, but... 正確：Not only did he pass ECL, but...）。',
      },
    ],
    vocabulary: [
      {
        id: 'b18-v01',
        bookId: 18,
        lessonNumber: 1,
        word: 'proficiency',
        pos: 'n.',
        ipa: '/prəˈfɪʃənsi/',
        meaningZh: '熟練度；精熟程度',
        definitionEn: 'A high degree of skill, competence, or mastery in a language or technical specialty.',
        category: 'Classroom & Study',
        collocations: ['language proficiency', 'demonstrate proficiency'],
        exampleEn: 'Officers must reach an ECL proficiency score of 80 before attending US staff college.',
        exampleZh: '軍官在赴美就讀參謀學院前，必須達到 ECL 80 分的英語熟練度標準。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v02',
        bookId: 18,
        lessonNumber: 1,
        word: 'curriculum',
        pos: 'n.',
        ipa: '/kəˈrɪkjələm/',
        meaningZh: '課程；課綱',
        definitionEn: 'The structured set of courses, lessons, and training objectives offered by a school.',
        category: 'Classroom & Study',
        collocations: ['ALC curriculum', 'training curriculum'],
        exampleEn: 'The modernized naval academy curriculum integrates cyber defense with traditional seamanship.',
        exampleZh: '現代化的海軍官校課程將網路防禦與傳統航海學結合在一起。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v03',
        bookId: 18,
        lessonNumber: 1,
        word: 'prerequisite',
        pos: 'n.',
        ipa: '/priˈrɛkwəzət/',
        meaningZh: '先修條件；先決要件',
        definitionEn: 'A requirement or prior qualification that must be met before advancing to the next stage.',
        category: 'Classroom & Study',
        collocations: ['essential prerequisite', 'meet the prerequisite'],
        exampleEn: 'Completing Book 18 is a prerequisite for entering the Level IV advanced track.',
        exampleZh: '完成第 18 冊是進入第四級進階班的先修條件。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v04',
        bookId: 18,
        lessonNumber: 2,
        word: 'adaptable',
        pos: 'adj.',
        ipa: '/əˈdæptəbəl/',
        meaningZh: '適應力強的；能靈活應變的',
        definitionEn: 'Able to adjust smoothly to changing environments, cultures, or operational demands.',
        category: 'Ranks & Personnel',
        collocations: ['highly adaptable', 'adaptable leader'],
        exampleEn: 'Adaptable watchstanders stay calm even when mission orders shift mid-transit.',
        exampleZh: '適應力強的當值人員即使在航渡途中任務命令臨時改變，依然能保持冷靜。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v05',
        bookId: 18,
        lessonNumber: 2,
        word: 'deployable',
        pos: 'adj.',
        ipa: '/dɪˈplɔɪəbəl/',
        meaningZh: '可部署的；具戰備派遣資格的',
        definitionEn: 'Fully trained, medically cleared, and equipped to be sent on operational assignment.',
        category: 'Operations & Routine',
        collocations: ['fully deployable', 'deployable status'],
        exampleEn: 'Annual dental and medical screenings keep every sailor in fully deployable status.',
        exampleZh: '年度牙科與健康檢查使每位水兵都能維持完全可部署的戰備資格。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v06',
        bookId: 18,
        lessonNumber: 2,
        word: 'clearance',
        pos: 'n.',
        ipa: '/ˈklɪrəns/',
        meaningZh: '安全查核；放行許可',
        definitionEn: 'Official authorization granting access to classified information or permission to depart.',
        category: 'Finance & Admin',
        collocations: ['security clearance', 'departure clearance'],
        exampleEn: 'Exchange students must maintain an active security clearance to access tactical labs.',
        exampleZh: '交換學員必須持有有效的安全查核資格才能進入戰術實驗室。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v07',
        bookId: 18,
        lessonNumber: 3,
        word: 'interoperability',
        pos: 'n.',
        ipa: '/ˌɪntərˌɑpərəˈbɪləti/',
        meaningZh: '互通性；跨軍種協同作戰能力',
        definitionEn: 'The ability of allied military forces and technical systems to operate smoothly together.',
        category: 'Operations & Routine',
        collocations: ['coalition interoperability', 'achieve interoperability'],
        exampleEn: 'Standardized voice radio procedures directly improve coalition interoperability at sea.',
        exampleZh: '標準化的無線電語音程序能直接提升海上聯軍的互通性與協同效率。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v08',
        bookId: 18,
        lessonNumber: 3,
        word: 'coalition',
        pos: 'n.',
        ipa: '/ˌkoʊəˈlɪʃən/',
        meaningZh: '聯軍；多國聯盟',
        definitionEn: 'A temporary alliance of partner nations working together toward a shared security mission.',
        category: 'Ranks & Personnel',
        collocations: ['coalition forces', 'multinational coalition'],
        exampleEn: 'Officers from eight partner navies coordinated humanitarian relief as a joint coalition.',
        exampleZh: '來自八個友邦海軍的軍官組成聯合聯盟，共同協調人道救援任務。',
        isNavySpecial: false,
      },
      {
        id: 'b18-v09',
        bookId: 18,
        lessonNumber: 3,
        word: 'underway',
        pos: 'adj. / adv.',
        ipa: '/ˌʌndərˈweɪ/',
        meaningZh: '航行中；正在進行',
        definitionEn: 'In motion and not at anchor or moored to a pier; actively in progress.',
        category: 'Naval & Maritime',
        collocations: ['get underway', 'underway training'],
        exampleEn: 'All loose gear must be stowed tightly before the frigate gets underway at dawn.',
        exampleZh: '在巡防艦於破曉啟航進入航行狀態前，所有鬆動物品皆須確實固定。',
        isNavySpecial: true,
      },
      {
        id: 'b18-v10',
        bookId: 18,
        lessonNumber: 4,
        word: 'bridge simulator',
        pos: 'n. phr.',
        ipa: '/ˈbrɪdʒ ˈsɪmjəˌleɪtər/',
        meaningZh: '艦橋模擬器',
        definitionEn: 'A full-scale computer-driven training room replicating a warship’s bridge and sea conditions.',
        category: 'Naval & Maritime',
        collocations: ['full-mission bridge simulator', 'bridge simulator evaluation'],
        exampleEn: 'Midshipmen practice heavy-fog harbor transits inside the 360-degree bridge simulator.',
        exampleZh: '軍校學生在 360 度艦橋模擬器中練習濃霧狀態下的進出港航行。',
        isNavySpecial: true,
      },
      {
        id: 'b18-v11',
        bookId: 18,
        lessonNumber: 4,
        word: 'watchstander',
        pos: 'n.',
        ipa: '/ˈwɑtʃˌstændər/',
        meaningZh: '當值人員；值更官兵',
        definitionEn: 'A sailor or officer assigned to monitor shipboard stations, radios, or navigation during a watch.',
        category: 'Naval & Maritime',
        collocations: ['qualified watchstander', 'relieve the watchstander'],
        exampleEn: 'A sharp watchstander reports radar contacts promptly using standardized bearing and range.',
        exampleZh: '警覺的當值人員會立刻以標準方位與距離回報雷達目標。',
        isNavySpecial: true,
      },
      {
        id: 'b18-v12',
        bookId: 18,
        lessonNumber: 4,
        word: 'commissioning pennant',
        pos: 'n. phr.',
        ipa: '/kəˈmɪʃənɪŋ ˈpɛnənt/',
        meaningZh: '服役三角旗；艦長長旒',
        definitionEn: 'A long, narrow pennant flown from the mainmast of a commissioned warship in active service.',
        category: 'Naval & Maritime',
        collocations: ['hoist the commissioning pennant', 'fly a commissioning pennant'],
        exampleEn: 'Sailors applauded as the ship hoisted its commissioning pennant for the very first time.',
        exampleZh: '當軍艦首度升起象徵現役身份的服役長旒時，全體水兵熱烈鼓掌。',
        isNavySpecial: true,
      },
    ],
    quizzes: [
      {
        id: 'b18-q01',
        bookId: 18,
        skill: 'grammar',
        stemEn:
          'At first it was tiring, but the new ensigns are rapidly getting used to ______ four-hour watches in English.',
        options: ['stand', 'standing', 'stood', 'be stood'],
        correctIndex: 1,
        explanationEn:
          'In "get used to," the word "to" is a preposition and must be followed by a gerund ("standing") or noun.',
        explanationZh:
          'get used to（逐漸適應）中的 to 為介系詞，後方必須接動名詞 standing 或名詞。',
      },
      {
        id: 'b18-q02',
        bookId: 18,
        skill: 'grammar',
        stemEn:
          'Neither the lead watchstanders nor the commanding officer ______ satisfied with yesterday’s simulator score.',
        options: ['was', 'have been', 'were', 'are'],
        correctIndex: 0,
        explanationEn:
          'With "neither A nor B," the verb agrees with the nearer subject ("the commanding officer," singular -> "was").',
        explanationZh:
          'neither...nor 遵守就近原則，動詞須配合最靠近的單數主詞 commanding officer，因此選 was。',
      },
      {
        id: 'b18-q03',
        bookId: 18,
        skill: 'tense',
        stemEn:
          'Before exiting the classroom, the cadet remembered ______ the bridge simulator console back to standby mode.',
        options: ['switches', 'switched', 'switch', 'to switch'],
        correctIndex: 3,
        explanationEn:
          '"Remember + to + base verb" means recalling a required task and performing it ("remembered to switch").',
        explanationZh:
          'remember to + 原形動詞指「記得要去做某項待辦任務」（而沒有忘記）。',
      },
      {
        id: 'b18-q04',
        bookId: 18,
        skill: 'grammar',
        stemEn:
          'Not only ______ the Level III ECL benchmark, but she also earned the honor graduate ribbon.',
        options: ['she passed', 'she has passed', 'did she pass', 'has she pass'],
        correctIndex: 2,
        explanationEn:
          'Beginning a sentence with "Not only" requires subject-auxiliary inversion ("did she pass").',
        explanationZh:
          'Not only 移至句首加強語氣時，前半子句必須進行倒裝，過去簡單式應寫為 did she pass。',
      },
      {
        id: 'b18-q05',
        bookId: 18,
        skill: 'vocabulary',
        stemEn:
          'Common radio procedures and NATO brevity codes greatly improve ______ among multinational coalition warships.',
        options: ['interoperability', 'prerequisite', 'curriculum', 'clearance'],
        correctIndex: 0,
        explanationEn:
          '"Interoperability" is the ability of allied forces and systems to operate smoothly together.',
        explanationZh:
          'interoperability（互通性／協同作戰能力）指多國聯軍系統與程序順暢配合運作的能力。',
      },
      {
        id: 'b18-q06',
        bookId: 18,
        skill: 'tense',
        stemEn:
          'The training director suggested ______ the live-fire exercise until all vessels completed safety clearances.',
        options: ['to postpone', 'postpone', 'postponing', 'postponed'],
        correctIndex: 2,
        explanationEn:
          'The verb "suggest" takes a gerund ("postponing") rather than an infinitive directly after it.',
        explanationZh:
          '動詞 suggest 後方若直接接動詞動作，必須使用動名詞 V-ing（postponing），不可接 to V。',
      },
      {
        id: 'b18-q07',
        bookId: 18,
        skill: 'tense',
        stemEn:
          'During wartime, that old patrol boat ______ carry urgent medical supplies between the outer islands.',
        options: ['was used to', 'used to', 'is used to', 'got used to'],
        correctIndex: 1,
        explanationEn:
          '"Used to + base verb" correctly describes a past repeated function or habit that no longer occurs.',
        explanationZh:
          'used to + 原形動詞 carry 描述過去曾經執行但現已不再的習慣或任務。',
      },
      {
        id: 'b18-q08',
        bookId: 18,
        skill: 'vocabulary',
        stemEn:
          'Scoring at least 78 on the practice ECL is a mandatory ______ for enrollment in the Level IV advanced seminar.',
        options: ['coalition', 'watchstander', 'pennant', 'prerequisite'],
        correctIndex: 3,
        explanationEn:
          'A "prerequisite" is a required qualification that must be completed before advancing to the next course.',
        explanationZh:
          'prerequisite 指進入進階課程前必須先達成的先修或先決條件。',
      },
      {
        id: 'b18-q09',
        bookId: 18,
        skill: 'grammar',
        stemEn:
          '______ is critical for every newly commissioned officer to verify security clearance renewals sixty days early.',
        options: ['There', 'That', 'It', 'What'],
        correctIndex: 2,
        explanationEn:
          'Anticipatory "It" serves as the grammatical subject before "is + adjective + for sb + to V".',
        explanationZh:
          '虛主詞 It 用於句首取代後方過長的不定詞片語，形成標準句型 It is critical for sb to V。',
      },
      {
        id: 'b18-q10',
        bookId: 18,
        skill: 'vocabulary',
        stemEn:
          'Thanks to up-to-date vaccinations and current qualifications, 98 percent of the battalion remains fully ______.',
        options: ['confused', 'deployable', 'grueling', 'disoriented'],
        correctIndex: 1,
        explanationEn:
          '"Deployable" means medically, administratively, and tactically ready to be sent on mission.',
        explanationZh:
          'deployable（可部署的）代表官兵在醫療與戰備資格上皆已完成整備，隨時可派遣出勤。',
      },
      {
        id: 'b18-q11',
        bookId: 18,
        skill: 'tense',
        stemEn:
          'Midway through the three-hour lecture, the commander stopped ______ everyone review the bridge simulator map.',
        options: ['to let', 'letting', 'let', 'lets'],
        correctIndex: 0,
        explanationEn:
          '"Stop + to + base verb" means pausing one activity in order to do another ("stopped to let everyone review").',
        explanationZh:
          'stop to V 表示「中斷手邊原本的動作（講課），以便去做另一件事（讓大家看圖）」。',
      },
      {
        id: 'b18-q12',
        bookId: 18,
        skill: 'context',
        stemEn:
          'The junior radar technician worked calmly through a sudden blackout. Which trait best describes him?',
        options: ['Mandatory', 'Disoriented', 'Grueling', 'Adaptable'],
        correctIndex: 3,
        explanationEn:
          'An "adaptable" person adjusts effectively and remains composed when conditions suddenly change.',
        explanationZh:
          '能在突發停電狀況下冷靜應變的技術員，最符合 adaptable（適應力強、應變靈活）的特質。',
      },
      {
        id: 'b18-q13',
        bookId: 18,
        skill: 'context',
        stemEn:
          'What does flying the "commissioning pennant" at a warship’s mainmast signify?',
        options: [
          'The vessel is an officially commissioned warship in active service.',
          'The ship is permanently retired in dry dock.',
          'Shore liberty has been canceled indefinitely.',
          'The ship is requesting a coalition security clearance.',
        ],
        correctIndex: 0,
        explanationEn:
          'A commissioning pennant flown from the mainmast symbolizes an active, commissioned naval vessel under the command of a commissioned officer.',
        explanationZh:
          '主桅升掛的服役長旒（commissioning pennant）代表該艦為正式成軍服役中的現役軍艦。',
      },
      {
        id: 'b18-q14',
        bookId: 18,
        skill: 'context',
        stemEn:
          'Which sentence correctly demonstrates parallel structure with correlative conjunctions?',
        options: [
          'The course develops both language proficiency and to lead teams effectively.',
          'The course develops not only language proficiency but also leadership judgment.',
          'The course develops either speaking clearly nor writing concise briefs.',
          'The course develops neither accuracy or strong morale.',
        ],
        correctIndex: 1,
        explanationEn:
          '"Not only language proficiency but also leadership judgment" pairs two matching noun phrases cleanly.',
        explanationZh:
          'not only 後接名詞片語（language proficiency），but also 後也必須接對稱的名詞片語（leadership judgment），符合平行結構。',
      },
      {
        id: 'b18-q15',
        bookId: 18,
        skill: 'context',
        stemEn:
          'A ship is preparing to leave the pier at 0500. Which phrase accurately describes its status once the mooring lines are cast off?',
        options: ['On backorder', 'On layover', 'Underway', 'In dry dock'],
        correctIndex: 2,
        explanationEn:
          'Once a vessel casts off its mooring lines and is no longer anchored or tied to a pier, it is "underway".',
        explanationZh:
          '纜繩解開、艦艇離開碼頭且未拋錨時，標準海軍狀態稱為 underway（航行中）。',
      },
    ],
  },
];
