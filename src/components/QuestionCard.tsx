import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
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
  const [exitX, setExitX] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 100;
    
    if (info.offset.x > threshold) {
      // 右スワイプ - 知ってる
      setExitX(200);
      onAnswer(true);
    } else if (info.offset.x < -threshold) {
      // 左スワイプ - 知らない
      setExitX(-200);
      onAnswer(false);
    }
  };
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
          style={{ x, rotate, opacity }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          animate={exitX !== 0 ? { x: exitX } : { x: 0 }}
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          exit={{ x: exitX, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card-gradient rounded-3xl p-6 mb-6 card-shadow cursor-grab active:cursor-grabbing relative"
        >
          {/* スワイプインジケーター */}
          <motion.div
            style={{
              opacity: useTransform(x, [0, 100], [0, 1])
            }}
            className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold"
          >
            知ってる！
          </motion.div>
          <motion.div
            style={{
              opacity: useTransform(x, [0, -100], [0, 1])
            }}
            className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold"
          >
            知らない
          </motion.div>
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

        {/* スワイプ操作説明 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex justify-between items-center px-4"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">←</span>
            </div>
            <span className="text-white/80 text-sm">知らない</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-white/60 text-xs"
          >
            カードをスワイプ
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex items-center space-x-2"
          >
            <span className="text-white/80 text-sm">知ってる</span>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">→</span>
            </div>
          </motion.div>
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
