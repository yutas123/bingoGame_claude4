import { UserAnswer, DiagnosisResult, EraStats, Song } from '../types';

export const calculateEraStats = (answers: UserAnswer[], songs: Song[]): EraStats => {
  const stats: EraStats = {
    legend: 0,
    golden: 0,
    edm: 0,
    tiktok: 0
  };

  answers.forEach(answer => {
    if (answer.knows) {
      const song = songs.find(s => s.id === answer.songId);
      if (song) {
        stats[song.era]++;
      }
    }
  });

  return stats;
};

export const getDiagnosisResult = (stats: EraStats): DiagnosisResult => {
  const total = stats.legend + stats.golden + stats.edm + stats.tiktok;
  
  if (total === 0) {
    return {
      type: 'beginner',
      title: 'ボカロビギナー',
      description: 'これからボカロの世界を楽しんでいこう！まずは人気曲から聴いてみるのがおすすめです✨',
      percentage: 0,
      color: 'from-gray-400 to-gray-500',
      icon: '🌱'
    };
  }

  const legendPercentage = (stats.legend / total) * 100;
  const goldenPercentage = (stats.golden / total) * 100;
  const edmPercentage = (stats.edm / total) * 100;
  const tiktokPercentage = (stats.tiktok / total) * 100;

  // レジェンド世代（2007-2010年代初期）が最も多い場合
  if (legendPercentage >= 40) {
    return {
      type: 'legend',
      title: 'レジェンドボカロマスター',
      description: 'あなたはボカロ黎明期からのファン！初音ミクブームを支えた真のレジェンドです👑 古き良きボカロの魅力を知り尽くしていますね！',
      percentage: Math.round(legendPercentage),
      color: 'from-purple-500 to-pink-500',
      icon: '👑'
    };
  }

  // 黄金期（2010年代中期）が最も多い場合
  if (goldenPercentage >= 40) {
    return {
      type: 'golden',
      title: 'ボカロ黄金期の申し子',
      description: 'ボカロが最も輝いていた黄金期の名曲を知り尽くしているあなた！カゲプロやじんさんの楽曲で青春を過ごしましたね✨',
      percentage: Math.round(goldenPercentage),
      color: 'from-yellow-400 to-orange-500',
      icon: '⭐'
    };
  }

  // TikTok世代（2020年代）が最も多い場合
  if (tiktokPercentage >= 40) {
    return {
      type: 'modern',
      title: '最先端ボカロリスナー',
      description: 'TikTokで話題の最新ボカロ曲をチェックしているトレンドセッター！KINGやフォニイなど、今どきの名曲をしっかり押さえていますね🎵',
      percentage: Math.round(tiktokPercentage),
      color: 'from-blue-400 to-purple-500',
      icon: '🚀'
    };
  }

  // バランス型
  return {
    type: 'balanced',
    title: 'バランス型ボカロファン',
    description: 'あらゆる世代のボカロ曲を幅広く知っている、真のボカロ愛好家！新旧問わず良い音楽を見つける才能がありますね🎶',
    percentage: Math.round((total / 50) * 100),
    color: 'from-green-400 to-blue-500',
    icon: '🎵'
  };
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getShareText = (result: DiagnosisResult): string => {
  return `私のボカロタイプは「${result.title}」でした！${result.icon}\n\n${result.description}\n\n#ボカロ診断 #ボカロ好きと繋がりたい`;
};

export const getShareUrl = (): string => {
  return window.location.origin;
};
