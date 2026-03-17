"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Clock } from "lucide-react";

export function Timer() {
  // Start with 30 minutes (1800 seconds)
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((seconds) => seconds - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setSecondsLeft(30 * 60);
  };

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const isLowTime = secondsLeft < 5 * 60;

  return (
    <div className="flex items-center gap-3 bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200">
      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-xl font-bold tracking-tight transition-colors ${
        isLowTime ? (isActive ? 'bg-red-50 text-red-600' : 'text-red-600') : 'bg-slate-50 text-slate-800'
      }`}>
        <Clock className={`w-5 h-5 ${isLowTime ? 'animate-pulse' : 'text-slate-400'}`} />
        {formatTime(secondsLeft)}
      </div>
      
      <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
        <button
          onClick={toggleTimer}
          className={`p-2 rounded-xl transition-all ${
            isActive 
              ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' 
              : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
          title={isActive ? "Pause" : "Start"}
        >
          {isActive ? <Pause className="w-5 h-5" fill="currentColor" /> : <Play className="w-5 h-5" fill="currentColor" />}
        </button>
        <button
          onClick={resetTimer}
          className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          title="Reset to 30:00"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
