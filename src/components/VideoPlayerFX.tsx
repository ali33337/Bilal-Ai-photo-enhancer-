import React, { useRef, useState, useEffect } from 'react';
import { VideoFilters } from '../types';
import { Play, Pause, Volume2, VolumeX, Eye, Sparkles, Smartphone, Airplay, ChevronRight, Activity } from 'lucide-react';

interface VideoPlayerFXProps {
  videoUrl: string;
  filters: VideoFilters;
  setFilters: React.Dispatch<React.SetStateAction<VideoFilters>>;
}

export function VideoPlayerFX({ videoUrl, filters, setFilters }: VideoPlayerFXProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Sync playback speed and muting
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = filters.playbackRate;
    video.volume = filters.audioVolume;
    video.muted = isMuted;
  }, [filters.playbackRate, filters.audioVolume, isMuted, videoUrl]);

  // Handle Play/Pause
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(err => console.log('Video error:', err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      // Autoplay with muted is safer in browsers
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const time = parseFloat(e.target.value);
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  // Build filters style string for hardware acceleration
  const getFilterStyle = () => {
    let cssFilters = [];
    cssFilters.push(`brightness(${filters.brightness}%)`);
    cssFilters.push(`contrast(${filters.contrast}%)`);
    cssFilters.push(`saturate(${filters.saturation}%)`);

    if (filters.filterName === 'sepia') cssFilters.push('sepia(60%)');
    if (filters.filterName === 'noir' || filters.filterName === 'grayscale') cssFilters.push('grayscale(100%) contrast(125%)');
    if (filters.filterName === 'vintage') cssFilters.push('sepia(30%) hue-rotate(-10deg) saturate(105%)');
    if (filters.filterName === 'cyberpunk') cssFilters.push('hue-rotate(130deg) saturate(155%) contrast(110%)');
    if (filters.filterName === 'sunset') cssFilters.push('sepia(15%) hue-rotate(15deg) saturate(120%)');
    if (filters.filterName === 'hdr') cssFilters.push('contrast(105%) saturate(115%)');

    return { filter: cssFilters.join(' ') };
  };

  // Convert time to human string
  const formatTime = (time: number) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const grainStyle = {
    backgroundImage: `url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="n"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23n)"/%3E%3C/svg%3E')`
  };

  // Map aspects to styling classes
  const getLayoutClasses = () => {
    switch (filters.aspectRatio) {
      case '16:9':
        return 'aspect-[16/9] w-full object-cover';
      case '9:16':
        return 'aspect-[9/16] max-w-[280px] mx-auto object-cover border-x-4 border-zinc-900 rounded-2xl shadow-indigo-500/5 shadow-2xl';
      case '1:1':
        return 'aspect-square max-w-[360px] mx-auto object-cover border-4 border-zinc-900 rounded-xl';
      default:
        return 'w-full object-contain max-h-[480px]';
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Video Framing Window Wrapper */}
      <div className="relative rounded-xl overflow-hidden bg-[#040406] border border-zinc-800/80 shadow-2xl group flex items-center justify-center min-h-[300px] max-h-[480px] transition-all hover:border-violet-500/20">
        
        {/* Animated Film Grain Overlay */}
        {filters.grainEnabled && (
          <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden opacity-10">
            <div style={grainStyle} className="absolute -inset-[100%] animate-noise-grain opacity-85" />
          </div>
        )}

        {/* Black Widescreen Letterbox overlay */}
        {filters.letterboxEnabled && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between">
            <div className="h-[10%] bg-zinc-950 w-full border-b border-zinc-800/50" />
            <div className="h-[10%] bg-zinc-950 w-full border-t border-zinc-800/50" />
          </div>
        )}

        {/* Video Frame */}
        <video
          ref={videoRef}
          src={videoUrl}
          className={`transition-all duration-300 ${getLayoutClasses()}`}
          style={getFilterStyle()}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onClick={togglePlay}
          loop
          playsInline
        />

        {/* Phone Frame HUD Overlay (Enabled during vertical crop) */}
        {filters.aspectRatio === '9:16' && (
          <div className="absolute pointer-events-none inset-0 border-4 border-zinc-900/20 rounded-2xl z-20 flex flex-col justify-between p-4 flex-wrap">
            <div className="flex justify-between w-full text-[8px] font-mono text-zinc-500 bg-zinc-950/40 p-1 rounded backdrop-blur-xs max-w-[280px] mx-auto">
              <span>5G CELLULAR</span>
              <span>12:00 PM</span>
              <span>96% [B]</span>
            </div>
            <div className="flex items-center gap-1.5 self-center bg-zinc-950/60 text-indigo-400 text-[8px] tracking-widest font-mono border border-indigo-500/20 rounded px-1.5 py-0.5 mt-auto">
              <Smartphone className="h-2.5 w-2.5" />
              9:16 CROP ACTIVE
            </div>
          </div>
        )}

        {/* Quick specs tag */}
        <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-400 bg-zinc-950/90 backdrop-blur-md border border-zinc-805/80 rounded-lg px-3 py-1.5 select-none pointer-events-none z-20 flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-violet-400 animate-pulse" />
          <span>FPS: ~58.4 • H.264 ENCODING</span>
        </div>
      </div>

      {/* Video Player HUD Controls */}
      <div className="bg-[#08080c]/90 border border-zinc-800/80 rounded-xl p-4 flex flex-col gap-4 shadow-xl">
        {/* Timeline track */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-zinc-500 w-8">{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.01}
            value={currentTime}
            onChange={handleTimelineChange}
            className="flex-1 h-1 bg-zinc-800/80 rounded-lg appearance-none cursor-pointer accent-violet-500"
          />
          <span className="text-[10px] font-mono text-zinc-500 w-8 text-right">{formatTime(duration)}</span>
        </div>

        {/* Control row */}
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-3">
            {/* Play/Pause Button */}
            <button
              onClick={togglePlay}
              className="h-9 w-9 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-lg flex items-center justify-center shadow transition-all active:scale-95 cursor-pointer border border-violet-500/20"
            >
              {isPlaying ? <Pause className="h-4 w-4 fill-white text-white" /> : <Play className="h-4 w-4 fill-white text-white ml-0.5" />}
            </button>

            {/* Mute toggle button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="h-9 w-9 bg-[#111116] hover:bg-[#181822] text-zinc-350 rounded-lg flex items-center justify-center transition-all cursor-pointer border border-zinc-800/60"
            >
              {isMuted ? <VolumeX className="h-4 w-4 text-violet-400" /> : <Volume2 className="h-4 w-4 text-zinc-300" />}
            </button>

            {/* Micro volume slider */}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={filters.audioVolume}
              onChange={(e) => setFilters(prev => ({ ...prev, audioVolume: parseFloat(e.target.value) }))}
              className="w-16 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            {/* Aspect selectors */}
            <div className="flex items-center gap-1 bg-zinc-950/90 p-[3px] rounded-lg border border-zinc-800/80">
              {(['original', '16:9', '9:16', '1:1'] as const).map((asp) => (
                <button
                  key={asp}
                  onClick={() => setFilters(prev => ({ ...prev, aspectRatio: asp }))}
                  className={`px-2.5 py-1 text-[9px] rounded-md font-semibold transition-all uppercase cursor-pointer ${
                    filters.aspectRatio === asp
                      ? 'bg-zinc-800 text-violet-400 border border-violet-500/10'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {asp}
                </button>
              ))}
            </div>

            {/* Playback speed selector */}
            <div className="flex items-center gap-1.5 bg-zinc-950/90 p-[3px] rounded-lg border border-zinc-800/80">
              <span className="text-[9px] text-zinc-500 uppercase px-1.5 font-medium">Speed</span>
              {([0.5, 1.0, 1.5, 2.0] as const).map((rate) => (
                <button
                  key={rate}
                  onClick={() => setFilters(prev => ({ ...prev, playbackRate: rate }))}
                  className={`px-2 py-0.5 text-[9px] rounded-md transition-all cursor-pointer ${
                    filters.playbackRate === rate
                      ? 'bg-zinc-800 text-violet-400 font-bold'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
