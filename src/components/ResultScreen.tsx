import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DiagnosisResult } from '../types';
import { generateResultImage, shareToTwitter, copyResultToClipboard } from '../utils/imageGenerator';

interface ResultScreenProps {
  result: DiagnosisResult;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRestart }) => {
  const [imageDataURL, setImageDataURL] = useState<string>('');
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    generateResultImage(result).then(setImageDataURL);
  }, [result]);

  const handleCopyResult = async () => {
    const success = await copyResultToClipboard(result);
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleTwitterShare = () => {
    shareToTwitter(result, imageDataURL);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full text-center"
      >
        {/* 結果発表 */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white text-shadow mb-4">
            診断結果
          </h1>
          <div className="text-7xl mb-4 animate-bounce-slow">
            {result.icon}
          </div>
        </motion.div>

        {/* 結果カード */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`card-gradient rounded-3xl p-6 mb-6 card-shadow bg-gradient-to-br ${result.color}`}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-3 text-shadow">
              {result.title}
            </h2>
            
            {result.percentage > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mb-4"
              >
                <div className="text-4xl font-bold text-white text-shadow">
                  {result.percentage}%
                </div>
                <div className="text-white/80 text-sm">
                  該当楽曲の認知度
                </div>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="text-white/90 leading-relaxed"
            >
              {result.description}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* シェアボタン */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="space-y-3 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleTwitterShare}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span className="mr-2">🐦</span>
            Twitterでシェア
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCopyResult}
            className={`w-full ${
              copySuccess 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-gray-500 hover:bg-gray-600'
            } text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300`}
          >
            <span className="mr-2">
              {copySuccess ? '✅' : '📋'}
            </span>
            {copySuccess ? 'コピーしました！' : '結果をコピー'}
          </motion.button>
        </motion.div>

        {/* もう一度診断ボタン */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRestart}
          className="w-full button-primary text-lg py-4 relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
          />
          <span className="relative z-10">
            <span className="mr-2">🔄</span>
            もう一度診断する
          </span>
        </motion.button>

        {/* 感謝メッセージ */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="text-white/70 text-sm mt-6"
        >
          診断お疲れさまでした！<br />
          結果をシェアして友達にも診断してもらおう✨
        </motion.p>

        {/* 装飾的な要素 */}
        <motion.div
          className="absolute top-10 right-10 text-3xl opacity-30"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          🎉
        </motion.div>
        <motion.div
          className="absolute bottom-10 left-10 text-2xl opacity-30"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          ⭐
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ResultScreen;
