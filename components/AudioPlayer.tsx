import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';
import { MUSIC_URL } from '../constants';

const AudioPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setDuration(total);
      setProgress((current / total) * 100);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const seekTime = (parseFloat(e.target.value) / 100) * duration;
      audioRef.current.currentTime = seekTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 mt-6">
      <audio
        ref={audioRef}
        src={MUSIC_URL}
        loop
        onTimeUpdate={handleTimeUpdate}
      />
      
      <div className="flex items-center gap-4 mb-2">
        <div className="p-2 rounded-full bg-white/20 text-white animate-pulse">
          <Music size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">Ambient Vibes</p>
          <p className="text-xs text-gray-400 truncate">Kisueer's Playlist</p>
        </div>
        <div className="text-xs text-gray-400 font-mono">
          {audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}
        </div>
      </div>

      <div className="relative w-full h-1 bg-gray-700 rounded-full mb-4 group">
        <div 
          className="absolute h-full bg-white rounded-full transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={progress} 
          onChange={handleSeek}
          className="absolute w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      <div className="flex justify-between items-center">
        <button 
          onClick={toggleMute}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <button 
          onClick={togglePlay}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-gray-200 hover:scale-105 transition-all shadow-lg shadow-white/20"
        >
          {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-1" />}
        </button>

        <div className="w-5" /> {/* Spacer for balance */}
      </div>
    </div>
  );
};

export default AudioPlayer;