import type { AdvancedBook } from '../../types/curriculum';

export const LEVEL_V_BOOKS: AdvancedBook[] = [
  {
    id: 25,
    level: 5,
    track: 'advanced',
    titleEn: 'Book 25: Maritime Environment, Submarines & Nuclear Propulsion',
    titleZh: '海洋環境、潛艦工程與核能安全',
    eclTarget: '80–83',
    primaryTense: 'Complex Modal Passives, Cause-Effect Connectors, Participial Phrases & Present Perfect',
    themeSummaryZh:
      '本冊聚焦海洋環境保護、潛艦水下結構與核能推進安全情境，強化複雜時態與情態被動語態、因果邏輯連接詞、過去分詞減縮子句，以及搭配 already / yet / still / anymore 的現在完成式與計量表達。',
    navyNoteZh:
      '海軍艦艇在遠洋巡弋與潛航任務中，必須嚴格遵守國際海洋防污規範與推進艙安全檢點程序；學員需能以精準被動語態與因果連接詞撰寫環安與機艙事件報告。',
    patterns: [
      {
        id: 'b25-p1',
        titleEn: 'Complex Tenses & Modal Passive Voice',
        titleZh: '複雜時態與情態被動語態',
        tenseTag: 'Modal & Perfect Passive',
        formula: 'S + modal + have + been + V-pp / S + will + have + been + V-pp / S + is/are + being + V-pp',
        affirmative:
          'All primary coolant valves must have been sealed properly before the reactor startup check began.',
        negative:
          'The damaged ballast tank should not be pressurized until the welded seam has been certified safe.',
        question:
          'Will the submarine hull have been inspected thoroughly by the time the sea trial commences?',
        shortAnswer: 'Yes, it will have been. / No, it will not have been.',
        explanationZh:
          '高階軍用報告常將動作焦點置於設備或程序本身：現在進行被動（be being V-pp）強調此刻正在執行的檢修；情態完成被動（must/should/might + have been + V-pp）用來回推過去可能或應該已完成的程序；未來完成被動（will have been V-pp）則說明特定時間點前將竣工的狀態。',
        pitfallZh:
          '切勿遺漏 been（不可寫成 must have sealed 來表示「一定已被封閉」）。此外，及物動詞與不及物動詞須先分辨，如 happen、occur、subside 皆不可改為被動語態。',
      },
      {
        id: 'b25-p2',
        titleEn: 'Cause-Effect Connectors & Past Participial Clauses',
        titleZh: '因果邏輯連接詞與過去分詞減縮子句',
        tenseTag: 'Connectors & Participles',
        formula: 'Sentence A; consequently/therefore, Sentence B / Due to + N, S + V / V-pp ..., S + V',
        affirmative:
          'Reinforced with high-tensile titanium alloys, the pressure hull withstood extreme deep-sea stress; consequently, the dive proceeded on schedule.',
        negative:
          'Due to the toxic exhaust fumes lingering inside the compartment, the repair team did not enter without breathing apparatus.',
        question:
          'Was the surface exercise postponed as a result of the unexpected chemical discharge near the harbor entrance?',
        shortAnswer: 'Yes, it was postponed because of that discharge. / No, it continued as planned.',
        explanationZh:
          'consequently 與 therefore 為連接副詞，通常置於分號後或新句句首並加逗號；due to 與 as a result of 為介係詞片語，後方必須接名詞或動名詞。過去分詞片語置於句首時，其隱含主詞須與主要子句主詞一致，用來簡化被動原因或條件子句。',
        pitfallZh:
          '切勿將 therefore 或 consequently 當成對等連接詞直接以逗號連接兩個獨立子句（comma splice）；也不可讓句首過去分詞出現懸垂修飾（主詞不一致）。',
      },
      {
        id: 'b25-p3',
        titleEn: 'Present Perfect (already/yet/still/anymore) & Quantifiers',
        titleZh: '現在完成式副詞搭配與計量表達',
        tenseTag: 'Present Perfect & Quantifiers',
        formula: 'S + have/has + already + V-pp / S + haven’t + V-pp + yet / S + still + haven’t + V-pp / not ... anymore',
        affirmative:
          'The environmental team has already collected a substantial amount of seawater samples along the coastal channel.',
        negative:
          'The auxiliary pump still has not stabilized, and the old analog monitor does not display accurate readings anymore.',
        question:
          'Have the nuclear safety officers verified the majority of the radiation sensors yet?',
        shortAnswer: 'Yes, they already have. / No, they still haven’t verified two of them.',
        explanationZh:
          'already 多用於肯定句表示「已經」；yet 用於疑問句與否定句句尾表「尚未／已經了嗎」；still 置於助動詞前強調「至今仍未」且帶預期或急迫語氣；anymore 搭配否定句表示過去狀態「不再」持續。計量詞如 a vast amount of 搭配不可數名詞，a large number of 搭配複數可數名詞。',
        pitfallZh:
          '不可在肯定直述句用 yet 表示「已經」，也不可將 still 置於 haven’t 之後（應為 still hasn’t，而非 hasn’t still）。另須區分 amount（不可數）與 number（可數）。',
      },
    ],
    vocabulary: [
      {
        id: 'b25-v01',
        bookId: 25,
        lessonNumber: 1,
        word: 'contaminate',
        pos: 'v.',
        ipa: '/kənˈtæmɪneɪt/',
        meaningZh: '污染；使受有害物質感染',
        definitionEn:
          'To make water, air, soil, or a system impure or dangerous by adding harmful substances.',
        category: 'Naval & Maritime',
        collocations: ['contaminate seawater', 'heavily contaminated'],
        exampleEn:
          'A ruptured fuel drum could contaminate the entire sheltered cove within hours.',
        exampleZh: '破裂的油桶可能在數小時內污染整座遮蔽海灣。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v02',
        bookId: 25,
        lessonNumber: 1,
        word: 'deplete',
        pos: 'v.',
        ipa: '/dɪˈpliːt/',
        meaningZh: '耗盡；大幅消耗',
        definitionEn:
          'To greatly reduce the amount or supply of a resource, energy reserve, or oxygen level.',
        category: 'Maintenance & Tech',
        collocations: ['deplete oxygen reserves', 'rapidly depleted'],
        exampleEn:
          'Running the backup compressors at full load would quickly deplete the submarine’s battery banks.',
        exampleZh: '將備用壓縮機全載運轉會迅速耗盡潛艦的電池組。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v03',
        bookId: 25,
        lessonNumber: 1,
        word: 'fume',
        pos: 'n.',
        ipa: '/fjuːm/',
        meaningZh: '刺鼻煙氣；有害廢氣',
        definitionEn:
          'Strong, sharp, and often harmful smoke, gas, or vapor emitted by chemicals or engines.',
        category: 'Maintenance & Tech',
        collocations: ['toxic fumes', 'exhaust fumes'],
        exampleEn:
          'Engineering watchstanders wore respirators whenever welding fumes accumulated below deck.',
        exampleZh: '每當甲板下累積焊接煙氣時，輪機值更人員皆須配戴呼吸防護具。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v04',
        bookId: 25,
        lessonNumber: 2,
        word: 'submerge',
        pos: 'v.',
        ipa: '/səbˈmɜːrdʒ/',
        meaningZh: '下潛；淹沒於水下',
        definitionEn:
          'To go completely beneath the surface of the water or to place something underwater.',
        category: 'Naval & Maritime',
        collocations: ['submerge to periscope depth', 'remain submerged'],
        exampleEn:
          'The diesel-electric submarine prepared to submerge once the harbor escort cleared the channel.',
        exampleZh: '港區護航艇清空航道後，這艘柴電潛艦便準備下潛。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v05',
        bookId: 25,
        lessonNumber: 2,
        word: 'torpedo',
        pos: 'n.',
        ipa: '/tɔːrˈpiːdoʊ/',
        meaningZh: '魚雷',
        definitionEn:
          'A self-propelled underwater weapon designed to travel toward and explode against a naval target.',
        category: 'Naval & Maritime',
        collocations: ['torpedo tube', 'wire-guided torpedo'],
        exampleEn:
          'Cadets reviewed safety interlocks inside the forward torpedo room during the dockside tour.',
        exampleZh: '官校學員在碼頭見學期間檢視了前段魚雷艙的安全聯鎖裝置。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v06',
        bookId: 25,
        lessonNumber: 2,
        word: 'hull',
        pos: 'n.',
        ipa: '/hʌl/',
        meaningZh: '船體；艦殼（潛艦耐壓殼）',
        definitionEn:
          'The main watertight outer body or frame of a ship or submarine.',
        category: 'Naval & Maritime',
        collocations: ['pressure hull', 'hull integrity'],
        exampleEn:
          'Divers inspected the outer hull for barnacles and hairline fractures after the long deployment.',
        exampleZh: '長期部署返港後，潛水人員檢查了外殼有無藤壺與細微裂痕。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v07',
        bookId: 25,
        lessonNumber: 3,
        word: 'radioactive',
        pos: 'adj.',
        ipa: '/ˌreɪdioʊˈæktɪv/',
        meaningZh: '放射性的；具輻射性的',
        definitionEn:
          'Emitting or relating to dangerous high-energy particles or waves from atomic nuclei.',
        category: 'Maintenance & Tech',
        collocations: ['radioactive waste', 'radioactive material'],
        exampleEn:
          'Technicians placed the contaminated filters inside sealed drums reserved for radioactive material.',
        exampleZh: '技師將受污染的濾芯放入專門盛裝放射性物質的密封桶內。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v08',
        bookId: 25,
        lessonNumber: 3,
        word: 'reactor',
        pos: 'n.',
        ipa: '/riˈæktər/',
        meaningZh: '反應爐；核子反應器',
        definitionEn:
          'A shielded containment unit in which a controlled nuclear chain reaction generates heat and power.',
        category: 'Maintenance & Tech',
        collocations: ['nuclear reactor', 'reactor compartment'],
        exampleEn:
          'Strict two-person integrity rules govern every procedure inside the propulsion reactor space.',
        exampleZh: '推進反應爐艙內的每一項作業皆須遵守嚴格的雙人核對規範。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v09',
        bookId: 25,
        lessonNumber: 3,
        word: 'coolant',
        pos: 'n.',
        ipa: '/ˈkuːlənt/',
        meaningZh: '冷卻液；冷卻劑',
        definitionEn:
          'A liquid or gas circulated through an engine or reactor to absorb excess heat and prevent overheating.',
        category: 'Maintenance & Tech',
        collocations: ['primary coolant', 'coolant leak'],
        exampleEn:
          'An automatic alarm sounded as soon as the primary coolant temperature climbed above limits.',
        exampleZh: '主冷卻劑溫度一超過限制值，自動警報系統便立即響起。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v10',
        bookId: 25,
        lessonNumber: 4,
        word: 'ballast',
        pos: 'n.',
        ipa: '/ˈbæləst/',
        meaningZh: '壓艙水（物）；配重',
        definitionEn:
          'Heavy material or seawater pumped into tanks to maintain stability and control a vessel’s depth.',
        category: 'Naval & Maritime',
        collocations: ['ballast tank', 'discharge ballast water'],
        exampleEn:
          'By venting air from the main ballast tanks, the crew achieved neutral buoyancy beneath the waves.',
        exampleZh: '透過排出主壓艙水櫃內的空氣，艦員在水下達成了中性浮力。',
        isNavySpecial: true,
      },
      {
        id: 'b25-v11',
        bookId: 25,
        lessonNumber: 4,
        word: 'emission',
        pos: 'n.',
        ipa: '/ɪˈmɪʃən/',
        meaningZh: '排放物；輻射或氣體釋放',
        definitionEn:
          'The release of gas, heat, radiation, or pollutants into the atmosphere or surrounding sea.',
        category: 'Naval & Maritime',
        collocations: ['carbon emission', 'thermal emission'],
        exampleEn:
          'Updated maritime treaties require naval support ships to log exhaust emissions near coastal zones.',
        exampleZh: '新版海事公約要求海軍輔助艦艇在沿岸海域登錄廢氣排放量。',
        isNavySpecial: false,
      },
      {
        id: 'b25-v12',
        bookId: 25,
        lessonNumber: 4,
        word: 'threshold',
        pos: 'n.',
        ipa: '/ˈθreʃhoʊld/',
        meaningZh: '臨界值；警戒門檻',
        definitionEn:
          'The specific level or point at which an effect, alarm, or safety restriction is triggered.',
        category: 'Operations & Routine',
        collocations: ['safety threshold', 'exceed the threshold'],
        exampleEn:
          'Once radiation readings exceed the permissible threshold, the watch officer orders an immediate lockdown.',
        exampleZh: '一旦輻射讀數超過容許臨界值，值更官便會下令立即封艙隔離。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b25-q01',
        bookId: 25,
        skill: 'grammar',
        stemEn:
          'All watertight hatches in the aft compartment must ______ before the submarine begins its deep dive.',
        options: [
          'have secured',
          'be secured',
          'been secured',
          'have been securing',
        ],
        correctIndex: 1,
        explanationEn:
          'The subject "hatches" receives the action, so the modal passive form "must be secured" is required.',
        explanationZh:
          '主詞「水密艙門」為動作接受者，且情態助動詞 must 後需接原形 be + V-pp，構成被動語態 must be secured。',
      },
      {
        id: 'b25-q02',
        bookId: 25,
        skill: 'tense',
        stemEn:
          'By next Friday, the dockyard engineers ______ the outer pressure hull for nearly three consecutive weeks.',
        options: [
          'will inspect',
          'are inspecting',
          'will have been inspecting',
          'have inspected',
        ],
        correctIndex: 2,
        explanationEn:
          'The future marker "By next Friday" combined with a duration ("for nearly three consecutive weeks") calls for the future perfect progressive: "will have been inspecting."',
        explanationZh:
          '句首有未來完成時間指標 By next Friday，搭配持續時間 for nearly three consecutive weeks，選用未來完成進行式 will have been inspecting 最能強調持續進行的檢修作業。',
      },
      {
        id: 'b25-q03',
        bookId: 25,
        skill: 'vocabulary',
        stemEn:
          'If untreated bilge oil leaks into the harbor basin, it will severely ______ the coastal fishing beds.',
        options: ['submerge', 'contaminate', 'stabilize', 'calibrate'],
        correctIndex: 1,
        explanationEn:
          'Contaminate means to pollute or make an environment impure with harmful substances.',
        explanationZh:
          'contaminate 意為「污染」，符合未處理船底油污洩漏至港灣後造成沿岸漁場污染的語境。',
      },
      {
        id: 'b25-q04',
        bookId: 25,
        skill: 'grammar',
        stemEn:
          '______ the abrupt spike in coolant temperature, the propulsion officer ordered a precautionary shutdown.',
        options: ['Because', 'Consequently', 'Therefore', 'As a result of'],
        correctIndex: 3,
        explanationEn:
          '"The abrupt spike in coolant temperature" is a noun phrase, so the prepositional connector "As a result of" is required.',
        explanationZh:
          '空格後為名詞片語 the abrupt spike in coolant temperature，須使用介係詞片語 as a result of。Because 後接子句，consequently 與 therefore 為連接副詞。',
      },
      {
        id: 'b25-q05',
        bookId: 25,
        skill: 'tense',
        stemEn:
          'The oceanography team ______ has not received the corrected salinity chart from headquarters, even though the sortie starts at dawn.',
        options: ['already', 'yet', 'still', 'anymore'],
        correctIndex: 2,
        explanationEn:
          'Placed before the negative auxiliary "has not," "still" emphasizes that an expected action remains incomplete.',
        explanationZh:
          '置於否定助動詞 has not 之前、用來強調「至今仍然沒有收到」的副詞為 still；yet 與 anymore 多位於句尾。',
      },
      {
        id: 'b25-q06',
        bookId: 25,
        skill: 'vocabulary',
        stemEn:
          'During extended silent running, crews must carefully ration air so they do not ______ oxygen reserves.',
        options: ['deplete', 'augment', 'endorse', 'emit'],
        correctIndex: 0,
        explanationEn:
          'Deplete means to substantially consume or exhaust a limited supply such as oxygen or fuel.',
        explanationZh:
          'deplete 表示「耗盡、大量消耗」，符合潛艦靜音潛航時節約空氣以避免氧氣儲量耗盡的敘述。',
      },
      {
        id: 'b25-q07',
        bookId: 25,
        skill: 'grammar',
        stemEn:
          '______ inside reinforced steel canisters, the spent filter cartridges pose minimal exposure risk to the deck crew.',
        options: ['Sealing', 'To seal', 'Having sealed', 'Sealed'],
        correctIndex: 3,
        explanationEn:
          'The cartridges are passively sealed, so the past participial modifier "Sealed" properly reduces "Because they are sealed."',
        explanationZh:
          '濾芯是被密封的受詞角色，故句首須用過去分詞 Sealed 構成減縮被動分詞片語。',
      },
      {
        id: 'b25-q08',
        bookId: 25,
        skill: 'context',
        stemEn:
          'Chief: Why is the technician wearing a respirator near the aft hatch? Ensign: Welding ______ built up rapidly after the exhaust fan tripped.',
        options: ['thresholds', 'fumes', 'hulls', 'torpedoes'],
        correctIndex: 1,
        explanationEn:
          'Welding fumes are toxic vapors generated by metalwork, which require respiratory protection.',
        explanationZh:
          '排風扇跳脫後迅速累積、需要配戴呼吸防護具的正是焊接「有害煙氣」（fumes）。',
      },
      {
        id: 'b25-q09',
        bookId: 25,
        skill: 'tense',
        stemEn:
          'Two corroded intake pipes ______ replaced this morning when the inspector entered the pump room.',
        options: [
          'were being',
          'are being',
          'have been',
          'will be',
        ],
        correctIndex: 0,
        explanationEn:
          'The past time clause "when the inspector entered" anchors the ongoing passive action in the past progressive passive: "were being replaced."',
        explanationZh:
          '後方時間子句為過去式 when the inspector entered，表示當時正持續進行的被動維修動作，故選過去進行被動 were being。',
      },
      {
        id: 'b25-q10',
        bookId: 25,
        skill: 'vocabulary',
        stemEn:
          'After detecting a hairline crack, engineers reinforced the submarine’s ______ before authorizing any dive beyond 100 meters.',
        options: ['emission', 'fume', 'pressure hull', 'reactor log'],
        correctIndex: 2,
        explanationEn:
          'The pressure hull is the reinforced watertight shell that withstands deep-sea hydrostatic pressure.',
        explanationZh:
          'pressure hull（耐壓船殼）是承受深海靜水壓力的關鍵主結構，發現細微裂痕後必須補強才能深潛。',
      },
      {
        id: 'b25-q11',
        bookId: 25,
        skill: 'grammar',
        stemEn:
          'The coastal monitoring station recorded ______ particulate matter following the harbor dredging operation.',
        options: [
          'many',
          'a large number of',
          'several',
          'a substantial amount of',
        ],
        correctIndex: 3,
        explanationEn:
          '"Particulate matter" is an uncountable noun phrase, so it takes the quantifier "a substantial amount of."',
        explanationZh:
          'particulate matter（懸浮微粒物質）為不可數名詞，應搭配 a substantial amount of；其餘選項皆接複數可數名詞。',
      },
      {
        id: 'b25-q12',
        bookId: 25,
        skill: 'context',
        stemEn:
          'Officer A: Does the older radiation gauge still alert the watch if levels drift upward? Officer B: No, we do not rely on that analog unit ______ since the digital upgrade.',
        options: ['already', 'yet', 'anymore', 'consequently'],
        correctIndex: 2,
        explanationEn:
          '"Not ... anymore" indicates that a previous practice or state has discontinued.',
        explanationZh:
          '否定句搭配 anymore 表示「不再」，說明數位升級後已不再仰賴舊式類比儀表。',
      },
      {
        id: 'b25-q13',
        bookId: 25,
        skill: 'tense',
        stemEn:
          'The containment door ______ locked properly before the leak occurred, because zero traces escaped into the corridor.',
        options: [
          'must have been',
          'must be',
          'should have',
          'could not been',
        ],
        correctIndex: 0,
        explanationEn:
          'Zero leakage provides strong evidence for a confident past passive deduction: "must have been locked."',
        explanationZh:
          '「完全沒有微量洩漏」為強烈過去證據，推測隔離門當時「一定已被妥善鎖閉」，須用情態完成被動 must have been。',
      },
      {
        id: 'b25-q14',
        bookId: 25,
        skill: 'vocabulary',
        stemEn:
          'Sensors automatically trigger an isolation valve whenever exhaust radiation exceeds the mandated safety ______.',
        options: ['threshold', 'coolant', 'ballast', 'torpedo'],
        correctIndex: 0,
        explanationEn:
          'A threshold is the defined limit or point beyond which a warning or safety action activates.',
        explanationZh:
          'threshold 指「警戒門檻、臨界值」，超過法定安全臨界值即自動觸發隔離閥。',
      },
      {
        id: 'b25-q15',
        bookId: 25,
        skill: 'context',
        stemEn:
          'The diesel generator failed its vibration test; ______, the squadron delayed the submarine’s departure until technicians recalibrated the mounts.',
        options: ['due to', 'even though', 'yet', 'therefore'],
        correctIndex: 3,
        explanationEn:
          'A conjunctive adverb preceded by a semicolon and followed by a comma is required to express result: "therefore."',
        explanationZh:
          '分號後接逗號並引導結果子句，須使用連接副詞 therefore（因此）。',
      },
    ],
  },
  {
    id: 26,
    level: 5,
    track: 'advanced',
    titleEn: 'Book 26: Defense Logistics, Media Literacy & Aviation Safety',
    titleZh: '國防財政後勤、媒體識讀與航安法規',
    eclTarget: '82–85',
    primaryTense: 'Present vs. Past Perfect, Interrupted Past Progressive, Concession Clauses & Suffixes',
    themeSummaryZh:
      '本冊涵蓋國防預算分配、新聞媒體偏頗辨識與軍機飛航安全法規，訓練現在完成式與過去完成式及過去簡單式之精準對比、過去進行式中斷句型、否定程度副詞（hardly / scarcely / barely）、讓步對比子句與常見名詞及形容詞衍生字尾。',
    navyNoteZh:
      '海軍航空隊與後勤幕僚在處理經費核銷、飛安事件調查與公共新聞回應時，必須清楚區分事件發生的先後順序，並能辨識新聞報導中的客觀事實與立場偏差。',
    patterns: [
      {
        id: 'b26-p1',
        titleEn: 'Present Perfect vs. Past Perfect vs. Simple Past',
        titleZh: '現在完成式、過去完成式與過去簡單式對比',
        tenseTag: 'Perfect Tense Contrast',
        formula: 'have/has + V-pp (until now) | had + V-pp (before past event) | V-ed (finished past time)',
        affirmative:
          'The logistics bureau had finalized the annual allocation before the budget committee convened yesterday morning.',
        negative:
          'Our squadron has not reported a single runway incursion since the revised safety regulations took effect.',
        question:
          'Had the pilot received updated weather clearance before the helicopter lifted off the frigate deck?',
        shortAnswer: 'Yes, he had. / No, he had not received it yet.',
        explanationZh:
          '過去簡單式用於已結束的明確過去時間點（yesterday, in 2024）；現在完成式連結過去與現在（since, so far, recently）；過去完成式（had + V-pp）則標記「過去某動作之前已先完成的更早動作」。',
        pitfallZh:
          '若句中已包含明確過去時間詞如 last quarter 或 yesterday，不可誤用現在完成式；此外，兩個過去動作若用 before/after 明顯交代先後，雖偶見皆用過去式，但在 ECL 測驗中「較早動作」優先選 had + V-pp。',
      },
      {
        id: 'b26-p2',
        titleEn: 'Interrupted Past Progressive & Negative Adverbs',
        titleZh: '過去進行式中斷句型與否定程度副詞（hardly / scarcely / barely）',
        tenseTag: 'Past Progressive & Negatives',
        formula: 'S + was/were + V-ing when S + V-ed / S + hardly/scarcely/barely + V',
        affirmative:
          'The air controller was reviewing the landing checklist when severe turbulence jolted the approach corridor.',
        negative:
          'Because of the dense coastal fog, the flight crew could barely distinguish the carrier’s centerline lights.',
        question:
          'Were the editors verifying the press statement when the spokesperson issued the formal correction?',
        shortAnswer: 'Yes, they were. / No, they had barely started reading it.',
        explanationZh:
          '過去進行式（was/were + V-ing）描繪正在持續的背景動作，被過去簡單式（when + V-ed）突然打斷。hardly、scarcely、barely 皆含「幾乎不／勉強才」的否定意味，可與情態動詞或一般動詞併用，表達極低程度或極短時間差距。',
        pitfallZh:
          '由於 hardly / scarcely / barely 本身已具否定意義，切勿再與 not 或 never 連用形成雙重否定（不可寫成 couldn’t barely see）。',
      },
      {
        id: 'b26-p3',
        titleEn: 'Concession Clauses & Derivational Suffixes',
        titleZh: '讓步對比子句與名詞／形容詞衍生字尾',
        tenseTag: 'Concession & Word Forms',
        formula: 'Even though/Whereas + S + V, S + V | Despite + N/V-ing | -y/-ous/-ment/-ion/-ance',
        affirmative:
          'Even though fuel expenditure rose sharply, the depot maintained full compliance with quarterly reserve targets.',
        negative:
          'Despite the hazardous crosswinds on the flight deck, the aviation team did not waive a single inspection step.',
        question:
          'Why did the editorial endorse the modernization bill whereas the rival paper questioned its feasibility?',
        shortAnswer: 'Because the editorial focused on long-term readiness rather than short-term costs.',
        explanationZh:
          'even though 引導讓步子句，despite / in spite of 引導名詞片語或動名詞；whereas 則用於對比兩個截然不同的事實。字尾辨識方面，-ment、-ion、-ance 多構成名詞（allocation, compliance），-y 與 -ous 多構成形容詞（hazardous, steady）。',
        pitfallZh:
          'despite 絕對不可直接加 of，也不可直接接完整子句（錯誤：despite of the cost / despite the cost rose；正確：despite the cost / despite the fact that the cost rose）。',
      },
    ],
    vocabulary: [
      {
        id: 'b26-v01',
        bookId: 26,
        lessonNumber: 1,
        word: 'expenditure',
        pos: 'n.',
        ipa: '/ɪkˈspendɪtʃər/',
        meaningZh: '支出；經費開銷',
        definitionEn:
          'The amount of money spent by a government, command, or organization over a specific period.',
        category: 'Finance & Admin',
        collocations: ['defense expenditure', 'curb expenditure'],
        exampleEn:
          'Auditors reviewed fuel and maintenance expenditure across all naval air stations last fiscal year.',
        exampleZh: '稽核人員檢視了上一會計年度各海軍航空站的油料與維修支出。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v02',
        bookId: 26,
        lessonNumber: 1,
        word: 'allocation',
        pos: 'n.',
        ipa: '/ˌæləˈkeɪʃən/',
        meaningZh: '經費或資源分配；撥款',
        definitionEn:
          'An amount of funds, supplies, or time officially designated for a particular unit or purpose.',
        category: 'Finance & Admin',
        collocations: ['budget allocation', 'resource allocation'],
        exampleEn:
          'The updated budget allocation prioritizes spare parts for maritime patrol aircraft.',
        exampleZh: '修訂後的預算分配優先編列海上巡邏機所需的備用零件。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v03',
        bookId: 26,
        lessonNumber: 1,
        word: 'deficit',
        pos: 'n.',
        ipa: '/ˈdefɪsɪt/',
        meaningZh: '赤字；短缺差額',
        definitionEn:
          'The amount by which spending exceeds revenue or a required supply falls short of demand.',
        category: 'Finance & Admin',
        collocations: ['budget deficit', 'supply deficit'],
        exampleEn:
          'Delayed shipments created a temporary deficit in aircraft hydraulic fluid reserves.',
        exampleZh: '交貨延誤導致航空液壓油儲備出現暫時性短缺。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v04',
        bookId: 26,
        lessonNumber: 2,
        word: 'endorse',
        pos: 'v.',
        ipa: '/ɪnˈdɔːrs/',
        meaningZh: '公開支持；背書核可',
        definitionEn:
          'To publicly declare approval or support for a policy, candidate, or official plan.',
        category: 'Finance & Admin',
        collocations: ['publicly endorse', 'endorse a proposal'],
        exampleEn:
          'The joint defense committee voted to endorse the revised maritime safety charter.',
        exampleZh: '聯合國防委員會投票支持修訂後的海上安全憲章。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v05',
        bookId: 26,
        lessonNumber: 2,
        word: 'bias',
        pos: 'n.',
        ipa: '/ˈbaɪəs/',
        meaningZh: '偏見；立場偏向',
        definitionEn:
          'An unfair inclination or prejudice for or against a person, group, or viewpoint in reporting.',
        category: 'Classroom & Study',
        collocations: ['media bias', 'free from bias'],
        exampleEn:
          'Cadets learned to detect subtle framing bias by comparing news reports from three different outlets.',
        exampleZh: '學員透過比較三家不同媒體的新聞報導，學習辨識細微的框架偏見。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v06',
        bookId: 26,
        lessonNumber: 2,
        word: 'editorial',
        pos: 'n.',
        ipa: '/ˌedɪˈtɔːriəl/',
        meaningZh: '社論；評論文章',
        definitionEn:
          'A newspaper or journal article expressing the official opinion of its editors rather than neutral facts.',
        category: 'Classroom & Study',
        collocations: ['newspaper editorial', 'critical editorial'],
        exampleEn:
          'The morning editorial urged lawmakers to examine logistics readiness before reducing coastal patrols.',
        exampleZh: '晨報社論呼籲立法者先檢視後勤戰備，再決定是否縮減沿岸巡弋。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v07',
        bookId: 26,
        lessonNumber: 3,
        word: 'turbulence',
        pos: 'n.',
        ipa: '/ˈtɜːrbjələns/',
        meaningZh: '亂流；劇烈氣流擾動',
        definitionEn:
          'Violent or unsteady movement of air or water that destabilizes aircraft or vessels.',
        category: 'Weather & Travel',
        collocations: ['severe turbulence', 'encounter turbulence'],
        exampleEn:
          'The helicopter climbed two thousand feet to bypass severe turbulence near the mountain ridge.',
        exampleZh: '直升機爬升兩千呎，以避開山脊附近的劇烈亂流。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v08',
        bookId: 26,
        lessonNumber: 3,
        word: 'altimeter',
        pos: 'n.',
        ipa: '/ælˈtɪmɪtər/',
        meaningZh: '高度表；高度計',
        definitionEn:
          'An aviation instrument that measures the altitude of an aircraft above sea level or the ground.',
        category: 'Maintenance & Tech',
        collocations: ['barometric altimeter', 'check the altimeter'],
        exampleEn:
          'Before descending through the cloud layer, the pilot reset the altimeter using tower pressure data.',
        exampleZh: '下降穿雲前，飛行員依據塔台氣壓資料重新校正了高度表。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v09',
        bookId: 26,
        lessonNumber: 3,
        word: 'clearance',
        pos: 'n.',
        ipa: '/ˈklɪrəns/',
        meaningZh: '飛航許可；通關或安全核准',
        definitionEn:
          'Official permission to take off, land, enter restricted airspace, or handle classified data.',
        category: 'Operations & Routine',
        collocations: ['landing clearance', 'security clearance'],
        exampleEn:
          'Air traffic control withheld takeoff clearance until the sweeping vehicle vacated the runway.',
        exampleZh: '航管中心暫緩核發起飛許可，直到清道車駛離跑道。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v10',
        bookId: 26,
        lessonNumber: 4,
        word: 'hazardous',
        pos: 'adj.',
        ipa: '/ˈhæzərdəs/',
        meaningZh: '危險的；具危害性的',
        definitionEn:
          'Involving significant risk or danger to health, equipment, or operational safety.',
        category: 'Maintenance & Tech',
        collocations: ['hazardous materials', 'hazardous conditions'],
        exampleEn:
          'Ground crews posted warning placards around the hangar storing hazardous aviation solvents.',
        exampleZh: '地勤人員在存放危險航空溶劑的機棚周圍張貼了警示牌。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v11',
        bookId: 26,
        lessonNumber: 4,
        word: 'compliance',
        pos: 'n.',
        ipa: '/kəmˈplaɪəns/',
        meaningZh: '法規遵循；符合標準',
        definitionEn:
          'The act or state of obeying an official rule, regulation, standard, or order.',
        category: 'Finance & Admin',
        collocations: ['strict compliance', 'in compliance with'],
        exampleEn:
          'Inspectors commended the maintenance depot for its full compliance with aviation safety statutes.',
        exampleZh: '督察官肯定維修庫完全遵循飛航安全法規。',
        isNavySpecial: false,
      },
      {
        id: 'b26-v12',
        bookId: 26,
        lessonNumber: 4,
        word: 'suspension',
        pos: 'n.',
        ipa: '/səˈspenʃən/',
        meaningZh: '暫停；停飛或停權處分',
        definitionEn:
          'The temporary halting of operations, privileges, or flights pending review or repair.',
        category: 'Finance & Admin',
        collocations: ['temporary suspension', 'flight suspension'],
        exampleEn:
          'Two unresolved hydraulic leaks triggered a temporary suspension of night training sorties.',
        exampleZh: '兩起尚未排除的液壓洩漏事件，導致夜間訓練任務暫停執行。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b26-q01',
        bookId: 26,
        skill: 'tense',
        stemEn:
          'The aviation safety board ______ three witness statements before the press briefing began at noon.',
        options: [
          'has reviewed',
          'had reviewed',
          'was reviewing',
          'reviews',
        ],
        correctIndex: 1,
        explanationEn:
          'The review finished prior to another past action ("began at noon"), requiring the past perfect "had reviewed."',
        explanationZh:
          '審閱證詞發生在過去事件「中午記者會開始」之前，須使用過去完成式 had reviewed。',
      },
      {
        id: 'b26-q02',
        bookId: 26,
        skill: 'grammar',
        stemEn:
          '______ the defense ministry reduced administrative travel, overall fuel expenditure increased because of joint exercises.',
        options: ['Despite', 'In spite of', 'Even though', 'Because of'],
        correctIndex: 2,
        explanationEn:
          'A complete clause follows the blank, so the subordinating conjunction "Even though" is required to express concession.',
        explanationZh:
          '空格後接完整子句，表讓步語氣應選從屬連接詞 Even though；Despite 與 In spite of 後僅能接名詞或動名詞。',
      },
      {
        id: 'b26-q03',
        bookId: 26,
        skill: 'vocabulary',
        stemEn:
          'When evaluating an opinion piece about defense spending, cadets should separate verified data from the writer’s political ______.',
        options: ['bias', 'altimeter', 'clearance', 'turbulence'],
        correctIndex: 0,
        explanationEn:
          'Bias means an unfair preference or inclination that distorts objective reporting.',
        explanationZh:
          'bias 指「立場偏見」，媒體識讀要求區分可驗證事實與作者的政治偏見。',
      },
      {
        id: 'b26-q04',
        bookId: 26,
        skill: 'tense',
        stemEn:
          'The flight deck officer was signaling the helicopter to hover when a sudden downdraft ______ the landing spot.',
        options: ['struck', 'has struck', 'strikes', 'had been striking'],
        correctIndex: 0,
        explanationEn:
          'An ongoing past progressive action ("was signaling") interrupted by a sudden event takes the simple past "struck."',
        explanationZh:
          '過去進行式動作被突發事件中斷時，when 子句須用過去簡單式 struck。',
      },
      {
        id: 'b26-q05',
        bookId: 26,
        skill: 'grammar',
        stemEn:
          'The radar screen flickered so badly during the storm that the controller could ______ read the altitude tag.',
        options: ['barely not', 'not hardly', 'scarcely not', 'barely'],
        correctIndex: 3,
        explanationEn:
          '"Barely" is already negative in meaning, so it must not be combined with "not."',
        explanationZh:
          'barely 本身具否定意義「幾乎無法」，切勿與 not 連用造成雙重否定。',
      },
      {
        id: 'b26-q06',
        bookId: 26,
        skill: 'vocabulary',
        stemEn:
          'Airlines and naval squadrons face strict ______ with altitude limits, or they risk temporary flight suspension.',
        options: ['compliance', 'editorial', 'deficit', 'expenditure'],
        correctIndex: 0,
        explanationEn:
          'Compliance means obedience to official laws, standards, or operational regulations.',
        explanationZh:
          'compliance 表示「遵循、符合法規」，與高度限制及停飛風險語意相符。',
      },
      {
        id: 'b26-q07',
        bookId: 26,
        skill: 'grammar',
        stemEn:
          'Improper storage of jet fuel creates a ______ condition inside enclosed shipboard hangars.',
        options: ['hazard', 'hazardously', 'hazardness', 'hazardous'],
        correctIndex: 3,
        explanationEn:
          'An adjective ending in -ous ("hazardous") is needed to modify the noun "condition."',
        explanationZh:
          '空格位於冠詞 a 與名詞 condition 之間，需填入形容詞字尾 -ous 形成的 hazardous。',
      },
      {
        id: 'b26-q08',
        bookId: 26,
        skill: 'tense',
        stemEn:
          'Since the revised maintenance directives took effect in January, our wing ______ zero ground collisions.',
        options: ['experienced', 'has experienced', 'had experienced', 'will experience'],
        correctIndex: 1,
        explanationEn:
          'A "since + past event" clause linking past to present requires the present perfect "has experienced."',
        explanationZh:
          'Since 引導過去起點並強調持續至現在的成果，主要子句須使用現在完成式 has experienced。',
      },
      {
        id: 'b26-q09',
        bookId: 26,
        skill: 'context',
        stemEn:
          'Tower: Patrol 42, hold short of Runway 09. Pilot: Roger, standing by until we receive takeoff ______.',
        options: ['clearance', 'allocation', 'deficit', 'bias'],
        correctIndex: 0,
        explanationEn:
          'Clearance is official permission from air traffic control to depart or land.',
        explanationZh:
          '航管通話中等待起飛許可應使用 clearance（takeoff clearance）。',
      },
      {
        id: 'b26-q10',
        bookId: 26,
        skill: 'vocabulary',
        stemEn:
          'If procurement outlays exceed the approved annual ceiling, the base will finish the quarter with a budget ______.',
        options: ['suspension', 'deficit', 'turbulence', 'clearance'],
        correctIndex: 1,
        explanationEn:
          'A deficit occurs when spending is greater than the available funds or income.',
        explanationZh:
          '支出超過核定預算上限時，會出現預算「赤字／短缺」（deficit）。',
      },
      {
        id: 'b26-q11',
        bookId: 26,
        skill: 'grammar',
        stemEn:
          'The coastal station focuses on anti-submarine patrols, ______ the northern wing concentrates on air defense interception.',
        options: ['despite', 'consequently', 'whereas', 'therefore'],
        correctIndex: 2,
        explanationEn:
          '"Whereas" introduces a clause contrasting two different operational roles.',
        explanationZh:
          'whereas 用來對比兩個單位的不同任務職掌，符合句意與子句結構。',
      },
      {
        id: 'b26-q12',
        bookId: 26,
        skill: 'context',
        stemEn:
          'Which statement best reflects a news editorial rather than a straight factual report?',
        options: [
          'The frigate arrived at Zuoying Harbor at 0730 hours on Monday.',
          'Defense officials released a 42-page budget appendix yesterday.',
          'Two inspectors calibrated the runway altimeter station before dawn.',
          'Lawmakers should immediately endorse the vessel upgrade plan before readiness erodes.',
        ],
        correctIndex: 3,
        explanationEn:
          'An editorial advocates an opinion ("should immediately endorse"), unlike objective factual statements.',
        explanationZh:
          '社論（editorial）會提出立場主張與價值判斷（should immediately endorse），而非單純陳述客觀數據與時間。',
      },
      {
        id: 'b26-q13',
        bookId: 26,
        skill: 'tense',
        stemEn:
          'Last fiscal quarter, the supply command ______ over four million dollars to dockside overhaul contracts.',
        options: ['has allocated', 'allocates', 'allocated', 'had been allocating'],
        correctIndex: 2,
        explanationEn:
          '"Last fiscal quarter" identifies a completed past period, requiring the simple past "allocated."',
        explanationZh:
          'Last fiscal quarter 為已結束的明確過去時間，動詞須用過去簡單式 allocated。',
      },
      {
        id: 'b26-q14',
        bookId: 26,
        skill: 'vocabulary',
        stemEn:
          'After three pilots reported sudden drops in altitude, the inspector verified each aircraft’s ______ setting.',
        options: ['editorial', 'altimeter', 'expenditure', 'suspension'],
        correctIndex: 1,
        explanationEn:
          'An altimeter measures aircraft altitude and must be calibrated properly to barometric pressure.',
        explanationZh:
          '飛行員回報高度異常下降時，督察官須確認高度表（altimeter）設定是否正確。',
      },
      {
        id: 'b26-q15',
        bookId: 26,
        skill: 'context',
        stemEn:
          'Reporter: Was the training squadron permanently disbanded? Spokesperson: No, it is merely a temporary ______ while engineers complete structural checks.',
        options: ['allocation', 'compliance', 'suspension', 'bias'],
        correctIndex: 2,
        explanationEn:
          'A temporary suspension halts activities briefly during inspections without permanently ending them.',
        explanationZh:
          '結構檢查期間的暫時停止運作稱為 temporary suspension（暫停／暫時停飛）。',
      },
    ],
  },
  {
    id: 27,
    level: 5,
    track: 'advanced',
    titleEn: 'Book 27: Combat Readiness, High-Voltage Safety & Technical Orders',
    titleZh: '戰備訓令、高壓安全與技令判讀',
    eclTarget: '84–87',
    primaryTense: 'Be + To-Infinitive Orders, Volition Clauses, -ever Pronouns & Reciprocals',
    themeSummaryZh:
      '本冊聚焦戰備命令下達、艦上高壓電氣安全與技術命令（TO）判讀，重點涵蓋 be + to-infinitive 軍事指令與排程、will / won’t / wouldn’t 表意願與拒絕、方式副詞子句（as / just as instructed）、-ever 複合關係詞、相互代名詞（each other / one another）與形容詞字尾 -ic / -ical。',
    navyNoteZh:
      '海軍艦艇擁有密集的配電盤與高壓雷達迴路，人員在依技令（Technical Order）檢修時，任何誤操作皆可能導致觸電危安；閱讀英文正式命令更須熟悉 be to + V 的強制性語氣。',
    patterns: [
      {
        id: 'b27-p1',
        titleEn: 'Be + To-Infinitive for Official Orders & Schedules',
        titleZh: 'be + to-infinitive 軍事指令與正式排程',
        tenseTag: 'Formal Directive Pattern',
        formula: 'S + am/is/are + (not) + to + base verb',
        affirmative:
          'All watchstanders are to wear insulated gloves whenever testing live high-voltage panels.',
        negative:
          'No apprentice technician is to bypass a safety interlock under any circumstances.',
        question:
          'Are the engineering cadets to report to Pier 5 immediately after the morning inspection?',
        shortAnswer: 'Yes, they are. / No, they are to remain in the classroom.',
        explanationZh:
          '在軍事命令、操演通告與技術手冊中，be + to + 原形動詞表達極具約束力的指示、禁止（be not to）或既定官方排程，語氣比 should 更正式且嚴格。',
        pitfallZh:
          '此結構須注意主詞單複數與 be 動詞一致，且不可在 to 後接動名詞或過去分詞（主動義務用 is to inspect，被動義務用 is to be inspected）。',
      },
      {
        id: 'b27-p2',
        titleEn: 'Volition / Refusal (will/won’t/wouldn’t) & Manner Clauses',
        titleZh: '意願與拒絕情態詞及方式副詞子句',
        tenseTag: 'Volition & Manner Clauses',
        formula: 'S + won’t / wouldn’t + V (refusal) | S + V + as / just as + (S + V / V-pp)',
        affirmative:
          'The duty electrician calibrated the circuit meter just as instructed in the revised technical order.',
        negative:
          'The backup breaker would not reset even after the crew isolated the overloaded busbar.',
        question:
          'Will you double-check the grounding strap as the safety manual specifies?',
        shortAnswer: 'Yes, I will do it right away. / No, the strap won’t lock onto this bolt.',
        explanationZh:
          'will / won’t（現在）與 wouldn’t（過去）除表達人物意願或拒絕外，亦常用於描述機器設備「不肯運轉／無法啟動」。方式副詞子句由 as 或 just as 引導，表達「完全依照……指示／方式」執行。',
        pitfallZh:
          '正式英文表達「依照指示操作」應使用 as instructed 或 just as the manual states，切勿受口語干擾誤用 like the manual states（like 傳統上後接名詞片語，在標準文法考試中不引導子句）。',
      },
      {
        id: 'b27-p3',
        titleEn: '-ever Compound Relatives, Reciprocals & -ic/-ical Suffixes',
        titleZh: '-ever 複合關係詞、相互代名詞與 -ic / -ical 字尾',
        tenseTag: 'Relatives & Suffixes',
        formula: 'whoever / whatever / whichever / whenever / wherever | each other / one another | -ic / -ical',
        affirmative:
          'Whichever technician identifies an electrical surge must alert the bridge and assist one another during isolation.',
        negative:
          'Never leave ungrounded cables exposed, no matter whatever schedule pressure you face.',
        question:
          'Do the two watch teams cross-check each other’s lockout tags before energizing the line?',
        shortAnswer: 'Yes, they always verify each other’s tags.',
        explanationZh:
          '-ever 複合詞可引導名詞子句（whoever discovers the fault）或讓步副詞子句（however urgent the task is）。each other 傳統用於兩者之間，one another 用於三者以上，但在當代美軍英語中常互換使用且皆需置於動詞或介係詞受詞位置。形容詞字尾 -ic 與 -ical（如 electric / electrical、historic / historical）須留意語義差異。',
        pitfallZh:
          '不可同時堆疊 no matter 與 whatever（請擇一使用：whatever pressure 或 no matter what pressure）。此外，electric 強調「用電運作的器具」，electrical 則指「與電學、電路或配電相關的」。',
      },
    ],
    vocabulary: [
      {
        id: 'b27-v01',
        bookId: 27,
        lessonNumber: 1,
        word: 'directive',
        pos: 'n.',
        ipa: '/dəˈrektɪv/',
        meaningZh: '正式訓令；上級指示',
        definitionEn:
          'An official written order or instruction issued by a military command or authority.',
        category: 'Operations & Routine',
        collocations: ['command directive', 'issue a directive'],
        exampleEn:
          'Fleet headquarters released a new directive updating emergency power restoration steps.',
        exampleZh: '艦隊司令部發布了一道新訓令，更新緊急復電程序。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v02',
        bookId: 27,
        lessonNumber: 1,
        word: 'readiness',
        pos: 'n.',
        ipa: '/ˈredinəs/',
        meaningZh: '戰備狀態；準備就緒度',
        definitionEn:
          'The state of being fully prepared, equipped, and trained for immediate military deployment.',
        category: 'Operations & Routine',
        collocations: ['combat readiness', 'maintain readiness'],
        exampleEn:
          'Weekly blackout drills verify the ship’s combat readiness under degraded power conditions.',
        exampleZh: '每週的斷電演練用於驗證艦艇在電力受損下的戰備能力。',
        isNavySpecial: true,
      },
      {
        id: 'b27-v03',
        bookId: 27,
        lessonNumber: 1,
        word: 'mandatory',
        pos: 'adj.',
        ipa: '/ˈmændətɔːri/',
        meaningZh: '強制的；必須執行的',
        definitionEn:
          'Required by official law, regulation, or command order with no option to skip.',
        category: 'Operations & Routine',
        collocations: ['mandatory briefing', 'mandatory lockout'],
        exampleEn:
          'De-energizing the switchboard is mandatory before technicians remove the protective cover.',
        exampleZh: '技師拆除防護蓋板之前，強制要求先將配電盤斷電。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v04',
        bookId: 27,
        lessonNumber: 2,
        word: 'insulation',
        pos: 'n.',
        ipa: '/ˌɪnsəˈleɪʃən/',
        meaningZh: '絕緣材料；絕緣層',
        definitionEn:
          'Protective material covering wires or components to prevent electric current or heat from escaping.',
        category: 'Maintenance & Tech',
        collocations: ['rubber insulation', 'damaged insulation'],
        exampleEn:
          'The chief spotted cracked insulation on the feeder cable behind the radar cabinet.',
        exampleZh: '士官長在雷達機櫃後方的饋線電纜上發現了龜裂的絕緣層。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v05',
        bookId: 27,
        lessonNumber: 2,
        word: 'circuit',
        pos: 'n.',
        ipa: '/ˈsɜːrkɪt/',
        meaningZh: '電路；迴路',
        definitionEn:
          'A complete closed path along which electric current flows to power equipment.',
        category: 'Maintenance & Tech',
        collocations: ['short circuit', 'circuit breaker'],
        exampleEn:
          'Salt spray inside the junction box triggered a short circuit across the deck lights.',
        exampleZh: '接線盒內滲入鹽霧，導致甲板照明發生短路。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v06',
        bookId: 27,
        lessonNumber: 2,
        word: 'grounding',
        pos: 'n.',
        ipa: '/ˈɡraʊndɪŋ/',
        meaningZh: '接地保護',
        definitionEn:
          'The deliberate connection of electrical equipment to the earth or ship hull to disperse fault current safely.',
        category: 'Maintenance & Tech',
        collocations: ['proper grounding', 'grounding strap'],
        exampleEn:
          'Without proper grounding, a lightning strike could disable the bridge navigation consoles.',
        exampleZh: '若缺乏妥善接地保護，雷擊可能導致艦橋導航控制台失效。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v07',
        bookId: 27,
        lessonNumber: 3,
        word: 'voltage',
        pos: 'n.',
        ipa: '/ˈvoʊltɪdʒ/',
        meaningZh: '電壓',
        definitionEn:
          'The electrical potential difference measured in volts that drives current through a circuit.',
        category: 'Maintenance & Tech',
        collocations: ['high voltage', 'voltage drop'],
        exampleEn:
          'Posted placards warn sailors against touching any terminal labeled high voltage.',
        exampleZh: '張貼的警示牌提醒水兵切勿觸碰任何標示高電壓的接線端子。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v08',
        bookId: 27,
        lessonNumber: 3,
        word: 'surge',
        pos: 'n.',
        ipa: '/sɜːrdʒ/',
        meaningZh: '突波；瞬間電流飆升',
        definitionEn:
          'A sudden and brief dramatic increase in electrical current, voltage, or pressure.',
        category: 'Maintenance & Tech',
        collocations: ['power surge', 'surge protector'],
        exampleEn:
          'A power surge during shore-tie switching damaged two unshielded communication amplifiers.',
        exampleZh: '岸電切換期間發生的電力突波，損壞了兩台未加裝防護的通訊放大器。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v09',
        bookId: 27,
        lessonNumber: 3,
        word: 'electrocute',
        pos: 'v.',
        ipa: '/ɪˈlektrəkjuːt/',
        meaningZh: '使觸電致傷或致死',
        definitionEn:
          'To seriously injure or kill someone by passing a dangerous electric current through the body.',
        category: 'Medical & Fitness',
        collocations: ['be electrocuted', 'risk of electrocution'],
        exampleEn:
          'Touching a wet live breaker with bare hands could electrocute a sailor instantly.',
        exampleZh: '赤手觸碰潮濕的帶電斷路器可能瞬間造成水兵觸電危及生命。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v10',
        bookId: 27,
        lessonNumber: 4,
        word: 'specification',
        pos: 'n.',
        ipa: '/ˌspesɪfɪˈkeɪʃən/',
        meaningZh: '技術規格；設計標準',
        definitionEn:
          'A detailed engineering requirement describing exact dimensions, materials, or performance limits.',
        category: 'Maintenance & Tech',
        collocations: ['technical specification', 'meet specifications'],
        exampleEn:
          'Every replacement transformer must satisfy the original military specification.',
        exampleZh: '每一顆更換用變壓器皆須符合原本的軍用技術規格。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v11',
        bookId: 27,
        lessonNumber: 4,
        word: 'schematic',
        pos: 'n.',
        ipa: '/skɪˈmætɪk/',
        meaningZh: '電路／系統示意圖',
        definitionEn:
          'A simplified technical diagram using standard symbols to show how parts of a system connect.',
        category: 'Maintenance & Tech',
        collocations: ['wiring schematic', 'trace a schematic'],
        exampleEn:
          'The technician traced the fault line on the wiring schematic before disconnecting any relays.',
        exampleZh: '技師在斷開任何繼電器之前，先在配線示意圖上追蹤了故障迴路。',
        isNavySpecial: false,
      },
      {
        id: 'b27-v12',
        bookId: 27,
        lessonNumber: 4,
        word: 'calibrate',
        pos: 'v.',
        ipa: '/ˈkælɪbreɪt/',
        meaningZh: '校正；調校儀器精度',
        definitionEn:
          'To adjust or mark a measuring instrument accurately against a known reference standard.',
        category: 'Maintenance & Tech',
        collocations: ['calibrate a meter', 'precisely calibrated'],
        exampleEn:
          'Metrology personnel calibrate all digital voltmeters every six months.',
        exampleZh: '計量人員每六個月會校正一次所有數位伏特計。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b27-q01',
        bookId: 27,
        skill: 'grammar',
        stemEn:
          'According to the morning safety memo, all maintenance personnel ______ energize the transformer until the chief signs the lockout sheet.',
        options: [
          'are not to',
          'are not',
          'must not to',
          'do not to',
        ],
        correctIndex: 0,
        explanationEn:
          'The formal military prohibition structure is "be not to + base verb" (are not to energize).',
        explanationZh:
          '軍事正式訓令表達禁止命令時使用 be not to + 原形動詞，故選 are not to。',
      },
      {
        id: 'b27-q02',
        bookId: 27,
        skill: 'vocabulary',
        stemEn:
          'Moisture inside the control panel caused a sudden ______ that tripped the entire starboard lighting bank.',
        options: ['readiness', 'short circuit', 'directive', 'schematic'],
        correctIndex: 1,
        explanationEn:
          'A short circuit occurs when current takes an unintended low-resistance path, tripping breakers.',
        explanationZh:
          '控制面板受潮引發「短路」（short circuit），造成右舷照明迴路全數跳脫。',
      },
      {
        id: 'b27-q03',
        bookId: 27,
        skill: 'tense',
        stemEn:
          'Earlier today, the emergency diesel generator simply ______ start, even though the battery read full charge.',
        options: ['will not', 'must not', 'shall not', 'would not'],
        correctIndex: 3,
        explanationEn:
          'For past refusal or failure of a machine to operate ("Earlier today"), use "would not" + base verb.',
        explanationZh:
          '描述過去（Earlier today）設備「就是不肯啟動／拒絕運作」的語氣，應使用 wouldn’t（would not）。',
      },
      {
        id: 'b27-q04',
        bookId: 27,
        skill: 'grammar',
        stemEn:
          'Please connect the test leads to terminals A and B ______ shown in Technical Order 27-B.',
        options: ['just as', 'such as', 'like as', 'even as'],
        correctIndex: 0,
        explanationEn:
          '"Just as" introduces a reduced adverb clause of manner meaning "in the exact way that."',
        explanationZh:
          'just as（完全依照）引導方式副詞子句的減縮形態 shown in...，符合技令判讀語境。',
      },
      {
        id: 'b27-q05',
        bookId: 27,
        skill: 'grammar',
        stemEn:
          '______ enters the radar transmitter room must log both time in and time out with the watch officer.',
        options: ['Whomever', 'Whoever', 'Whatever', 'No matter who'],
        correctIndex: 1,
        explanationEn:
          'The pronoun acts as the subject of the verb "enters," so the nominative compound pronoun "Whoever" is required.',
        explanationZh:
          '空格在名詞子句中作主詞搭配動詞 enters，應選主格複合關係代名詞 Whoever。',
      },
      {
        id: 'b27-q06',
        bookId: 27,
        skill: 'vocabulary',
        stemEn:
          'Wearing heavy rubber gloves protects technicians if a wire’s outer ______ has become brittle and cracked.',
        options: ['voltage', 'insulation', 'surge', 'directive'],
        correctIndex: 1,
        explanationEn:
          'Insulation is the protective coating around conductors that stops electric current from leaking out.',
        explanationZh:
          'insulation 指電線外層的「絕緣層」，脆化龜裂時必須靠絕緣手套保護人員安全。',
      },
      {
        id: 'b27-q07',
        bookId: 27,
        skill: 'context',
        stemEn:
          'Safety Chief: Are the cadets familiar with the new high-voltage rescue hook? Instructor: Yes, they practiced assisting ______ during yesterday’s drill.',
        options: ['themselves', 'each', 'one another', 'others another'],
        correctIndex: 2,
        explanationEn:
          '"One another" is the reciprocal pronoun showing mutual assistance among three or more cadets.',
        explanationZh:
          '表達多位學員「彼此互相協助」應使用相互代名詞 one another（或 each other）。',
      },
      {
        id: 'b27-q08',
        bookId: 27,
        skill: 'grammar',
        stemEn:
          'The chief engineer consulted two different ______ diagrams before isolating the damaged power relay.',
        options: ['electric', 'electricity', 'electrify', 'electrical'],
        correctIndex: 3,
        explanationEn:
          'Use "electrical" for things related to the field, design, or systems of electricity (diagrams, safety, engineers).',
        explanationZh:
          '與電學系統、圖表、安全相關的修飾語須選用 -ical 字尾的 electrical（如 electrical diagrams / electrical safety）。',
      },
      {
        id: 'b27-q09',
        bookId: 27,
        skill: 'vocabulary',
        stemEn:
          'To ensure accurate readings, the metrology lab must ______ every shipboard voltmeter twice a year.',
        options: ['electrocute', 'surge', 'calibrate', 'ground'],
        correctIndex: 2,
        explanationEn:
          'Calibrate means to check and adjust a measuring tool against a certified standard.',
        explanationZh:
          'calibrate 意為「校正、調校儀器」，確保伏特計讀數準確無誤。',
      },
      {
        id: 'b27-q10',
        bookId: 27,
        skill: 'context',
        stemEn:
          'Watch Officer: Why did both radio receivers fail when the shore cable kicked in? Electrician: A sudden power ______ overloaded their internal fuses.',
        options: ['surge', 'schematic', 'readiness', 'specification'],
        correctIndex: 0,
        explanationEn:
          'A power surge is a sudden spike in voltage or current capable of blowing fuses.',
        explanationZh:
          '電力切換時的瞬間電流飆升稱為 power surge（電力突波），會燒毀內部保險絲。',
      },
      {
        id: 'b27-q11',
        bookId: 27,
        skill: 'tense',
        stemEn:
          'The joint readiness team ______ arrive at the naval pier at 0600 sharp for the unannounced power drill.',
        options: ['is to', 'was to been', 'are to be', 'is been to'],
        correctIndex: 0,
        explanationEn:
          'The collective singular subject "team" takes "is to" + base verb to express a formal scheduled order.',
        explanationZh:
          '單數集合名詞 team 搭配 is to + 原形動詞 arrive，表達正式排定之操演行程。',
      },
      {
        id: 'b27-q12',
        bookId: 27,
        skill: 'vocabulary',
        stemEn:
          'Because wearing ear protection inside the turbine space is ______, any sailor entering without plugs will be cited.',
        options: ['schematic', 'calibrated', 'mandatory', 'grounded'],
        correctIndex: 2,
        explanationEn:
          'Mandatory means strictly required by rule or regulation with no exceptions.',
        explanationZh:
          'mandatory 意為「強制的、必須執行的」，符合違規即遭處分的語境。',
      },
      {
        id: 'b27-q13',
        bookId: 27,
        skill: 'context',
        stemEn:
          'Technician A: Where does wire 14-C terminate inside the console? Technician B: Hold on, let me trace it on the wiring ______ first.',
        options: ['directive', 'voltage', 'readiness', 'schematic'],
        correctIndex: 3,
        explanationEn:
          'A wiring schematic is a technical diagram illustrating how electrical components and leads interconnect.',
        explanationZh:
          '用來追蹤電線終端連接位置的技術圖稱為 wiring schematic（配線示意圖）。',
      },
      {
        id: 'b27-q14',
        bookId: 27,
        skill: 'tense',
        stemEn:
          'Safety inspectors check that every portable welding unit ______ grounded properly before crews begin cutting steel.',
        options: ['was being', 'is', 'will have', 'had'],
        correctIndex: 1,
        explanationEn:
          'The verb "check" in the present simple describing standing safety policy pairs with present simple "is grounded."',
        explanationZh:
          '描述例行安全查驗規範時，主要子句與名詞子句皆使用現在簡單式，被動式為 is grounded。',
      },
      {
        id: 'b27-q15',
        bookId: 27,
        skill: 'context',
        stemEn:
          '______ heavy the storm becomes tonight, the shore-tie crew will stay on watch until voltage remains steady.',
        options: ['Whatever', 'Whichever', 'However', 'Whenever'],
        correctIndex: 2,
        explanationEn:
          '"However + adjective + S + V" expresses concession ("no matter how heavy the storm becomes").',
        explanationZh:
          '修飾形容詞 heavy 表「無論風暴變得多強烈」，必須使用複合副詞 However。',
      },
    ],
  },
  {
    id: 28,
    level: 5,
    track: 'advanced',
    titleEn: 'Book 28: Strategic Navigation, Weather Operations & Coalition Briefings',
    titleZh: '戰略航行、氣象作戰與聯軍簡報',
    eclTarget: '86–89',
    primaryTense: 'Future Perfect Progressive, Prepositional Relative Clauses, Subjunctive & Negative Inversion',
    themeSummaryZh:
      '本冊聚焦遠洋戰略航行、海洋氣象研判與多國聯軍簡報，強化未來完成進行式與未來進行式、非限定與介係詞關係子句（in which / by whom / of which）、正式假設法與否定副詞倒裝（Rarely / Seldom），以及專業人物字尾（-ist / -or / -er）與時間順序連接副詞。',
    navyNoteZh:
      '海軍艦長與戰情官在參與聯軍會議與航行簡報時，常運用介係詞關係子句與正式假設法來傳達嚴謹規範，並以否定副詞倒裝強調重大安全警訊。',
    patterns: [
      {
        id: 'b28-p1',
        titleEn: 'Future Perfect Progressive & Future Progressive',
        titleZh: '未來完成進行式與未來進行式',
        tenseTag: 'Future Progressive Forms',
        formula: 'S + will have been + V-ing (duration up to future point) | S + will be + V-ing (in progress at future time)',
        affirmative:
          'By 0800 tomorrow, the task force will have been navigating through the monsoon squall for fourteen consecutive hours.',
        negative:
          'The coalition vessels will not be conducting live-fire serials while visibility remains below one nautical mile.',
        question:
          'How long will the meteorologist have been tracking the typhoon’s trajectory when the briefing opens?',
        shortAnswer: 'She will have been tracking it for nearly thirty-six hours.',
        explanationZh:
          '未來進行式（will be + V-ing）描繪未來特定時刻「正在進行中」的動作；未來完成進行式（will have been + V-ing）則強調從過去或現在一路持續到未來某基準點的「累積時間長度」。',
        pitfallZh:
          '未來完成進行式句中常配合 by + 未來時間點 與 for + 時間長度 併用，且不可用於靜態動詞（如 know、own、remain 應改用未來完成式 will have + V-pp）。',
      },
      {
        id: 'b28-p2',
        titleEn: 'Non-Restrictive & Prepositional Relative Clauses',
        titleZh: '非限定與介係詞關係子句',
        tenseTag: 'Formal Relative Clauses',
        formula: 'N, prep + which / whom + S + V | N, the + noun + of which + V',
        affirmative:
          'The coalition commander outlined a revised waypoint corridor, within which escort frigates maintained strict radar discipline.',
        negative:
          'Admiral Chen, with whom our liaison officer coordinated the sea-lane schedule, did not alter the departure window.',
        question:
          'Did the navigator inspect the digital chart on which the coastal shoals are marked?',
        shortAnswer: 'Yes, it is the exact chart on which he plotted our bearings.',
        explanationZh:
          '正式簡報與條約文本常將介係詞提前置於關係代名詞 which（事物）或 whom（人）之前；非限定關係子句需以逗號與先行詞隔開，提供補充資訊，且不可使用 that。',
        pitfallZh:
          '介係詞後絕不可接 who 或 that（錯誤：in that / with who；正確：in which / with whom）。此外，of which 常用於表達無生命名詞的所屬關係。',
      },
      {
        id: 'b28-p3',
        titleEn: 'Formal Subjunctive, Negative Inversion & Agent Suffixes',
        titleZh: '正式假設法、否定副詞倒裝與專業人物字尾',
        tenseTag: 'Subjunctive & Inversion',
        formula: 'require/insist that S + (not) + base V | Rarely/Seldom + aux + S + V | -ist / -or / -er',
        affirmative:
          'Rarely have we observed such a rapid drop in the barometer; the admiral insisted that every ship secure deck gear immediately.',
        negative:
          'Seldom does the coalition staff approve an unverified bearing without consulting the senior navigator.',
        question:
          'Was it essential that the interpreter review the joint operational annex before the press conference?',
        shortAnswer: 'Yes, it was vital that he review every clause carefully.',
        explanationZh:
          '正式假設法用於要求、建議或重要性形容詞（essential, vital, mandatory）後的 that 子句，動詞一律使用原形（否定為 not + 原形動詞）。否定副詞 rarely / seldom 移至句首強調時，主詞與助動詞必須倒裝。專業人物字尾包含 -ist（meteorologist）、-or（navigator）、-er（interpreter）。',
        pitfallZh:
          '在假設法 that 子句中不可依主詞加 -s 或隨主句改成過去式（錯誤：insisted that he secures / secured；正確：insisted that he secure）。倒裝句中不可遺漏助動詞（錯誤：Rarely we see...；正確：Rarely do we see...）。',
      },
    ],
    vocabulary: [
      {
        id: 'b28-v01',
        bookId: 28,
        lessonNumber: 1,
        word: 'trajectory',
        pos: 'n.',
        ipa: '/trəˈdʒektəri/',
        meaningZh: '軌跡；颱風或飛行器路徑',
        definitionEn:
          'The curved path followed by a storm system, missile, vessel, or moving object over time.',
        category: 'Weather & Travel',
        collocations: ['projected trajectory', 'shift trajectory'],
        exampleEn:
          'Weather satellites confirmed that the typhoon’s trajectory had curved north of the exercise box.',
        exampleZh: '氣象衛星證實颱風路徑已向演習海區北方轉向。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v02',
        bookId: 28,
        lessonNumber: 1,
        word: 'waypoint',
        pos: 'n.',
        ipa: '/ˈweɪpɔɪnt/',
        meaningZh: '航路點；航海定位轉向點',
        definitionEn:
          'A predetermined set of coordinates along a sea or air route used to guide navigation.',
        category: 'Naval & Maritime',
        collocations: ['next waypoint', 'plot a waypoint'],
        exampleEn:
          'The officer of the deck ordered a five-degree turn as the destroyer passed waypoint Bravo.',
        exampleZh: '驅逐艦通過 B 號航路點時，值更艦務官下令轉向五度。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v03',
        bookId: 28,
        lessonNumber: 1,
        word: 'bearing',
        pos: 'n.',
        ipa: '/ˈberɪŋ/',
        meaningZh: '方位角',
        definitionEn:
          'The horizontal angle or compass direction of an object relative to north or a ship’s heading.',
        category: 'Naval & Maritime',
        collocations: ['magnetic bearing', 'relative bearing'],
        exampleEn:
          'The lookout reported a cargo vessel holding a steady bearing off the port bow.',
        exampleZh: '瞭望員回報一艘貨輪在左舷船艏方向維持固定方位角。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v04',
        bookId: 28,
        lessonNumber: 2,
        word: 'barometer',
        pos: 'n.',
        ipa: '/bəˈrɑːmɪtər/',
        meaningZh: '氣壓計',
        definitionEn:
          'An instrument used to measure atmospheric pressure and forecast approaching storms.',
        category: 'Weather & Travel',
        collocations: ['falling barometer', 'read the barometer'],
        exampleEn:
          'A rapidly falling barometer alerted the bridge team hours before gale-force winds arrived.',
        exampleZh: '氣壓計讀數迅速下降，在烈風來襲前數小時便向艦橋團隊發出預警。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v05',
        bookId: 28,
        lessonNumber: 2,
        word: 'visibility',
        pos: 'n.',
        ipa: '/ˌvɪzəˈbɪləti/',
        meaningZh: '能見度',
        definitionEn:
          'The maximum distance at which objects or lights can be clearly seen under current weather conditions.',
        category: 'Weather & Travel',
        collocations: ['low visibility', 'reduced visibility'],
        exampleEn:
          'Heavy rain reduced visibility to less than five hundred yards along the harbor approach.',
        exampleZh: '強降雨使港區進航道的能見度降至不足五百碼。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v06',
        bookId: 28,
        lessonNumber: 2,
        word: 'squall',
        pos: 'n.',
        ipa: '/skwɔːl/',
        meaningZh: '颮線；突發性強風驟雨',
        definitionEn:
          'A sudden, violent gust of wind often accompanied by heavy rain or sharp waves at sea.',
        category: 'Weather & Travel',
        collocations: ['line squall', 'passing squall'],
        exampleEn:
          'Crew members lashed down loose cargo before the fast-moving squall swept across the deck.',
        exampleZh: '在快速移動的強風驟雨掃過甲板前，艦員已將鬆散貨物綁固妥當。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v07',
        bookId: 28,
        lessonNumber: 3,
        word: 'coalition',
        pos: 'n.',
        ipa: '/ˌkoʊəˈlɪʃən/',
        meaningZh: '多國聯軍；戰略聯盟',
        definitionEn:
          'A temporary alliance of nations or armed forces cooperating toward a shared strategic mission.',
        category: 'Operations & Routine',
        collocations: ['coalition forces', 'coalition briefing'],
        exampleEn:
          'Delegates from six navies attended the coalition briefing aboard the flagship.',
        exampleZh: '來自六國海軍的代表在旗艦上出席了多國聯軍簡報。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v08',
        bookId: 28,
        lessonNumber: 3,
        word: 'meteorologist',
        pos: 'n.',
        ipa: '/ˌmiːtiəˈrɑːlədʒɪst/',
        meaningZh: '氣象官；氣象學家',
        definitionEn:
          'A trained specialist who analyzes atmospheric data to forecast weather and sea state.',
        category: 'Ranks & Personnel',
        collocations: ['naval meteorologist', 'chief meteorologist'],
        exampleEn:
          'The fleet meteorologist advised shifting the rendezvous eastward to stay clear of rough swells.',
        exampleZh: '艦隊氣象官建議將會合點東移，以避開劇烈湧浪。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v09',
        bookId: 28,
        lessonNumber: 3,
        word: 'navigator',
        pos: 'n.',
        ipa: '/ˈnævɪɡeɪtər/',
        meaningZh: '航海官；領航員',
        definitionEn:
          'The officer responsible for plotting courses, monitoring depth, and directing a vessel’s route.',
        category: 'Ranks & Personnel',
        collocations: ['senior navigator', 'ship’s navigator'],
        exampleEn:
          'Our navigator cross-checked GPS coordinates against traditional visual bearings every fifteen minutes.',
        exampleZh: '我艦航海官每十五分鐘會將 GPS 座標與傳統目視方位角交叉比對一次。',
        isNavySpecial: true,
      },
      {
        id: 'b28-v10',
        bookId: 28,
        lessonNumber: 4,
        word: 'liaison',
        pos: 'n.',
        ipa: '/liˈeɪzɑːn/',
        meaningZh: '聯絡官；協調溝通機制',
        definitionEn:
          'An officer or channel maintaining direct communication and coordination between allied commands.',
        category: 'Ranks & Personnel',
        collocations: ['liaison officer', 'maintain liaison'],
        exampleEn:
          'A bilingual liaison officer relayed routing updates between the escort group and shore headquarters.',
        exampleZh: '雙語聯絡官負責在護航艦隊與岸上司令部之間傳遞航線更新。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v11',
        bookId: 28,
        lessonNumber: 4,
        word: 'interpreter',
        pos: 'n.',
        ipa: '/ɪnˈtɜːrprɪtər/',
        meaningZh: '口譯官；即時翻譯員',
        definitionEn:
          'A specialist who translates spoken briefings or radio messages accurately between languages.',
        category: 'Ranks & Personnel',
        collocations: ['simultaneous interpreter', 'military interpreter'],
        exampleEn:
          'The interpreter ensured that safety rules of engagement sounded identical in both working languages.',
        exampleZh: '口譯官確保交戰安全準則在兩種工作語言中傳達的語義完全一致。',
        isNavySpecial: false,
      },
      {
        id: 'b28-v12',
        bookId: 28,
        lessonNumber: 4,
        word: 'subsequently',
        pos: 'adv.',
        ipa: '/ˈsʌbsɪkwəntli/',
        meaningZh: '隨後；其後',
        definitionEn:
          'At a later time, immediately or shortly after a preceding event or decision.',
        category: 'Operations & Routine',
        collocations: ['subsequently revised', 'subsequently departed'],
        exampleEn:
          'The fleet paused in sheltered water and subsequently resumed its transit once winds eased.',
        exampleZh: '艦隊先於遮蔽水域暫泊，待風勢緩和後隨後恢復航行。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b28-q01',
        bookId: 28,
        skill: 'tense',
        stemEn:
          'By midnight, the destroyer squadron ______ along the eastern strait for twenty-two straight hours.',
        options: [
          'will have been patrolling',
          'is patrolling',
          'patrolled',
          'has patrolled',
        ],
        correctIndex: 0,
        explanationEn:
          '"By midnight" combined with a duration ("for twenty-two straight hours") requires the future perfect progressive.',
        explanationZh:
          'By midnight 搭配持續時間 for twenty-two straight hours，須使用未來完成進行式 will have been patrolling。',
      },
      {
        id: 'b28-q02',
        bookId: 28,
        skill: 'grammar',
        stemEn:
          'The joint staff drafted an emergency corridor, ______ allied cargo ships could anchor safely during typhoons.',
        options: ['in that', 'in which', 'which in', 'where in'],
        correctIndex: 1,
        explanationEn:
          'After a preposition inside a non-restrictive relative clause modifying a place or corridor, use "in which."',
        explanationZh:
          '非限定介係詞關係子句中，介係詞後僅能接 which（事物）或 whom（人），故選 in which。',
      },
      {
        id: 'b28-q03',
        bookId: 28,
        skill: 'grammar',
        stemEn:
          'Rarely ______ such low barometric readings outside the peak typhoon season.',
        options: [
          'the fleet records',
          'does the fleet record',
          'the fleet does record',
          'recording the fleet',
        ],
        correctIndex: 1,
        explanationEn:
          'Placing a negative adverb ("Rarely") at the start triggers subject-auxiliary inversion: "does the fleet record."',
        explanationZh:
          '否定頻率副詞 Rarely 置於句首時，須倒裝助動詞與主詞，故選 does the fleet record。',
      },
      {
        id: 'b28-q04',
        bookId: 28,
        skill: 'vocabulary',
        stemEn:
          'Because the ______ dropped twelve millibars in two hours, the captain prepared the crew for severe swells.',
        options: ['waypoint', 'coalition', 'barometer', 'liaison'],
        correctIndex: 2,
        explanationEn:
          'A barometer measures atmospheric pressure in millibars and drops sharply ahead of storms.',
        explanationZh:
          '以毫巴（millibars）量測氣壓變化、驟降代表風暴來襲的儀器為 barometer（氣壓計）。',
      },
      {
        id: 'b28-q05',
        bookId: 28,
        skill: 'grammar',
        stemEn:
          'The coalition commander insisted that every visiting frigate ______ its updated radio call sign prior to entering port.',
        options: ['submits', 'submitted', 'submitting', 'submit'],
        correctIndex: 3,
        explanationEn:
          'Formal subjunctive after "insist that" requires the bare infinitive (base verb) "submit."',
        explanationZh:
          '動詞 insist 後的 that 子句須使用正式假設法，無論主詞單複數或主句時態皆接原形動詞 submit。',
      },
      {
        id: 'b28-q06',
        bookId: 28,
        skill: 'vocabulary',
        stemEn:
          'The ______ analyzed upper-atmosphere charts and predicted dense fog along the northern coast.',
        options: ['interpreter', 'navigator', 'meteorologist', 'liaison'],
        correctIndex: 2,
        explanationEn:
          'A meteorologist is a specialist who studies atmospheric data to forecast weather.',
        explanationZh:
          '分析高空圖並預測濃霧的專業人員是 meteorologist（氣象官／氣象學家）。',
      },
      {
        id: 'b28-q07',
        bookId: 28,
        skill: 'tense',
        stemEn:
          'At 1400 hours tomorrow, the liaison officers ______ the revised humanitarian route with partner delegates.',
        options: [
          'will be reviewing',
          'reviewed',
          'have reviewed',
          'reviewing',
        ],
        correctIndex: 0,
        explanationEn:
          'An action scheduled to be in progress at a specific future time ("At 1400 hours tomorrow") uses the future progressive.',
        explanationZh:
          '描述明天特定時間點（At 1400 hours tomorrow）正在進行的會議動作，應使用未來進行式 will be reviewing。',
      },
      {
        id: 'b28-q08',
        bookId: 28,
        skill: 'vocabulary',
        stemEn:
          'Heavy rain and sea spray sharply reduced ______ across the strait, prompting ships to sound foghorns.',
        options: ['bearing', 'visibility', 'trajectory', 'coalition'],
        correctIndex: 1,
        explanationEn:
          'Visibility refers to how clearly objects and ships can be seen in given weather conditions.',
        explanationZh:
          '豪雨與浪花導致海上「能見度」（visibility）驟降，船隻必須鳴放霧笛警示。',
      },
      {
        id: 'b28-q09',
        bookId: 28,
        skill: 'tense',
        stemEn:
          'The fleet adjusted its initial heading and ______ altered speed twice after receiving updated satellite tracks.',
        options: ['meanwhile', 'previously', 'subsequently', 'formerly'],
        correctIndex: 2,
        explanationEn:
          '"Subsequently" is a time-sequence conjunctive adverb meaning "later" or "afterward."',
        explanationZh:
          'subsequently（隨後、其後）用以表示收到更新衛星航跡後的時間先後順序。',
      },
      {
        id: 'b28-q10',
        bookId: 28,
        skill: 'context',
        stemEn:
          'Captain: How close are we to the next turning point? Navigator: We will reach ______ Delta in approximately twelve minutes.',
        options: ['squall', 'waypoint', 'barometer', 'interpreter'],
        correctIndex: 1,
        explanationEn:
          'A waypoint is a scheduled coordinate marker along a ship’s navigation plan.',
        explanationZh:
          '航海計畫中的轉向定位座標點稱為 waypoint（航路點）。',
      },
      {
        id: 'b28-q11',
        bookId: 28,
        skill: 'grammar',
        stemEn:
          'Commander Lin, ______ our team exchanged encrypted weather logs, commanded the western escort vessel.',
        options: ['with who', 'with that', 'to who', 'with whom'],
        correctIndex: 3,
        explanationEn:
          'A preposition placed before a human relative pronoun requires the object form "whom."',
        explanationZh:
          '先行詞為人（Commander Lin）且前面緊接介係詞 with，關係代名詞必須使用受格 whom。',
      },
      {
        id: 'b28-q12',
        bookId: 28,
        skill: 'vocabulary',
        stemEn:
          'A sudden ______ swept across the anchorage, snapping two canvas awnings and whipping up short waves.',
        options: ['squall', 'waypoint', 'liaison', 'bearing'],
        correctIndex: 0,
        explanationEn:
          'A squall is a sudden, violent burst of wind and rain at sea.',
        explanationZh:
          '海上突發性的強風驟雨稱為 squall（颮線／突風驟雨）。',
      },
      {
        id: 'b28-q13',
        bookId: 28,
        skill: 'tense',
        stemEn:
          'Seldom ______ the senior navigator rely solely on satellite positioning when operating near narrow reefs.',
        options: ['is', 'was', 'has', 'does'],
        correctIndex: 3,
        explanationEn:
          'With the base verb "rely" expressing a general habit, negative inversion requires the auxiliary "does."',
        explanationZh:
          '句首否定副詞 Seldom 引導一般習慣動詞 rely（原形），倒裝句首應填入現在式助動詞 does。',
      },
      {
        id: 'b28-q14',
        bookId: 28,
        skill: 'context',
        stemEn:
          'To avoid misunderstandings during the multinational briefing, both delegations requested a certified ______ fluent in naval terminology.',
        options: ['barometer', 'bearing', 'interpreter', 'trajectory'],
        correctIndex: 2,
        explanationEn:
          'An interpreter verbally translates spoken technical briefings between working languages.',
        explanationZh:
          '負責即時口譯海軍專業術語以避免誤解的人員是 interpreter（口譯官）。',
      },
      {
        id: 'b28-q15',
        bookId: 28,
        skill: 'context',
        stemEn:
          'Which phrase confirms that the liaison officer completed coordination before the convoy sailed?',
        options: [
          'It was essential that the liaison officer approve the annex before sailing.',
          'The liaison officer will be approving the annex tomorrow afternoon.',
          'Seldom has the liaison officer approved annexes on weekends.',
          'The liaison officer might approve the annex after the storm clears.',
        ],
        correctIndex: 0,
        explanationEn:
          'Only “It was essential that the liaison officer approve…” directly reflects a formal subjunctive requirement anchored prior to sailing.',
        explanationZh:
          '正解使用正式假設法（It was essential that S + approve）清楚表達啟航前必須核准附件的規範。',
      },
    ],
  },
  {
    id: 29,
    level: 5,
    track: 'advanced',
    titleEn: 'Book 29: Joint Supply Chains, Fleet Mobility & Combat Medicine',
    titleZh: '聯合補給鏈、艦隊機動與戰傷醫療',
    eclTarget: '88–92',
    primaryTense: 'Active/Passive Causatives, Gerund Patterns, Advanced Reported Speech & Intensified Comparatives',
    themeSummaryZh:
      '本冊聚焦聯合後勤補給鏈、護航艦隊機動部署與戰傷救護（TCCC），重點涵蓋主動與被動使役結構（have / make / get）、go + V-ing 與形容詞介係詞動名詞、動詞及形容詞衍生字尾（-en / -ify / -ize 與 -al / -ial），以及進階間接引述與多重修飾比較級。',
    navyNoteZh:
      '現代聯合作戰講求「兵馬未動，糧草先行」，並以快速戰傷穩定與後送保存戰力；軍官必須熟悉使役動詞（責成下屬或委外維修）以及跨單位轉述指令時的時態退後原則。',
    patterns: [
      {
        id: 'b29-p1',
        titleEn: 'Active & Passive Causative Structures (have / make / get)',
        titleZh: '主動與被動使役結構（have / make / get）',
        tenseTag: 'Causative Constructions',
        formula: 'have/make + O + base V | get + O + to-V | have/get + O (thing) + V-pp',
        affirmative:
          'The supply officer had the warehouse crew palletize the medical kits and got the cold-chain crates sealed before dawn.',
        negative:
          'The chief surgeon did not let untrained aides administer plasma without senior oversight.',
        question:
          'Did you manage to get the amphibious transport’s fuel manifold repaired prior to convoy assembly?',
        shortAnswer: 'Yes, we had it repaired overnight. / No, we are having it inspected now.',
        explanationZh:
          '主動使役：have / make / let + 受詞 + 原形動詞；get + 受詞 + to + 原形動詞。被動使役（安排某事被處理完畢）：have / get + 受詞（事物）+ 過去分詞（V-pp）。',
        pitfallZh:
          '最常錯在於混淆 get 與 have：主動 get 必須加 to（got him to sign），而主動 have 不可加 to（had him sign）。被動使役則兩者皆直接接 V-pp。',
      },
      {
        id: 'b29-p2',
        titleEn: 'Go + V-ing, Adj + Prep + V-ing & Derivational Suffixes',
        titleZh: 'go + V-ing、形容詞介係詞動名詞與動詞／形容詞字尾',
        tenseTag: 'Gerunds & Suffixes',
        formula: 'go + V-ing | be + adj + prep + V-ing | -en / -ify / -ize (v.) & -al / -ial (adj.)',
        affirmative:
          'Medical teams are proficient in stabilizing trauma patients while preparing for tactical evacuation.',
        negative:
          'Crew members should not go swimming near restricted harbor piers during underway replenishment.',
        question:
          'Are the logistics units responsible for sterilizing surgical instruments inside the mobile hospital?',
        shortAnswer: 'Yes, they are accustomed to sterilizing them after every rotation.',
        explanationZh:
          'go + V-ing 描述例行體能或海上活動（go diving, go sailing）；be + 形容詞 + 介係詞（responsible for, proficient in, capable of, accustomed to）後方動詞一律改為動名詞 V-ing。字尾 -en/-ify/-ize 常構成動詞（stabilize, sterilize, clarify, shorten），-al/-ial 構成形容詞（tactical, logistical, partial）。',
        pitfallZh:
          '遇到 be accustomed to、be committed to 或 look forward to 時，此處的 to 是介係詞而非不定詞符號，後方必須接 V-ing（不可寫成 accustomed to sterilize）。',
      },
      {
        id: 'b29-p3',
        titleEn: 'Advanced Reported Speech & Intensified Comparatives',
        titleZh: '進階間接引述與多重修飾比較級',
        tenseTag: 'Reported Speech & Comparatives',
        formula: 'asked if/wh- + S + V | ordered O (not) to + V | significantly/far/much + comparative + than',
        affirmative:
          'The fleet surgeon reported that rapid tourniquet placement was significantly more effective than delayed compression.',
        negative:
          'The convoy commander ordered the escort ships not to break formation during the nighttime transit.',
        question:
          'Did headquarters ask whether the forward depot had replenished its antibiotic inventory?',
        shortAnswer: 'Yes, they asked if we had restocked the entire crate.',
        explanationZh:
          '間接引述三大類型：敘述句需視情況時態後退（is -> was、have sent -> had sent）；命令句改為 ordered/instructed + 受詞 + (not) to + 原形動詞；疑問句恢復直述語序且無須倒裝或加 do/does/did。比較級前可加 significantly、considerably、far、slightly 等程度修飾語強化差異。',
        pitfallZh:
          '間接問句最忌仍保留疑問倒裝（錯誤：asked whether had we replenished；正確：asked whether we had replenished）。且不可在比較級前使用 very（須改用 much / far / significantly）。',
      },
    ],
    vocabulary: [
      {
        id: 'b29-v01',
        bookId: 29,
        lessonNumber: 1,
        word: 'procurement',
        pos: 'n.',
        ipa: '/prəˈkjʊrmənt/',
        meaningZh: '軍品採購；籌獲作業',
        definitionEn:
          'The official process of obtaining military supplies, vehicles, parts, or contracted services.',
        category: 'Finance & Admin',
        collocations: ['defense procurement', 'procurement cycle'],
        exampleEn:
          'Streamlining procurement procedures cut delivery wait times for spare radar modules in half.',
        exampleZh: '簡化採購流程使備用雷達模組的交貨等待時間縮短了一半。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v02',
        bookId: 29,
        lessonNumber: 1,
        word: 'inventory',
        pos: 'n.',
        ipa: '/ˈɪnvəntɔːri/',
        meaningZh: '庫存清單；物資存量',
        definitionEn:
          'A complete itemized list or current stock of supplies, tools, and medical equipment held in storage.',
        category: 'Finance & Admin',
        collocations: ['medical inventory', 'conduct an inventory'],
        exampleEn:
          'Before sailing, the supply department conducted a physical inventory of blood plasma packets.',
        exampleZh: '啟航前，補給部門對血漿包進行了實體庫存盤點。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v03',
        bookId: 29,
        lessonNumber: 1,
        word: 'replenishment',
        pos: 'n.',
        ipa: '/rɪˈplenɪʃmənt/',
        meaningZh: '補給；海上油彈整補',
        definitionEn:
          'The process of restoring fuel, ammunition, food, or stores to their required operational levels.',
        category: 'Naval & Maritime',
        collocations: ['underway replenishment', 'vertical replenishment'],
        exampleEn:
          'Skilled helmsmen kept steady separation alongside the oiler during underway replenishment.',
        exampleZh: '熟練的舵手在海上整補期間，與油彈補給艦保持了穩定的併航間距。',
        isNavySpecial: true,
      },
      {
        id: 'b29-v04',
        bookId: 29,
        lessonNumber: 2,
        word: 'convoy',
        pos: 'n.',
        ipa: '/ˈkɑːnvɔɪ/',
        meaningZh: '護航船團；補給車隊',
        definitionEn:
          'A group of ships or military vehicles traveling together under armed escort for mutual protection.',
        category: 'Operations & Routine',
        collocations: ['escorted convoy', 'convoy transit'],
        exampleEn:
          'Two coastal frigates shielded the logistics convoy as it cleared the outer island chain.',
        exampleZh: '兩艘沿岸巡防艦護衛後勤船團通過外海島鏈。',
        isNavySpecial: true,
      },
      {
        id: 'b29-v05',
        bookId: 29,
        lessonNumber: 2,
        word: 'transit',
        pos: 'n.',
        ipa: '/ˈtrænzɪt/',
        meaningZh: '通過航程；轉運移動',
        definitionEn:
          'The act of passing through a waterway, route, or logistical hub from one point to another.',
        category: 'Weather & Travel',
        collocations: ['strait transit', 'in transit'],
        exampleEn:
          'Critical spare parts remained in transit aboard the transport plane when the shift ended.',
        exampleZh: '交班時，關鍵備用零件仍在運輸機上轉運中。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v06',
        bookId: 29,
        lessonNumber: 2,
        word: 'mobilize',
        pos: 'v.',
        ipa: '/ˈmoʊbəlaɪz/',
        meaningZh: '動員；快速調集部署',
        definitionEn:
          'To assemble and organize troops, vessels, or medical reserves for immediate operational action.',
        category: 'Operations & Routine',
        collocations: ['mobilize reserves', 'rapidly mobilize'],
        exampleEn:
          'Joint headquarters can mobilize the floating field hospital within forty-eight hours.',
        exampleZh: '聯合作戰司令部可在四十八小時內完成海上野戰醫院的動員。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v07',
        bookId: 29,
        lessonNumber: 3,
        word: 'triage',
        pos: 'n.',
        ipa: '/triˈɑːʒ/',
        meaningZh: '檢傷分類',
        definitionEn:
          'The systematic sorting of casualties according to injury severity to prioritize urgent treatment.',
        category: 'Medical & Fitness',
        collocations: ['combat triage', 'triage station'],
        exampleEn:
          'Corpsmen established a shaded triage station aft of the hangar door to manage mass casualties.',
        exampleZh: '醫護兵在機庫門後方設置了遮蔭的檢傷分類站以處置大量傷患。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v08',
        bookId: 29,
        lessonNumber: 3,
        word: 'hemorrhage',
        pos: 'n.',
        ipa: '/ˈhemərɪdʒ/',
        meaningZh: '大量出血',
        definitionEn:
          'Severe and dangerous bleeding from a ruptured blood vessel that requires immediate control.',
        category: 'Medical & Fitness',
        collocations: ['severe hemorrhage', 'control hemorrhage'],
        exampleEn:
          'Stopping massive hemorrhage takes highest priority during the opening minutes of combat care.',
        exampleZh: '在戰傷救護的最初數分鐘內，止住大量出血為最優先任務。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v09',
        bookId: 29,
        lessonNumber: 3,
        word: 'stabilize',
        pos: 'v.',
        ipa: '/ˈsteɪbəlaɪz/',
        meaningZh: '穩定（傷情／系統）；使不再惡化',
        definitionEn:
          'To make a patient’s vital signs or an operational system steady and secure against sudden collapse.',
        category: 'Medical & Fitness',
        collocations: ['stabilize a casualty', 'stabilize vital signs'],
        exampleEn:
          'Medics worked steadily to stabilize the injured sailor before hoisting him onto the rescue helicopter.',
        exampleZh: '醫護人員沉著處置以穩定受傷水兵的生命徵象，再將他吊掛上搜救直升機。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v10',
        bookId: 29,
        lessonNumber: 4,
        word: 'tourniquet',
        pos: 'n.',
        ipa: '/ˈtʊrnɪkɪt/',
        meaningZh: '止血帶',
        definitionEn:
          'A tight strap or device wrapped around a limb to halt severe arterial bleeding.',
        category: 'Medical & Fitness',
        collocations: ['apply a tourniquet', 'combat tourniquet'],
        exampleEn:
          'Every deck sailor carries a compact tourniquet inside a marked pouch on their vest.',
        exampleZh: '每位甲板水兵都在背心上標示清楚的收納袋內攜帶一條輕便止血帶。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v11',
        bookId: 29,
        lessonNumber: 4,
        word: 'evacuate',
        pos: 'v.',
        ipa: '/ɪˈvækjueɪt/',
        meaningZh: '後送傷患；撤離人員',
        definitionEn:
          'To remove casualties or personnel swiftly from a dangerous area to safety or definitive medical care.',
        category: 'Medical & Fitness',
        collocations: ['evacuate casualties', 'medically evacuate'],
        exampleEn:
          'High winds delayed plans to evacuate the fracture patient from the outer island outpost.',
        exampleZh: '強風延誤了將骨折病患從外島前哨站後送的計畫。',
        isNavySpecial: false,
      },
      {
        id: 'b29-v12',
        bookId: 29,
        lessonNumber: 4,
        word: 'sterilize',
        pos: 'v.',
        ipa: '/ˈsterəlaɪz/',
        meaningZh: '消毒殺菌；滅菌處理',
        definitionEn:
          'To make surgical tools, dressings, or surfaces completely free from bacteria and microorganisms.',
        category: 'Medical & Fitness',
        collocations: ['sterilize instruments', 'thoroughly sterilized'],
        exampleEn:
          'Nurses operate steam autoclaves to sterilize all trauma kits between training exercises.',
        exampleZh: '護理人員操作高壓蒸氣滅菌鍋，在兩次演訓間徹底消毒所有創傷急救包。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b29-q01',
        bookId: 29,
        skill: 'grammar',
        stemEn:
          'The logistics commander had the port mechanic ______ the damaged hydraulic crane before the convoy arrived.',
        options: ['repair', 'repaired', 'to repair', 'repairing'],
        correctIndex: 0,
        explanationEn:
          'The active causative structure "have + person + base verb" takes the bare infinitive "repair."',
        explanationZh:
          '主動使役結構 have + 人 + 原形動詞，故填入原形動詞 repair（不可加 to）。',
      },
      {
        id: 'b29-q02',
        bookId: 29,
        skill: 'vocabulary',
        stemEn:
          'During underway ______, destroyers match speed alongside an oiler to receive fuel hoses and cargo pallets.',
        options: ['triage', 'procurement', 'hemorrhage', 'replenishment'],
        correctIndex: 3,
        explanationEn:
          'Underway replenishment (UNREP) is the naval operation of transferring fuel and supplies at sea.',
        explanationZh:
          '海上航行途中與油彈補給艦併航接受油料與貨物稱為 underway replenishment（海上整補）。',
      },
      {
        id: 'b29-q03',
        bookId: 29,
        skill: 'grammar',
        stemEn:
          'Field medics are committed to ______ surgical tools cleanly even under cramped shipboard conditions.',
        options: ['sterilize', 'sterilized', 'be sterilize', 'sterilizing'],
        correctIndex: 3,
        explanationEn:
          'In "be committed to," "to" is a preposition and must be followed by the gerund "sterilizing."',
        explanationZh:
          '片語 be committed to 中的 to 為介係詞，後方動詞須改為動名詞 sterilizing。',
      },
      {
        id: 'b29-q04',
        bookId: 29,
        skill: 'vocabulary',
        stemEn:
          'When mass casualties arrive simultaneously, corpsmen perform rapid ______ to treat life-threatening wounds first.',
        options: ['transit', 'triage', 'convoy', 'inventory'],
        correctIndex: 1,
        explanationEn:
          'Triage prioritizes wounded personnel based on injury urgency during mass-casualty incidents.',
        explanationZh:
          '大量傷患同時抵達時，依傷勢輕重排定優先救治順序的程序稱為 triage（檢傷分類）。',
      },
      {
        id: 'b29-q05',
        bookId: 29,
        skill: 'tense',
        stemEn:
          'The chief surgeon asked the transport officer whether the helicopter crew ______ the plasma containers yet.',
        options: ['has loaded', 'had loaded', 'loads', 'will load'],
        correctIndex: 1,
        explanationEn:
          'Reported questions after a past reporting verb ("asked") shift present perfect back to past perfect ("had loaded") without inversion.',
        explanationZh:
          '主要子句為過去式 asked，間接問句時態須向後退移（現在完成式退為過去完成式 had loaded），且維持直述語序。',
      },
      {
        id: 'b29-q06',
        bookId: 29,
        skill: 'vocabulary',
        stemEn:
          'Quickly tightening a ______ above the wound stopped arterial bleeding long enough to reach the hospital ship.',
        options: ['tourniquet', 'convoy', 'procurement', 'replenishment'],
        correctIndex: 0,
        explanationEn:
          'A tourniquet is a constricting band used to halt severe limb hemorrhage.',
        explanationZh:
          '綁紮在傷口上方以阻斷動脈大出血的醫療器材為 tourniquet（止血帶）。',
      },
      {
        id: 'b29-q07',
        bookId: 29,
        skill: 'grammar',
        stemEn:
          'The medical team got all stretchers ______ and strapped inside the cargo bay within ten minutes.',
        options: ['to sanitize', 'sanitizing', 'sanitize', 'sanitized'],
        correctIndex: 3,
        explanationEn:
          'Passive causative "get + object (thing) + V-pp" uses the past participle "sanitized."',
        explanationZh:
          '被動使役結構 get + 事物受詞 + V-pp 表示「使某物被妥善消毒處理完畢」，故選 sanitized。',
      },
      {
        id: 'b29-q08',
        bookId: 29,
        skill: 'context',
        stemEn:
          'Supply Chief: How much antibiotics remain in Sick Bay? Corpsman: I just completed a full ______ and we have forty sealed boxes left.',
        options: ['hemorrhage', 'inventory', 'transit', 'convoy'],
        correctIndex: 1,
        explanationEn:
          'An inventory is a verified count of available supplies or medical stock.',
        explanationZh:
          '清點醫務室剩餘藥品數量的作業稱為 inventory（庫存盤點）。',
      },
      {
        id: 'b29-q09',
        bookId: 29,
        skill: 'tense',
        stemEn:
          'The admiral instructed the escort captains ______ radio silence throughout the strait transit.',
        options: ['maintaining', 'maintained', 'to maintain', 'maintain'],
        correctIndex: 2,
        explanationEn:
          'Indirect commands follow the pattern "instruct + object + to-infinitive" ("to maintain").',
        explanationZh:
          '間接引述命令句型為 instructed + 受詞 + to + 原形動詞，故選 to maintain。',
      },
      {
        id: 'b29-q10',
        bookId: 29,
        skill: 'vocabulary',
        stemEn:
          'Heavy seas forced the command to delay plans to ______ injured sailors from the remote forward pier.',
        options: ['mobilize', 'stabilize', 'sterilize', 'evacuate'],
        correctIndex: 3,
        explanationEn:
          'Evacuate means to transport wounded or endangered personnel away from a hazard zone to safety.',
        explanationZh:
          '將受傷人員從偏遠前哨碼頭後送撤離的動作為 evacuate（後送／撤離）。',
      },
      {
        id: 'b29-q11',
        bookId: 29,
        skill: 'context',
        stemEn:
          'Instructor: Which method controls severe leg bleeding faster in combat? Trainee: Direct tourniquet use is ______ more effective than loose bandages.',
        options: ['very', 'too', 'significantly', 'enough'],
        correctIndex: 2,
        explanationEn:
          'Comparatives such as "more effective" can be intensified by "significantly," "far," or "much," never by "very."',
        explanationZh:
          '修飾比較級 more effective 應使用 significantly（顯著地）／much／far；very 不可修飾比較級。',
      },
      {
        id: 'b29-q12',
        bookId: 29,
        skill: 'vocabulary',
        stemEn:
          'Two minehunters cleared the channel before the slow supply ______ entered the harbor approach.',
        options: ['convoy', 'triage', 'tourniquet', 'hemorrhage'],
        correctIndex: 0,
        explanationEn:
          'A convoy is a group of ships sailing together under naval escort.',
        explanationZh:
          '在掃雷艦開道後進入港灣的補給船隊稱為 supply convoy（補給船團）。',
      },
      {
        id: 'b29-q13',
        bookId: 29,
        skill: 'tense',
        stemEn:
          'Officer: Did the warehouse ship the spare turbine seals? Clerk: Yes, the supplier promised they ______ in transit before Monday.',
        options: ['are', 'will be', 'would be', 'were been'],
        correctIndex: 2,
        explanationEn:
          'After a past reporting verb ("promised"), "will be" shifts back to "would be" in reported speech.',
        explanationZh:
          '過去式動詞 promised 後的間接引述子句，原來的 will be 須時態後退為 would be。',
      },
      {
        id: 'b29-q14',
        bookId: 29,
        skill: 'grammar',
        stemEn:
          'Before boarding the night patrol craft, sailors were warned not to go ______ near the fueling dock.',
        options: ['swim', 'swimming', 'swam', 'to swim'],
        correctIndex: 1,
        explanationEn:
          'The pattern "go + V-ing" expresses recreational or physical activities such as "go swimming."',
        explanationZh:
          '表示從事游泳等活動的固定結構為 go + V-ing（go swimming）。',
      },
      {
        id: 'b29-q15',
        bookId: 29,
        skill: 'context',
        stemEn:
          'The medical corps must quickly ______ reserve surgical teams whenever humanitarian relief orders arrive.',
        options: ['mobilize', 'hemorrhage', 'sterilize', 'inventory'],
        correctIndex: 0,
        explanationEn:
          'Mobilize means to gather and deploy forces or specialist teams rapidly for active duty.',
        explanationZh:
          '人道救援命令下達時迅速動員並部署後備外科團隊，應選 mobilize。',
      },
    ],
  },
  {
    id: 30,
    level: 5,
    track: 'advanced',
    titleEn: 'Book 30: Hydrofoil Engineering, Strategic Contingency & Defense Governance',
    titleZh: '水翼艦工學、戰略應變與國防憲政',
    eclTarget: '90–95+',
    primaryTense: 'Anticipatory It, Indirect Question Infinitives, S-V Agreement Traps, Perfect Infinitives & Gerunds',
    themeSummaryZh:
      '本冊對齊 DLIELC 最高階 BK30 課綱，涵蓋致意與比例表達、水翼艦與發動機機械維護、戰略應變模擬與國防憲政條約；文法總成虛主詞 It、尾位副詞順序（地點→方式→時間）、間接問句簡化不定詞、主動詞一致陷阱、完成不定詞、完成動名詞與集合形容詞作名詞。',
    navyNoteZh:
      '高階海軍軍官與聯參幹部不僅須精讀水翼快艇與渦輪壓縮機的精密保養報告，亦須在國際安全條約與憲政法制架構下，以毫無文法破綻的英語撰寫應變計畫與外交慰問聲明。',
    patterns: [
      {
        id: 'b30-p1',
        titleEn: 'Anticipatory It, Adverb Order & Indirect Question Infinitives',
        titleZh: '虛主詞 It、地點→方式→時間副詞順序與間接問句簡化不定詞',
        tenseTag: 'Anticipatory It & Infinitives',
        formula: 'It + be + adj + (for O) + to-V / V-ing | Place -> Manner -> Time | wh-word + to-V',
        affirmative:
          'It is feasible to boost output, and technicians know how to flush the nozzle inside the hangar carefully before noon.',
        negative:
          'It was not clear whether to add extra additive before the compressor residue seeped into the line.',
        question:
          'Did the briefing confirm that we appreciate the crew’s timely compliment and know where to formulate the backup plan?',
        shortAnswer: 'Yes, everyone understood clearly what to do next.',
        explanationZh:
          '虛主詞 It 可代替後方冗長的不定詞片語、動名詞或 that 名詞子句，使句子頭輕腳重平衡自然。多重尾位副詞標準順序為「地點 → 方式 → 時間」。此外，間接問句若主詞與主句一致，常簡化為「疑問詞（或 whether）+ to + 原形動詞」。',
        pitfallZh:
          '疑問詞 why 後不可直接簡化接 to-V；if 也不可接 to-V（應改用 whether to-V）。另注意副詞順序不可將時間置於地點與方式之間。',
      },
      {
        id: 'b30-p2',
        titleEn: 'Shall I/We, Contrast Connectors & Subject-Verb Agreement Traps',
        titleZh: 'Shall I/we 提議、對比連接詞與主詞動詞一致陷阱',
        tenseTag: 'Agreement & Offers',
        formula: 'Shall I/we + base V? | A, as well as B, + V(A) | Neither A nor B + V(B) | but not / rather than',
        affirmative:
          'The admiral, accompanied by two aides, endorses the defense accord; neither the senators nor the minister opposes the amendment.',
        negative:
          'The news about the hydrofoil leak was alarming, but not the remainder of the test fleet.',
        question:
          'Shall we simulate the emergency power loss rather than cancel the evening evaluation?',
        shortAnswer: 'Yes, let’s run the simulation right away.',
        explanationZh:
          'Shall I / Shall we 用於正式禮貌地提出建議或詢問意願。主詞動詞一致陷阱包括：accompanied by / as well as / rather than 前方才是真主詞；neither...nor... 與 either...or... 則依最靠近動詞的主詞（就近原則）決定單複數；the news 永遠為單數；the deer 單複數同形須靠限定詞判斷；none of 後接不可數名詞用單數，接複數名詞則正式多用單數、當代口語可接受複數。',
        pitfallZh:
          '切勿誤以為 accompanied by two aides 會使動詞變複數（錯誤：The commander, accompanied by aides, attend...；正確：attends）。',
      },
      {
        id: 'b30-p3',
        titleEn: 'Perfect Infinitives, Perfect Gerunds & Collective Adjectives',
        titleZh: '完成不定詞、完成動名詞與集合形容詞作名詞',
        tenseTag: 'Perfect Non-Finite & Collectives',
        formula: 'to have (been) + V-pp | having (been) + V-pp | the + adj (plural meaning)',
        affirmative:
          'Having simulated three contingency scenarios, the committee appeared to have reached a feasible consensus to protect the wounded.',
        negative:
          'The contractor denied having allowed chemical deposits to seep into the valve after having been warned twice.',
        question:
          'Is the constitution designed to safeguard the blind and the homeless as well as every citizen in a democracy?',
        shortAnswer: 'Yes, it protects all vulnerable groups equally.',
        explanationZh:
          '完成不定詞（to have V-pp / 被動 to have been V-pp）與完成動名詞（having V-pp / 被動 having been V-pp）用於強調該非限定動詞動作「明顯早於主要動詞」。集合形容詞如 the wounded、the blind、the homeless 置於定冠詞 the 後代表整類群體，恆作複數名詞使用並搭配複數動詞。',
        pitfallZh:
          'the wounded 與 the homeless 絕對不可加 -s（錯誤：the woundeds），且作為主詞時須搭配複數動詞 are / have（不可誤用 is）。',
      },
    ],
    vocabulary: [
      {
        id: 'b30-v01',
        bookId: 30,
        lessonNumber: 1,
        word: 'boost',
        pos: 'v.',
        ipa: '/buːst/',
        meaningZh: '提升；增強（效率或士氣）',
        definitionEn:
          'To increase, improve, or raise the level, output, morale, or effectiveness of something.',
        category: 'Operations & Routine',
        collocations: ['boost morale', 'boost efficiency'],
        exampleEn:
          'A sincere compliment from the captain helped boost crew morale after the demanding transit.',
        exampleZh: '艦長真誠的讚許在高強度的航行任務後大幅提振了艦員士氣。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v02',
        bookId: 30,
        lessonNumber: 1,
        word: 'fraction',
        pos: 'n.',
        ipa: '/ˈfrækʃən/',
        meaningZh: '極小部分；分數',
        definitionEn:
          'A very small part or mathematical proportion of a larger total amount.',
        category: 'Finance & Admin',
        collocations: ['a fraction of', 'small fraction'],
        exampleEn:
          'The upgraded hydrofoil pump consumes only a fraction of the fuel burned by the legacy unit.',
        exampleZh: '升級後的水翼艦泵浦僅耗費舊型機組極小比例的燃油。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v03',
        bookId: 30,
        lessonNumber: 1,
        word: 'remainder',
        pos: 'n.',
        ipa: '/rɪˈmeɪndər/',
        meaningZh: '剩餘部分；餘數',
        definitionEn:
          'The part, number, or group that stays left over after another part has been used or removed.',
        category: 'Finance & Admin',
        collocations: ['the remainder of', 'remainder of the fleet'],
        exampleEn:
          'We appreciate your patience while technicians distribute the remainder of the additive drums.',
        exampleZh: '感謝各位的耐心等待，技師正在分發剩餘的添加劑油桶。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v04',
        bookId: 30,
        lessonNumber: 2,
        word: 'compressor',
        pos: 'n.',
        ipa: '/kəmˈpresər/',
        meaningZh: '壓縮機',
        definitionEn:
          'A mechanical machine that forces air or gas into a smaller volume to raise its pressure.',
        category: 'Maintenance & Tech',
        collocations: ['air compressor', 'compressor blade'],
        exampleEn:
          'Mineral deposits inside the high-pressure compressor caused thrust output to diminish.',
        exampleZh: '高壓壓縮機內部堆積的礦物沉積物導致推力輸出逐漸減弱。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v05',
        bookId: 30,
        lessonNumber: 2,
        word: 'nozzle',
        pos: 'n.',
        ipa: '/ˈnɑːzəl/',
        meaningZh: '噴嘴；導流噴口',
        definitionEn:
          'A shaped spout or tube fitted at the end of a pipe or hose to direct and accelerate fluid flow.',
        category: 'Maintenance & Tech',
        collocations: ['fuel nozzle', 'clogged nozzle'],
        exampleEn:
          'Inspectors cleaned dark residue from the turbine nozzle before fluids could seep past the seal.',
        exampleZh: '督察人員在流體滲過密封墊圈之前，清除了渦輪噴嘴上的深色殘留物。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v06',
        bookId: 30,
        lessonNumber: 2,
        word: 'simultaneous',
        pos: 'adj.',
        ipa: '/ˌsaɪməlˈteɪniəs/',
        meaningZh: '同時發生的；同步進行的',
        definitionEn:
          'Happening, operating, or executed at precisely the same instant in time.',
        category: 'Operations & Routine',
        collocations: ['simultaneous launch', 'simultaneous action'],
        exampleEn:
          'Hydraulic pistons reciprocate smoothly to support simultaneous adjustments of both hydrofoil struts.',
        exampleZh: '液壓活塞平順地往復運動，以支援兩側水翼支柱的同步調整。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v07',
        bookId: 30,
        lessonNumber: 3,
        word: 'contingency',
        pos: 'n.',
        ipa: '/kənˈtɪndʒənsi/',
        meaningZh: '應變計畫；突發意外狀況',
        definitionEn:
          'A possible future emergency or unexpected event requiring prepared backup plans and reserves.',
        category: 'Operations & Routine',
        collocations: ['contingency plan', 'strategic contingency'],
        exampleEn:
          'Staff planners must formulate a viable contingency whenever weather closes the primary strait.',
        exampleZh: '每當惡劣天候封閉主海峽時，參謀規劃官必須擬定可行的應變方案。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v08',
        bookId: 30,
        lessonNumber: 3,
        word: 'feasible',
        pos: 'adj.',
        ipa: '/ˈfiːzəbəl/',
        meaningZh: '可行的；切實可辦到的',
        definitionEn:
          'Practical, realistic, and capable of being achieved with available resources and time.',
        category: 'Operations & Routine',
        collocations: ['feasible solution', 'operationally feasible'],
        exampleEn:
          'Contrary to early skepticism, the overnight hydrofoil overhaul proved entirely feasible.',
        exampleZh: '與最初的懷疑相反，夜間完成水翼艦檢修證明完全可行。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v09',
        bookId: 30,
        lessonNumber: 3,
        word: 'simulate',
        pos: 'v.',
        ipa: '/ˈsɪmjəleɪt/',
        meaningZh: '模擬；仿真演練',
        definitionEn:
          'To recreate the conditions, stresses, or actions of a real operation for testing or training.',
        category: 'Operations & Routine',
        collocations: ['simulate a failure', 'combat simulation'],
        exampleEn:
          'Instructors use virtual bridges to simulate simultaneous steering losses in crowded waterways.',
        exampleZh: '教官運用虛擬艦橋模擬擁擠水道中的同步舵機失效情境。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v10',
        bookId: 30,
        lessonNumber: 4,
        word: 'accord',
        pos: 'n.',
        ipa: '/əˈkɔːrd/',
        meaningZh: '國際協議；雙邊協定',
        definitionEn:
          'A formal treaty, official agreement, or mutual understanding signed between states or agencies.',
        category: 'Finance & Admin',
        collocations: ['defense accord', 'sign an accord'],
        exampleEn:
          'All three coastal nations signed a maritime search-and-rescue accord emphasizing democracy and mutual aid.',
        exampleZh: '三個沿岸國家簽署了一份強調民主價值與互助精神的海上搜救協定。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v11',
        bookId: 30,
        lessonNumber: 4,
        word: 'amendment',
        pos: 'n.',
        ipa: '/əˈmendmənt/',
        meaningZh: '修憲條文；法規修正案',
        definitionEn:
          'A formal addition, revision, or official change made to a constitution, law, or defense charter.',
        category: 'Finance & Admin',
        collocations: ['constitutional amendment', 'pass an amendment'],
        exampleEn:
          'Lawmakers debated an amendment clarifying civilian oversight of emergency military deployments.',
        exampleZh: '國會議員辯論了一項修正案，釐清緊急軍事部署的文人監督權責。',
        isNavySpecial: false,
      },
      {
        id: 'b30-v12',
        bookId: 30,
        lessonNumber: 4,
        word: 'constitution',
        pos: 'n.',
        ipa: '/ˌkɑːnstəˈtuːʃən/',
        meaningZh: '憲法；組織根本章程',
        definitionEn:
          'The supreme body of fundamental laws and principles establishing how a nation or institution is governed.',
        category: 'Finance & Admin',
        collocations: ['national constitution', 'under the constitution'],
        exampleEn:
          'Every commissioned officer swears to uphold the constitution and defend democratic institutions.',
        exampleZh: '每位任官軍官皆宣誓維護憲法並捍衛民主體制。',
        isNavySpecial: false,
      },
    ],
    quizzes: [
      {
        id: 'b30-q01',
        bookId: 30,
        skill: 'grammar',
        stemEn:
          'The engineering inspector, accompanied by two civilian specialists, ______ reviewing the hydrofoil nozzle logs today.',
        options: ['are', 'is', 'were', 'have been'],
        correctIndex: 1,
        explanationEn:
          'Phrases like "accompanied by" do not affect subject-verb agreement; the singular subject "inspector" requires "is."',
        explanationZh:
          'accompanied by... 為插入修飾語不影響主詞單複數，真正主詞為單數 inspector，須搭配單數動詞 is。',
      },
      {
        id: 'b30-q02',
        bookId: 30,
        skill: 'vocabulary',
        stemEn:
          'After burning impure diesel for weeks, thick carbon ______ clung to the injector nozzle and diminished engine efficiency.',
        options: ['compliment', 'condolence', 'amendment', 'residue'],
        correctIndex: 3,
        explanationEn:
          'Residue refers to the unwanted solid or chemical matter left behind after combustion or evaporation.',
        explanationZh:
          'residue 指燃燒或蒸發後遺留的「殘留物、積碳」，會降低引擎效率。',
      },
      {
        id: 'b30-q03',
        bookId: 30,
        skill: 'tense',
        stemEn:
          'The technician denied ______ the fuel additive seep onto the electrical deck plate during yesterday’s transfer.',
        options: [
          'to have let',
          'having let',
          'let',
          'to let',
        ],
        correctIndex: 1,
        explanationEn:
          '"Deny" takes a gerund; to emphasize an earlier completed past action, use the perfect gerund "having let."',
        explanationZh:
          'deny 後須接動名詞；為強調「昨天已完成／已發生的先前過失」，應使用完成動名詞 having let。',
      },
      {
        id: 'b30-q04',
        bookId: 30,
        skill: 'grammar',
        stemEn:
          'Which sentence places the trailing adverbs in standard English order (place -> manner -> time)?',
        options: [
          'The crew flushed the compressor yesterday carefully inside the hangar.',
          'The crew flushed the compressor carefully yesterday inside the hangar.',
          'The crew flushed the compressor inside the hangar carefully before noon.',
          'The crew flushed the compressor before noon inside the hangar carefully.',
        ],
        correctIndex: 2,
        explanationEn:
          'Standard adverbial sequence places location ("inside the hangar"), then manner ("carefully"), then time ("before noon").',
        explanationZh:
          '英文多重尾位副詞標準順序為「地點（inside the hangar）→ 方式（carefully）→ 時間（before noon）」。',
      },
      {
        id: 'b30-q05',
        bookId: 30,
        skill: 'vocabulary',
        stemEn:
          '______ the initial pessimistic forecast, the joint logistics team proved the island resupply route completely feasible.',
        options: ['Contrary to', 'According to', 'As well as', 'Rather than'],
        correctIndex: 0,
        explanationEn:
          '"Contrary to" means directly opposite to or conflicting with a stated expectation or report.',
        explanationZh:
          'contrary to 意為「與……相反」，符合與最初悲觀預測截然相反、實際證明完全可行的語境。',
      },
      {
        id: 'b30-q06',
        bookId: 30,
        skill: 'grammar',
        stemEn:
          'Neither the deputy director nor the coastal liaison officers ______ received the signed defense accord yet.',
        options: ['has', 'is', 'have', 'was'],
        correctIndex: 2,
        explanationEn:
          'With "neither ... nor," the verb agrees with the nearer subject ("officers" - plural), requiring "have."',
        explanationZh:
          'neither...nor... 連接兩主詞時採就近原則，動詞配合較近的複數名詞 officers，故選 have。',
      },
      {
        id: 'b30-q07',
        bookId: 30,
        skill: 'context',
        stemEn:
          'Aide: The allied admiral suffered a family loss yesterday. Captain: Please draft an official message of ______ immediately.',
        options: ['condolence', 'deposit', 'additive', 'fraction'],
        correctIndex: 0,
        explanationEn:
          'Condolence is a formal expression of sympathy offered after someone experiences a death or bereavement.',
        explanationZh:
          '向遭遇喪親之痛的友軍將領表達官方哀悼與慰問應使用 message of condolence（慰問電／弔唁函）。',
      },
      {
        id: 'b30-q08',
        bookId: 30,
        skill: 'tense',
        stemEn:
          'The hydrofoil test craft appears ______ two critical valve failures during last night’s high-speed trial.',
        options: [
          'to experience',
          'to have experienced',
          'experiencing',
          'having experienced',
        ],
        correctIndex: 1,
        explanationEn:
          'The verb "appears" (present) refers to an earlier event ("last night"), calling for the perfect infinitive "to have experienced."',
        explanationZh:
          '主要動詞 appears 為現在式，不定詞動作發生在昨晚（過去），須使用完成不定詞 to have experienced。',
      },
      {
        id: 'b30-q09',
        bookId: 30,
        skill: 'vocabulary',
        stemEn:
          'Because pistons inside the hydraulic cylinder ______ up and down at high speed, mechanics inspect their seals daily.',
        options: ['appreciate', 'compliment', 'diminish', 'reciprocate'],
        correctIndex: 3,
        explanationEn:
          'Reciprocate in mechanical contexts means to move back and forth or up and down repeatedly in a straight line.',
        explanationZh:
          '在機械工學中，reciprocate 指活塞「往復運動」；在社交情境亦指「回報／互惠」。',
      },
      {
        id: 'b30-q10',
        bookId: 30,
        skill: 'context',
        stemEn:
          'In any resilient ______, the wounded and the homeless ______ guaranteed protection under the supreme constitution.',
        options: [
          'democracy / are',
          'democracy / is',
          'amendment / was',
          'accord / has been',
        ],
        correctIndex: 0,
        explanationEn:
          'Collective adjectives ("the wounded," "the homeless") always carry plural meaning and require plural verbs ("are").',
        explanationZh:
          '在穩健的民主政體（democracy）中，集合形容詞 the wounded 與 the homeless 恆代表複數群體，須搭配複數動詞 are。',
      },
      {
        id: 'b30-q11',
        bookId: 30,
        skill: 'tense',
        stemEn:
          '______ the emergency contingency plan twice inside the simulator, the cadets felt prepared for real sea trials.',
        options: [
          'Simulate',
          'To simulate',
          'Having simulated',
          'Simulating',
        ],
        correctIndex: 2,
        explanationEn:
          'The perfect participial/gerund structure "Having simulated" stresses completion prior to feeling prepared.',
        explanationZh:
          '完成分詞／動名詞結構 Having simulated 強調在感到準備就緒之前已先完成兩次模擬演練。',
      },
      {
        id: 'b30-q12',
        bookId: 30,
        skill: 'vocabulary',
        stemEn:
          'Adding a certified anti-corrosion ______ prevents mineral deposits from building up inside fuel lines.',
        options: ['remainder', 'additive', 'condolence', 'accord'],
        correctIndex: 1,
        explanationEn:
          'An additive is a small chemical substance mixed into fuel or oil to improve performance or prevent corrosion.',
        explanationZh:
          '混入燃油中以防礦物沉積物累積的少量化學物質稱為 additive（添加劑）。',
      },
      {
        id: 'b30-q13',
        bookId: 30,
        skill: 'grammar',
        stemEn:
          'The briefing officers were unsure ______ to formulate the revised plan now or wait for the weather update.',
        options: ['if', 'why', 'that', 'whether'],
        correctIndex: 3,
        explanationEn:
          'Only "whether" (not "if") can precede a reduced to-infinitive clause ("whether to formulate ... or wait").',
        explanationZh:
          '簡化為「疑問詞 + to + 原形動詞」時，表「是否」僅能使用 whether（不可使用 if）。',
      },
      {
        id: 'b30-q14',
        bookId: 30,
        skill: 'tense',
        stemEn:
          'The news about the constitutional amendment ______ encouraging, and several deer near the base perimeter ______ unharmed after the drill.',
        options: [
          'were / was',
          'is / is',
          'is / are',
          'are / are',
        ],
        correctIndex: 2,
        explanationEn:
          '"The news" is always uncountable singular ("is"); "several deer" is plural (deer has identical singular and plural forms), requiring "are."',
        explanationZh:
          'the news 恆為不可數單數須配 is；deer 單複數同形，前面有 several 修飾確定為複數，須配 are。',
      },
      {
        id: 'b30-q15',
        bookId: 30,
        skill: 'context',
        stemEn:
          'Junior Officer: Our watch team worked all night to stop the coolant leak. Commander: We deeply ______ your dedication. ______ we give the crew an extra half-day rest?',
        options: [
          'appreciate / Shall',
          'compliment / Must',
          'diminish / Will',
          'simulate / Would',
        ],
        correctIndex: 0,
        explanationEn:
          '"Appreciate" expresses gratitude for dedication, and "Shall we...?" politely proposes a shared course of action.',
        explanationZh:
          '表達誠摯感謝使用 appreciate；禮貌正式地提出「我們要不要……？」的提議應使用 Shall we。',
      },
    ],
  },
];
