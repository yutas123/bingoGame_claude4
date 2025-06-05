import { DiagnosisResult } from '../types';

export const generateResultImage = (result: DiagnosisResult): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    
    // キャンバスサイズ設定（SNS投稿に適したサイズ）
    canvas.width = 800;
    canvas.height = 800;
    
    // 背景のグラデーション
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    
    // 結果タイプに応じた背景色
    switch (result.type) {
      case 'legend':
        gradient.addColorStop(0, '#8B5CF6');
        gradient.addColorStop(1, '#EC4899');
        break;
      case 'golden':
        gradient.addColorStop(0, '#FBBF24');
        gradient.addColorStop(1, '#F97316');
        break;
      case 'modern':
        gradient.addColorStop(0, '#60A5FA');
        gradient.addColorStop(1, '#8B5CF6');
        break;
      case 'balanced':
        gradient.addColorStop(0, '#34D399');
        gradient.addColorStop(1, '#3B82F6');
        break;
      default:
        gradient.addColorStop(0, '#9CA3AF');
        gradient.addColorStop(1, '#6B7280');
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 装飾的な円を追加
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(200, 150, 100, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(600, 650, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    
    // メインタイトル
    ctx.fillStyle = 'white';
    ctx.font = 'bold 48px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ボカロ診断結果', canvas.width / 2, 120);
    
    // アイコン
    ctx.font = '120px Arial';
    ctx.fillText(result.icon, canvas.width / 2, 280);
    
    // 診断結果タイトル
    ctx.font = 'bold 42px Inter, sans-serif';
    ctx.fillText(result.title, canvas.width / 2, 360);
    
    // パーセンテージ（該当する場合）
    if (result.percentage > 0) {
      ctx.font = 'bold 36px Inter, sans-serif';
      ctx.fillText(`${result.percentage}%`, canvas.width / 2, 420);
    }
    
    // 説明文（複数行に分割）
    ctx.font = '24px Inter, sans-serif';
    const maxWidth = 700;
    const lineHeight = 35;
    const words = result.description.split('');
    let line = '';
    let y = 500;
    
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i];
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && line !== '') {
        ctx.fillText(line, canvas.width / 2, y);
        line = words[i];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, canvas.width / 2, y);
    
    // サイトURL
    ctx.font = '20px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText('あなたも診断してみよう！', canvas.width / 2, y + 80);
    ctx.fillText(window.location.origin, canvas.width / 2, y + 110);
    
    // Canvas を画像として出力
    const dataURL = canvas.toDataURL('image/png');
    resolve(dataURL);
  });
};

export const downloadImage = (dataURL: string, filename: string = 'vocalo-diagnosis-result.png') => {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataURL;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const shareToTwitter = (result: DiagnosisResult, imageDataURL?: string) => {
  const text = `私のボカロタイプは「${result.title}」でした！${result.icon}\n\n${result.description}\n\n#ボカロ診断 #ボカロ好きと繋がりたい`;
  const url = window.location.origin;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  
  window.open(twitterUrl, '_blank', 'width=600,height=400');
};

export const copyResultToClipboard = async (result: DiagnosisResult): Promise<boolean> => {
  try {
    const text = `私のボカロタイプは「${result.title}」でした！${result.icon}\n\n${result.description}\n\n#ボカロ診断 #ボカロ好きと繋がりたい\n\n${window.location.origin}`;
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('クリップボードへのコピーに失敗しました:', error);
    return false;
  }
};
