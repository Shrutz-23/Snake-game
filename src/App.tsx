/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [highScore, setHighScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);

  const handleScoreChange = (score: number) => {
    setCurrentScore(score);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="h-screen w-full bg-[#050507] text-[#e0e0e6] font-sans flex flex-col overflow-hidden">
      <header className="h-[60px] border-b border-[#1f1f23] flex items-center justify-between px-10 bg-[#0e0e12] shrink-0">
        <h1 className="font-extrabold tracking-[4px] text-[1.2rem] text-[#00f3ff] drop-shadow-[0_0_10px_rgba(0,243,255,0.4)] uppercase m-0">
          SYNTH_SNAKE // V1.0
        </h1>
        <div className="flex gap-3">
          <div className="w-2 h-2 rounded-full bg-[#ff00ff] shadow-[0_0_8px_#ff00ff]"></div>
          <div className="w-2 h-2 rounded-full bg-[#1f1f23]"></div>
          <div className="w-2 h-2 rounded-full bg-[#1f1f23]"></div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 xl:grid-cols-[320px_1fr_320px] gap-[1px] bg-[#1f1f23] overflow-hidden">
        {/* Left Panel */}
        <div className="bg-[#050507] p-[30px] flex flex-col overflow-y-auto">
          <div className="text-[0.7rem] text-[#71717a] uppercase tracking-[2px] mb-5">
            System Audio Files
          </div>
          <MusicPlayer />
        </div>

        {/* Center - Game */}
        <div className="bg-[#0e0e12] flex flex-col items-center justify-center relative">
          <SnakeGame onScoreChange={handleScoreChange} />
          <div className="mt-5 text-[0.7rem] text-[#71717a] uppercase tracking-[1px]">
            Use Arrow Keys to Navigate Core
          </div>
        </div>

        {/* Right Panel - Stats */}
        <div className="bg-[#050507] p-[30px] flex flex-col gap-[30px]">
          <div className="border-l-2 border-[#ff00ff] pl-[15px]">
            <div className="text-[0.7rem] text-[#71717a] uppercase">Score</div>
            <div className="text-[2rem] font-light font-mono">{currentScore.toString().padStart(5, '0')}</div>
          </div>
          <div className="border-l-2 border-[#00f3ff] pl-[15px]">
            <div className="text-[0.7rem] text-[#71717a] uppercase">Nodes Collected</div>
            <div className="text-[2rem] font-light font-mono">{Math.floor(currentScore / 10).toString().padStart(2, '0')}</div>
          </div>
          <div className="border-l-2 border-[#ff00ff] pl-[15px]">
            <div className="text-[0.7rem] text-[#71717a] uppercase">High Score</div>
            <div className="text-[2rem] font-light font-mono">{highScore.toString().padStart(5, '0')}</div>
          </div>
        </div>
      </main>
    </div>
  );
}
