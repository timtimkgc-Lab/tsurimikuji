import {
  FORTUNE_RANKS,
  LUCKY_ACTIONS,
  LUCKY_COLORS,
  LURES,
} from '../data/omikujiData';
import {
  AnswersMap,
  FortuneCategoryScore,
  FortuneRankId,
  LureSpec,
  OmikujiResult,
} from '../types/omikuji';

function pickWeighted<T>(items: Array<{ item: T; weight: number }>): T {
  const total = items.reduce((sum, entry) => sum + Math.max(0.01, entry.weight), 0);
  let r = Math.random() * total;
  for (const entry of items) {
    r -= Math.max(0.01, entry.weight);
    if (r <= 0) return entry.item;
  }
  return items[items.length - 1].item;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function clampStars(value: number): number {
  return Math.max(1, Math.min(5, Math.round(value)));
}

function computeRank(answers: AnswersMap): FortuneRankId {
  const weights: Record<FortuneRankId, number> = {
    chodaikichi: 15,
    daikichi: 25,
    chukichi: 22,
    shokichi: 13,
    kichi: 13,
    nobishiro: 12,
  };

  if (answers.memory === 'pb') {
    weights.chodaikichi += 12;
    weights.daikichi += 10;
  } else if (answers.memory === 'lost') {
    weights.nobishiro += 16;
    weights.chodaikichi += 8; // 逆転ドラマ
  } else if (answers.memory === 'skunk') {
    weights.nobishiro += 22;
    weights.daikichi += 6;
  } else if (answers.memory === 'new_method') {
    weights.daikichi += 10;
    weights.chukichi += 8;
  } else if (answers.memory === 'gear_mem') {
    weights.chukichi += 8;
    weights.kichi += 8;
  }

  if (answers.trips === 'hardcore') {
    weights.chodaikichi += 8;
    weights.daikichi += 8;
  } else if (answers.trips === 'none') {
    weights.nobishiro += 14;
    weights.kichi += 8;
  } else if (answers.trips === 'active') {
    weights.daikichi += 7;
  }

  if (answers.shopping === 'god_lure') {
    weights.chodaikichi += 6;
    weights.daikichi += 6;
  }

  const entries = (Object.keys(weights) as FortuneRankId[]).map((id) => ({
    item: id,
    weight: weights[id],
  }));
  return pickWeighted(entries);
}

function computeLure(answers: AnswersMap): LureSpec {
  const weightedLures = LURES.map((lure) => {
    let weight = 3; // Base serendipity so all 15 lures can appear

    // Style resonance
    if (answers.style === 'winding' && lure.category === 'winding') weight += 9;
    if (answers.style === 'finesse' && lure.category === 'finesse') weight += 9;
    if (answers.style === 'topwater' && lure.category === 'topwater') weight += 12;
    if (answers.style === 'bigbait' && (lure.category === 'bigbait' || lure.category === 'cover')) {
      weight += 10;
    }
    if (answers.style === 'other') {
      if (['nekorig', 'stickbait', 'spinnerbait', 'crankbait'].includes(lure.id)) {
        weight += 7;
      }
    }

    // 2027 Goal resonance
    if (answers.goal2027 === 'monster') {
      if (['bigbait', 'alabamarig', 'rubberjig', 'jerkbait', 'popper'].includes(lure.id)) {
        weight += 8;
      }
    } else if (answers.goal2027 === 'numbers') {
      if (['nekorig', 'downshot', 'midstroll', 'stickbait', 'fuzzyball'].includes(lure.id)) {
        weight += 8;
      }
    } else if (answers.goal2027 === 'explore') {
      if (['spinnerbait', 'vibration', 'crankbait', 'pencilbait', 'texasrig'].includes(lure.id)) {
        weight += 7;
      }
    } else if (answers.goal2027 === 'master_gear') {
      if (['jerkbait', 'rubberjig', 'midstroll', 'fuzzyball', 'alabamarig'].includes(lure.id)) {
        weight += 7;
      }
    } else if (answers.goal2027 === 'friends') {
      if (['popper', 'pencilbait', 'stickbait', 'crankbait', 'nekorig'].includes(lure.id)) {
        weight += 7;
      }
    }

    // Memory twist
    if (answers.memory === 'lost' && ['texasrig', 'rubberjig', 'spinnerbait'].includes(lure.id)) {
      weight += 5;
    }
    if (answers.memory === 'skunk' && ['downshot', 'nekorig', 'fuzzyball'].includes(lure.id)) {
      weight += 6;
    }

    return { item: lure, weight };
  });

  return pickWeighted(weightedLures);
}

function buildCatchTitle(answers: AnswersMap, rankId: FortuneRankId): string {
  const prefixByMemory: Record<string, string[]> = {
    pb: ['記録更新の勢いそのまま', '栄光の余韻をまとう', '神がかりの引きを持つ'],
    lost: ['悔しさを力に変える', '逆転のリベンジを果たす', 'バラシの呪縛を解く'],
    new_method: ['新境地を切り拓く', '引き出し無限大の', '変化を味方にする'],
    skunk: ['沈黙を破って覚醒する', '修行の成果が爆発する', '水辺の苦労が実を結ぶ'],
    gear_mem: ['愛機と息が完璧に合う', '道具愛が魚を呼ぶ', '相棒タックル覚醒の'],
  };

  const suffixByGoal: Record<string, string[]> = {
    monster: ['モンスターハンター', '一撃必殺の大物師', 'ロマンサイズの覇者'],
    numbers: ['連発無双アングラー', '爆釣リズムの達人', 'バイト量産の魔術師'],
    explore: ['未開フィールドの開拓者', '風まかせの旅する釣師', '新天地を制する探求者'],
    master_gear: ['玄人仕立ての精密釣師', '一投入魂のタックル賢者', '道具を極めし名手'],
    friends: ['笑顔を運ぶ水辺の福の神', '最高の休日を創る釣り人', '仲間と沸く開運アングラー'],
  };

  if (rankId === 'chodaikichi' && answers.shopping === 'overflow') {
    return pickRandom([
      'パンパンボックスから奇跡を引く黄金釣師',
      '神ルアー軍団を率いる爆釣の覇者',
    ]);
  }
  if (rankId === 'nobishiro' && answers.memory === 'skunk') {
    return pickRandom([
      '2026年の沈黙を覆す 大逆転の開運釣師',
      'ボウズ修行を終えし 覚醒間近のアングラー',
    ]);
  }

  const prefix = pickRandom(prefixByMemory[answers.memory] ?? ['水辺の追い風を受ける']);
  const suffix = pickRandom(suffixByGoal[answers.goal2027] ?? ['開運アングラー']);
  return `${prefix} ${suffix}`;
}

function buildCategories(
  answers: AnswersMap,
  rankId: FortuneRankId
): FortuneCategoryScore[] {
  const rankBonus: Record<FortuneRankId, number> = {
    chodaikichi: 1.2,
    daikichi: 0.7,
    chukichi: 0.2,
    shokichi: -0.1,
    kichi: 0.1,
    nobishiro: 0.3,
  };
  const bonus = rankBonus[rankId];
  const jitter = () => (Math.random() - 0.45) * 1.4;

  // 1. サイズ運
  let sizeBase = 3 + bonus + jitter();
  if (answers.goal2027 === 'monster') sizeBase += 0.8;
  if (answers.style === 'bigbait' || answers.style === 'topwater') sizeBase += 0.6;
  if (answers.memory === 'pb') sizeBase += 0.5;
  const sizeStars = clampStars(sizeBase);

  const sizeComments: Record<number, string[]> = {
    5: ['自己ベスト更新の気配濃厚。ネットとメジャーは必携！', '記憶に刻まれるズシリと重い一匹と出会えそう。'],
    4: ['季節の変わり目に良型が連なる好機あり。', 'ここ一番の勝負処でワンサイズ上が顔を出します。'],
    3: ['狙いどころを絞れば納得のグッドサイズに手が届く。', '普段より半テンポ遅めの誘いが良型を呼びます。'],
    2: ['まずは魚に触ってリズムを掴むと後半に大物チャンス。', '朝夕のプライムタイム集中がサイズアップの鍵。'],
    1: ['小ぶりでも価値ある一匹が次の大物への伏線に！', 'ライトに構えた日ほど不意打ちの大物が来やすい運気。'],
  };

  // 2. 数釣り運
  let numbersBase = 3 + bonus + jitter();
  if (answers.goal2027 === 'numbers') numbersBase += 0.9;
  if (answers.style === 'finesse' || answers.style === 'winding') numbersBase += 0.5;
  if (answers.trips === 'hardcore' || answers.trips === 'active') numbersBase += 0.4;
  const numbersStars = clampStars(numbersBase);

  const numbersComments: Record<number, string[]> = {
    5: ['入れ食いタイム到来！時合いを逃さず投げ切るべし。', 'バイトが止まらないご褒美デーが複数回めぐる予感。'],
    4: ['レンジが合えばパタパタッと連発する展開に期待大。', 'ボウズ知らずの安定感で楽しく釣果が積み上がります。'],
    3: ['丁寧にエリアを回れば毎回しっかり反応を得られそう。', '定番カラーと食わせ系を混ぜると数が伸びます。'],
    2: ['数より質の一撃型。少ないバイトを大切にする年。', '群れに当たれば一気に挽回できるので移動を惜しまず。'],
    1: ['一匹の重みをじっくり噛みしめる玄人ルートです。', '初手の一匹を獲るとそこから堰を切ったように釣れ始めます。'],
  };

  // 3. バラシ回避運
  let landingBase = 3.1 + bonus * 0.8 + jitter();
  if (answers.memory === 'lost') landingBase += 0.7; // 反省が活きる！
  if (answers.goal2027 === 'master_gear') landingBase += 0.5;
  const landingStars = clampStars(landingBase);

  const landingComments: Record<number, string[]> = {
    5: ['がっちりフッキングが決まり、ランディングまで磐石！', '掛けた魚は逃さない鉄壁のやり取りが冴えわたります。'],
    4: ['ドラグとラインの感覚が冴え、ヒヤリとする場面も無事回収。', '落ち着いたファイトで足元の突っ込みも華麗にいなせます。'],
    3: ['フックの先をこまめに点検すればバラシは激減。', '掛けた後の「もうひと追い合わせ」が吉と出ます。'],
    2: ['手前でのジャンプに要注意！竿先を下げて冷静に対処。', '古いラインの巻き替えをサボらなければ安泰です。'],
    1: ['スリリングな攻防が多め。ネットを手の届く位置に常備！', '強引に抜かずドラグを信じていなすのが開運のコツ。'],
  };

  // 4. 散財注意運 (★が多いほど「釣具屋で財布がゆるみやすい・物欲センサー全開」)
  let spendingBase = 2.8 + jitter();
  if (answers.shopping === 'overflow') spendingBase += 1.5;
  if (answers.shopping === 'big_gear') spendingBase += 1.0;
  if (answers.shopping === 'god_lure') spendingBase += 0.6;
  if (answers.shopping === 'frugal') spendingBase -= 0.8;
  if (answers.goal2027 === 'master_gear') spendingBase += 0.6;
  const spendingStars = clampStars(spendingBase);

  const spendingComments: Record<number, string[]> = {
    5: ['物欲注意報MAX！「限定カラー」の4文字に即反応しそう。', '釣具屋に寄り道すると高確率でカゴが満タンになる運気。'],
    4: ['「予備だから」と言い訳して色違いを増やしがち。でも後悔なし。', '新製品コーナーは危険地帯！予算上限を決めて入店を。'],
    3: ['必要な補充とご褒美買いのバランスがちょうど良い年。', '中古コーナーで思わぬ掘り出し物に出会える兆し。'],
    2: ['財布の紐は堅実モード。手持ちルアーの真価を再発見できます。', '衝動買いを抑えて浮いたお金を遠征費に回すと大吉。'],
    1: ['仙人級の節制運！既存の1軍タックルだけで鮮やかに結果を出せます。', '消耗品だけ賢く揃えるスマートな一年になりそう。'],
  };

  // 5. 天候運
  let weatherBase = 3.0 + bonus * 0.7 + jitter();
  if (answers.goal2027 === 'friends') weatherBase += 0.6;
  if (answers.trips === 'few' || answers.trips === 'none') weatherBase += 0.4;
  const weatherStars = clampStars(weatherBase);

  const weatherComments: Record<number, string[]> = {
    5: ['釣行日だけピタリと風が収まる晴れアングラー運！', '絶好のローライト＆微風デーを引き当てる強運ぶり。'],
    4: ['程よい曇りや追い風など、魚が動きやすい天気に恵まれます。', '朝の冷え込み後にポカポカ陽気となる最高コンディション多め。'],
    3: ['多少の風も味方にできる年。風裏スポットの把握がカギ。', '天気予報を前夜に確認して服装を整えれば快適に楽しめます。'],
    2: ['急な爆風や通り雨に遭遇しがち。レインウェア常備で無敵に！', '荒れ気味の日に限って魚の活性が上がるドラマ展開あり。'],
    1: ['自然の洗礼を受けやすい年。安全第一で撤収判断も名手のうち！', '雨具と防寒を万全にすれば、誰もいない水辺を独り占め。'],
  };

  return [
    {
      id: 'size',
      label: 'サイズ運',
      stars: sizeStars,
      comment: pickRandom(sizeComments[sizeStars]),
    },
    {
      id: 'numbers',
      label: '数釣り運',
      stars: numbersStars,
      comment: pickRandom(numbersComments[numbersStars]),
    },
    {
      id: 'landing',
      label: 'バラシ回避運',
      stars: landingStars,
      comment: pickRandom(landingComments[landingStars]),
    },
    {
      id: 'spending',
      label: '散財注意運',
      stars: spendingStars,
      comment: pickRandom(spendingComments[spendingStars]),
    },
    {
      id: 'weather',
      label: '天候運',
      stars: weatherStars,
      comment: pickRandom(weatherComments[weatherStars]),
    },
  ];
}

function buildOverallOracle(
  answers: AnswersMap,
  rankId: FortuneRankId,
  lure: LureSpec
): string {
  const rankLead = FORTUNE_RANKS[rankId].leadNote;
  const bridgeByTrips: Record<string, string> = {
    none: '久しぶりのキャストほど新鮮な発見が待っています。',
    few: '限られた釣行の一回一回が濃密な思い出になる流れ。',
    monthly: '積み重ねてきた季節感が2027年にピタリと噛み合います。',
    active: '現場に通い詰めた経験値がそのまま魚の居場所へ導きます。',
    hardcore: '水辺のわずかな違和感に気づける研ぎ澄まされた一年です。',
  };
  const bridge = bridgeByTrips[answers.trips] ?? '';
  return `${rankLead}${bridge}開運の鍵は「${lure.name}」の特性を信じて投げ切ること。`;
}

export function drawOmikuji(answers: AnswersMap): OmikujiResult {
  const rankId = computeRank(answers);
  const rank = FORTUNE_RANKS[rankId];
  const lure = computeLure(answers);
  const catchTitle = buildCatchTitle(answers, rankId);
  const categories = buildCategories(answers, rankId);
  const luckyColor = pickRandom(LUCKY_COLORS);
  const luckyAction = pickRandom(LUCKY_ACTIONS);
  const overallOracle = buildOverallOracle(answers, rankId, lure);

  return {
    drawId: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    rank,
    catchTitle,
    overallOracle,
    lure,
    categories,
    luckyColor,
    luckyAction,
    answers,
  };
}
