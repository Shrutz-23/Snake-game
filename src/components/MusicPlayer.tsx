import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drive',
    artist: 'AI Gen',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  {
    id: 2,
    title: 'Cybernetic Pulse',
    artist: 'AI Gen',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: 3,
    title: 'Synthwave Dreams',
    artist: 'AI Gen',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl border border-fuchsia-500/30 bg-black/60 backdrop-blur-xl shadow-[0_0_40px_rgba(255,0,255,0.1)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-fuchsia-500/20 flex items-center justify-center border border-fuchsia-500/50 shadow-[0_0_15px_rgba(255,0,255,0.3)]">
            <Music className="w-5 h-5 text-fuchsia-400" />
          </div>
          <div>
            <div className="text-xs font-mono text-fuchsia-400/70 tracking-widest uppercase mb-1">Now Playing</div>
            <div className="text-white font-medium tracking-wide truncate w-48">{currentTrack.title}</div>
            <div className="text-cyan-400/80 text-xs font-mono mt-0.5">{currentTrack.artist}</div>
          </div>
        </div>
        
        <button 
          onClick={toggleMute}
          className="p-2 rounded-full hover:bg-white/5 text-cyan-400 transition-colors"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_10px_rgba(255,0,255,0.5)] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        <button 
          onClick={handlePrev}
          className="p-3 rounded-full text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,0,255,0.4)] hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] hover:scale-105 transition-all"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 fill-current" />
          ) : (
            <Play className="w-8 h-8 fill-current ml-1" />
          )}
        </button>
        
        <button 
          onClick={handleNext}
          className="p-3 rounded-full text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>
      
      {/* Track List */}
      <div className="mt-8 pt-6 border-t border-white/5">
        <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Playlist</div>
        <div className="flex flex-col gap-2">
          {TRACKS.map((track, idx) => (
            <button
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`flex items-center justify-between p-2 rounded-lg transition-all ${
                idx === currentTrackIndex 
                  ? 'bg-fuchsia-500/10 border border-fuchsia-500/30 text-white' 
                  : 'hover:bg-white/5 text-white/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs opacity-50 w-4">{idx + 1}</span>
                <span className="text-sm">{track.title}</span>
              </div>
              <span className="font-mono text-xs opacity-50">{track.duration}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
