import React from 'react';
import { motion } from 'framer-motion';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full text-center"
      >
        {/* メインタイトル */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow mb-4">
            ボカロ診断
          </h1>
          <div className="text-6xl mb-4 animate-bounce-slow">🎵</div>
          <p className="text-xl text-white/90 font-medium">
            あなたは何世代の<br />ボカロファン？
          </p>
        </motion.div>

        {/* 説明カード */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card-gradient rounded-3xl p-6 mb-8 card-shadow"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            診断の流れ
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-center">
              <span className="w-6 h-6 bg-pastel-pink rounded-full flex items-center justify-center text-white font-bold text-xs mr-3">
                1
              </span>
              <span>50曲のボカロ楽曲を表示</span>
            </div>
            <div className="flex items-center">
              <span className="w-6 h-6 bg-pastel-blue rounded-full flex items-center justify-center text-white font-bold text-xs mr-3">
                2
              </span>
              <span>「知ってる」「知らない」を選択</span>
            </div>
            <div className="flex items-center">
              <span className="w-6 h-6 bg-pastel-purple rounded-full flex items-center justify-center text-white font-bold text-xs mr-3">
                3
              </span>
              <span>あなたのボカロタイプを診断</span>
            </div>
            <div className="flex items-center">
              <span className="w-6 h-6 bg-pastel-yellow rounded-full flex items-center justify-center text-gray-800 font-bold text-xs mr-3">
                4
              </span>
              <span>結果をSNSでシェア！</span>
            </div>
          </div>
        </motion.div>

        {/* スタートボタン */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="button-primary w-full text-lg py-4 relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          />
          <span className="relative z-10">診断スタート ✨</span>
        </motion.button>

        {/* 注意事項 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm text-white/70 mt-4"
        >
          所要時間：約3分
        </motion.p>

        {/* 装飾的な要素 */}
        <motion.div
          className="absolute top-20 left-10 text-4xl opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          🎤
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 text-3xl opacity-20"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🎶
        </motion.div>
        <motion.div
          className="absolute top-1/2 left-5 text-2xl opacity-20"
          animate={{ x: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✨
        </motion.div>
      </motion.div>
    </div>
  );
};

export default StartScreen;
