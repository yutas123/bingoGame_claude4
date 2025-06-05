import React from 'react';
import { motion } from 'framer-motion';
import { Song } from '../types';

interface QuestionCardProps {
  song: Song;
  currentIndex: number;
  totalSongs: number;
  onAnswer: (knows: boolean) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  song,
  currentIndex,
  totalSongs,
  onAnswer,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        {/* プログレスバー */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/80 text-sm font-medium">
              {currentIndex + 1} / {totalSongs}
            </span>
            <span className="text-white/80 text-sm font-medium">
              {Math.round(((currentIndex + 1) / totalSongs) * 100)}%
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-pastel-pink to-pastel-purple h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / totalSongs) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* 楽曲カード */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card-gradient rounded-3xl p-6 mb-6 card-shadow"
        >
          {/* サムネイル */}
          <div className="w-full h-48 bg-gradient-to-br from-pastel-pink/30 to-pastel-blue/30 rounded-2xl mb-4 flex items-center justify-center overflow-hidden">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-6xl"
            >
              🎵
            </motion.div>
          </div>

          {/* 楽曲情報 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {song.title}
            </h2>
            <p className="text-gray-600 font-medium mb-1">
              {song.artist}
            </p>
            <p className="text-gray-500 text-sm">
              {song.year}年
            </p>
          </motion.div>
        </motion.div>

        {/* 質問 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mb-6"
        >
          <h3 className="text-2xl font-bold text-white text-shadow mb-2">
            この曲知ってる？
          </h3>
          <p className="text-white/80">
            聴いたことがあるかどうかで判断してね！
          </p>
        </motion.div>

        {/* 回答ボタン */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="space-y-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAnswer(true)}
            className="w-full bg-gradient-to-r from-pastel-pink to-pastel-purple text-white font-semibold py-4 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
          >
            <span className="mr-2">✨</span>
            知ってる！
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAnswer(false)}
            className="w-full bg-gray-400 hover:bg-gray-500 text-white font-semibold py-4 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
          >
            <span className="mr-2">🤔</span>
            知らない
          </motion.button>
        </motion.div>

        {/* スキップヒント */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center text-white/60 text-sm mt-4"
        >
          迷ったら直感で選んでOK！
        </motion.p>
      </motion.div>
    </div>
  );
};

export default QuestionCard;
