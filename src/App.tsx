import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';
import { Song, UserAnswer, DiagnosisResult } from './types';
import { calculateEraStats, getDiagnosisResult, shuffleArray } from './utils/diagnosis';
import songsData from './data/songs.json';

type AppState = 'start' | 'diagnosis' | 'result';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('start');
  const [songs, setSongs] = useState<Song[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  useEffect(() => {
    // 楽曲データをシャッフルして設定（最初の5曲のみ使用）
    const shuffledSongs = shuffleArray(songsData as Song[]);
    setSongs(shuffledSongs.slice(0, 5));
  }, []);

  const handleStart = () => {
    setAppState('diagnosis');
    setCurrentSongIndex(0);
    setAnswers([]);
    setResult(null);
  };

  const handleAnswer = (knows: boolean) => {
    const currentSong = songs[currentSongIndex];
    const newAnswer: UserAnswer = {
      songId: currentSong.id,
      knows
    };

    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    if (currentSongIndex < songs.length - 1) {
      // 次の曲へ
      setCurrentSongIndex(currentSongIndex + 1);
    } else {
      // 診断完了
      const stats = calculateEraStats(newAnswers, songs);
      const diagnosisResult = getDiagnosisResult(stats);
      setResult(diagnosisResult);
      setAppState('result');
    }
  };

  const handleRestart = () => {
    setAppState('start');
    setCurrentSongIndex(0);
    setAnswers([]);
    setResult(null);
    // 楽曲を再シャッフル（最初の5曲のみ使用）
    const shuffledSongs = shuffleArray(songsData as Song[]);
    setSongs(shuffledSongs.slice(0, 5));
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {appState === 'start' && (
          <StartScreen key="start" onStart={handleStart} />
        )}
        
        {appState === 'diagnosis' && songs.length > 0 && (
          <QuestionCard
            key={`question-${currentSongIndex}`}
            song={songs[currentSongIndex]}
            currentIndex={currentSongIndex}
            totalSongs={songs.length}
            onAnswer={handleAnswer}
          />
        )}
        
        {appState === 'result' && result && (
          <ResultScreen
            key="result"
            result={result}
            onRestart={handleRestart}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
