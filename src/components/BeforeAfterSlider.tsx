import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Smartphone,
  Sliders,
  Battery,
  Wifi,
  Voicemail,
  Lock,
  Unlock,
  RefreshCw,
  Flashlight,
  Camera,
  Layers,
  Sparkle,
  Type,
  BatteryCharging,
  Info,
  SlidersHorizontal
} from 'lucide-react';

interface BeforeAfterSliderProps {
  originalUrl: string;
  modifiedUrl?: string;
  filteredStyle: React.CSSProperties;
  vignetteStyle?: React.CSSProperties;
  tempStyle?: React.CSSProperties;
  filteredClass?: string;
}

export function BeforeAfterSlider({
  originalUrl,
  modifiedUrl,
  filteredStyle,
  vignetteStyle,
  tempStyle,
  filteredClass
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // UI/UX Mode Toggle
  const [viewMode, setViewMode] = useState<'studio' | 'lockscreen'>('lockscreen');

  // Lock Screen Customizable States (matches user picture exactly)
  const [carrierName, setCarrierName] = useState('Jazz');
  const [currentTimeMode, setCurrentTimeMode] = useState<'static' | 'realtime'>('static');
  const [staticTime, setStaticTime] = useState('05:14');
  const [staticPeriod, setStaticPeriod] = useState('AM');
  const [staticDate, setStaticDate] = useState('Mon, Nov 17');
  const [batteryLevel, setBatteryLevel] = useState(99);
  const [isCharging, setIsCharging] = useState(false);
  const [isLocked, setIsLocked] = useState(true);
  const [flashlightActive, setFlashlightActive] = useState(false);
  const [cameraTriggered, setCameraTriggered] = useState(false);
  const [phoneFit, setPhoneFit] = useState<'cover' | 'contain' | 'auto'>('cover');

  // Dynamic Island Refresh Simulation
  const [islandRefreshing, setIslandRefreshing] = useState(false);

  // Real-time Clock logic
  const [liveTime, setLiveTime] = useState('');
  const [livePeriod, setLivePeriod] = useState('AM');
  const [liveDate, setLiveDate] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setLiveTime(`${String(hours).padStart(2, '0')}:${minutes}`);
      setLivePeriod(ampm);

      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      setLiveDate(`${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 0) return;
    handleMove(e.touches[0].clientX);
  };

  // Bind mouseup event globally
  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  const triggerDynamicIslandRefresh = () => {
    setIslandRefreshing(true);
    setTimeout(() => {
      setIslandRefreshing(false);
    }, 2000);
  };

  const ringCameraShutter = () => {
    setCameraTriggered(true);
    // Simple synthesized audio click
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1000, context.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, context.currentTime + 0.15);
      gain.gain.setValueAtTime(0.2, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(context.destination);
      osc.start();
      osc.stop(context.currentTime + 0.16);
    } catch (e) {
      console.log("Audio API blocked or not supported yet");
    }
    setTimeout(() => setCameraTriggered(false), 800);
  };

  return (
    <div className="flex flex-col gap-5">
      
      {/* Dynamic Selector Header Tab for Studio View vs Real Phone Simulation Model */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950/80 p-2 rounded-2xl border border-zinc-850">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-violet-400" />
          <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-widest">Active Workspace Layer</span>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode('studio')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'studio'
                ? 'bg-[#12101e] text-violet-300 border border-violet-500/30 shadow'
                : 'text-zinc-500 hover:text-zinc-350 bg-transparent'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Studio View Stage
          </button>
          <button
            onClick={() => setViewMode('lockscreen')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'lockscreen'
                ? 'bg-gradient-to-r from-violet-600/20 to-indigo-600/20 text-violet-300 border border-violet-550/40 shadow-lg'
                : 'text-zinc-500 hover:text-zinc-350 bg-transparent'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5 text-violet-450" />
            Lockscreen UX Simulator
          </button>
        </div>
      </div>

      {/* Conditional Arena Renderer */}
      {viewMode === 'studio' ? (
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden border border-zinc-800 bg-[#060609] select-none cursor-ew-resize group shadow-2xl transition-all duration-300 hover:border-violet-500/35"
          id="before_after_canvas_arena"
        >
          {/* Background (Original Image - right side clip) */}
          <div className="absolute inset-0">
            <img
              src={originalUrl}
              alt="Original Untouched"
              className="w-full h-full object-cover select-none pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* Label: Original */}
            <div className="absolute bottom-4 right-4 bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 rounded px-2.5 py-1 text-[10px] uppercase font-mono tracking-widest text-zinc-400 select-none z-10 flex items-center gap-1.5 shadow-md">
              <ImageIcon className="h-3 w-3 text-zinc-500" />
              Original File Source
            </div>
          </div>

          {/* Foreground (Filtered/Enhanced Image - left side clip) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
            }}
          >
            <img
              src={modifiedUrl || originalUrl}
              alt="AI Enhanced"
              className={`w-full h-full object-cover select-none pointer-events-none ${filteredClass || ''}`}
              style={filteredStyle}
              referrerPolicy="no-referrer"
            />

            {/* Ambient Warm/Cold Temp Overlay */}
            {tempStyle && <div className="absolute inset-0 pointer-events-none" style={tempStyle} />}

            {/* Dynamic Vignette Dark Edge Gradient Mask */}
            {vignetteStyle && <div className="absolute inset-0 pointer-events-none" style={vignetteStyle} />}

            {/* Label: Enhanced */}
            <div className="absolute bottom-4 left-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-lg px-3 py-1 text-[10px] uppercase font-bold tracking-widest select-none z-10 flex items-center gap-1.5 shadow-lg shadow-violet-600/25 border border-violet-400/20">
              <Sparkles className="h-3.5 w-3.5 text-violet-200 animate-pulse" />
              <span>AI Enhanced Studio</span>
            </div>
          </div>

          {/* Before / After Drag Handle bar */}
          <div
            style={{ left: `${sliderPosition}%` }}
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onTouchStart={() => setIsDragging(true)}
            className="absolute top-0 bottom-0 w-[2px] bg-indigo-500/60 z-30 cursor-col-resize flex items-center justify-center pointer-events-auto"
          >
            {/* Handle Button */}
            <div className="w-8 h-8 rounded-full bg-[#0a0a10] border-2 border-indigo-400 text-indigo-200 flex items-center justify-center shadow-xl hover:border-violet-400 hover:text-white hover:scale-110 active:scale-90 transition-all z-40 select-none">
              <span className="text-[10px] font-mono select-none">◀▶</span>
            </div>
          </div>

          {/* Floating Instructions Banner on hover */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-zinc-950/85 backdrop-blur-md border border-zinc-800/80 rounded-full px-4 py-1 font-mono text-[9px] tracking-widest text-zinc-400 shadow-xl select-none pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300">
            DRAG VERTICAL SPLIT TO REVIEW FILTER DIFFERENCES
          </div>
        </div>
      ) : (
        /* Immersive Smartphone Custom Template Simulator - matching User Photo UI exactly */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 alignment-start" id="premium_phone_lockscreen_workspace">
          
          {/* Main Simulated Phone screen (Interactive, perfectly dimensioned) */}
          <div className="md:col-span-8 flex justify-center">
            
            {/* Outermost Bezel Structure */}
            <div className="relative w-[340px] h-[720px] rounded-[52px] border-[10px] border-[#18181c] bg-[#020202] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden transition-all hover:border-[#22222a]">
              
              {/* Wallpaper Stage */}
              <div className="absolute inset-0 w-full h-full select-none" id="phone_simulated_wallpaper_container">
                <img
                  src={modifiedUrl || originalUrl}
                  alt="Phone lockscreen wallpaper"
                  className={`w-full h-full select-none pointer-events-none transition-all duration-500 ${
                    phoneFit === 'contain' ? 'object-contain' : phoneFit === 'auto' ? 'object-scale-down' : 'object-cover'
                  }`}
                  style={filteredStyle}
                  referrerPolicy="no-referrer"
                />

                {/* Simulated Camera Flash Projection light overlay */}
                {flashlightActive && (
                  <div className="absolute inset-0 bg-white/20 pointer-events-none mix-blend-screen transition-all shadow-inner animate-pulse" />
                )}

                {/* Simulated Camera Shutter snap flash */}
                {cameraTriggered && (
                  <div className="absolute inset-0 bg-white z-50 pointer-events-none transition-all duration-200" />
                )}

                {/* Overlaid Warm/Cold & Vignette shadow parameters in realtime too */}
                {tempStyle && <div className="absolute inset-0 pointer-events-none mix-blend-color" style={tempStyle} />}
                {vignetteStyle && <div className="absolute inset-0 pointer-events-none mix-blend-multiply" style={vignetteStyle} />}

                {/* Natural Soft Leaf shadow overlay to match the organic bokeh feel in screenshot */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
              </div>

              {/* Dynamic Simulated Status Bar Header Elements */}
              <div className="absolute top-0 inset-x-0 h-12 flex items-center justify-between px-7 z-40 select-none">
                
                {/* Operator / Provider Name */}
                <div className="text-[11px] font-sans font-semibold tracking-wider text-white drop-shadow">
                  {carrierName}
                </div>

                {/* Upper Right hardware symbols: Signal Strength VoLTE Battery percentage */}
                <div className="flex items-center gap-1.5 text-white pr-1">
                  {/* Signal strength bar symbol stack */}
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-[2px] h-[3px] bg-white rounded-2xs drop-shadow" />
                    <span className="w-[2px] h-[5px] bg-white rounded-2xs drop-shadow" />
                    <span className="w-[2px] h-[7px] bg-white rounded-2xs drop-shadow" />
                    <span className="w-[2px] h-[9px] bg-white rounded-2xs drop-shadow" />
                    <span className="w-[2px] h-[11px] bg-white rounded-2xs drop-shadow opacity-50" />
                  </div>

                  {/* Vo-LTE text */}
                  <span className="text-[7.5px] font-bold tracking-tight bg-white/10 px-1 rounded-sm border border-white/10 drop-shadow">
                    Vo LTE
                  </span>

                  {/* 4G Network indicator */}
                  <span className="text-[8px] font-extrabold tracking-tighter text-white/90 mr-0.5 drop-shadow">
                    4G
                  </span>

                  {/* Battery bubble charge percentage view */}
                  <div className="flex items-center gap-0.5 border border-white/35 rounded-[4px] py-px px-[3px] h-3 ml-0.5 bg-black/15">
                    <span className="text-[7px] font-mono leading-none font-bold">
                      {batteryLevel}
                    </span>
                    {isCharging ? (
                      <BatteryCharging className="h-2 w-2 text-emerald-400" />
                    ) : (
                      <span className="w-[7px] h-1.5 bg-white rounded-2xs" style={{ width: `${Math.min(7, (batteryLevel / 100) * 7)}px` }} />
                    )}
                  </div>
                </div>
              </div>

              {/* DYNAMIC ISLAND CAPSULE (Dynamic interactive hub) */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-50">
                <div
                  onClick={triggerDynamicIslandRefresh}
                  className={`bg-[#000000] border border-white/5 shadow-2l flex items-center justify-between h-[25px] rounded-full cursor-pointer transition-all duration-300 ${
                    islandRefreshing ? 'w-[145px] px-3' : 'w-[95px] px-2.5'
                  }`}
                >
                  {isLocked ? (
                    <Lock className="h-3 w-3 text-white fill-white animate-pulse" />
                  ) : (
                    <Unlock className="h-3 w-3 text-emerald-400 fill-emerald-400" />
                  )}

                  {islandRefreshing ? (
                    <span className="text-[8.5px] font-mono font-bold text-violet-300 animate-fade-in truncate">
                      Tuning Signal...
                    </span>
                  ) : (
                    <span className="text-[8px] font-mono font-bold text-zinc-400 truncate">
                      Security Secure
                    </span>
                  )}

                  <RefreshCw className={`h-2.5 w-2.5 text-zinc-400 ${islandRefreshing ? 'animate-spin text-violet-300' : ''}`} />
                </div>
              </div>

              {/* GIANT CLOCK & CALENDAR DATE (Matches picture layout exactly) */}
              <div className="absolute top-28 inset-x-0 flex flex-col items-center justify-center text-center z-30 select-none">
                
                {/* 12-Hour Giant Digital display */}
                <h1 
                  className="font-sans font-light tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] leading-none select-none select-none cursor-pointer hover:scale-105 transition-transform"
                  style={{ fontSize: '72px' }}
                >
                  {currentTimeMode === 'static' ? staticTime : liveTime}
                  <span className="text-[17px] font-semibold uppercase tracking-wider ml-1.5 font-sans drop-shadow">
                    {currentTimeMode === 'static' ? staticPeriod : livePeriod}
                  </span>
                </h1>

                {/* Complete formatted date widget */}
                <p className="text-sm font-sans font-medium text-white/95 mt-2.5 tracking-wider drop-shadow">
                  {currentTimeMode === 'static' ? staticDate : liveDate}
                </p>
              </div>

              {/* Locked/Unlocked status overlay alert if clicked */}
              <div 
                onClick={() => {
                  setIsLocked(!isLocked);
                  triggerDynamicIslandRefresh();
                }}
                className="absolute top-[280px] inset-x-0 flex flex-col items-center justify-center z-40 group cursor-pointer"
              >
                <div className="bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 p-4 transition-transform active:scale-95 flex flex-col items-center gap-1.5 shadow-xl max-w-[170px] text-center">
                  {isLocked ? (
                    <>
                      <Lock className="h-5 w-5 text-violet-400 fill-violet-400/25 animate-bounce" />
                      <span className="text-[9px] font-mono text-zinc-350">Device Screen Locked</span>
                      <span className="text-[7.5px] font-mono text-violet-300 font-bold uppercase tracking-wider">Tap to Unlock</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="h-5 w-5 text-emerald-400 fill-emerald-400/25 animate-pulse" />
                      <span className="text-[9px] font-mono text-emerald-300">Device Screen Open</span>
                      <span className="text-[7.5px] font-mono text-emerald-400 font-bold uppercase tracking-wider bg-emerald-900/20 px-1.5 py-px rounded">Tap to Lock</span>
                    </>
                  )}
                </div>
              </div>

              {/* Simulated Ambient Widget placeholder area (to align screen perfectly) */}
              <div className="absolute bottom-28 inset-x-0 flex justify-center gap-3 px-8 z-30">
                <div className="bg-black/30 backdrop-blur-sm border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2 font-mono text-[9px] text-zinc-300 drop-shadow">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span>AI LUT Level Active</span>
                </div>
              </div>

              {/* HARDWARE OVERLAY TRIGGER SWITCHES (Flashlight & Camera Quicktriggers) */}
              <div className="absolute bottom-8 inset-x-0 flex justify-between px-10 z-40">
                
                {/* Simulated Flashlight Switch button */}
                <button
                  onClick={() => setFlashlightActive(!flashlightActive)}
                  className={`h-11 w-11 rounded-full flex items-center justify-center transition-all shadow-xl backdrop-blur-md ${
                    flashlightActive 
                      ? 'bg-white text-zinc-950 scale-110 border border-white' 
                      : 'bg-black/40 hover:bg-black/60 text-white border border-white/10'
                  }`}
                  title="Toggle Torch light"
                >
                  <Flashlight className={`h-5 w-5 ${flashlightActive ? 'fill-current animate-pulse' : ''}`} />
                </button>

                {/* Simulated Camera click shortcut snap button */}
                <button
                  onClick={ringCameraShutter}
                  className="h-11 w-11 rounded-full bg-black/40 hover:bg-black/60 text-white border border-white/10 flex items-center justify-center transition-all active:scale-90 shadow-xl backdrop-blur-md"
                  title="Snap Camera Trigger Sound effect"
                >
                  <Camera className="h-5 w-5" />
                </button>
              </div>

              {/* Lock screen elegant bottom home sweeping navigation bar bar */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/70 rounded-full z-40 select-none" />
            
            </div>
          </div>

          {/* RIGHT SIDE SIMULATOR CONTROLS & COMPONENT OPTIONS */}
          <div className="md:col-span-4 flex flex-col gap-4">
            
            {/* Quick Live Calibration details info */}
            <div className="bg-[#08080c]/95 border border-zinc-800/80 rounded-2xl p-4.5 flex flex-col gap-3.5 shadow-xl">
              <div className="flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-violet-400" />
                <h4 className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-widest">Simulator Config Hub</h4>
              </div>
              
              <p className="text-[11px] text-zinc-500 leading-normal">
                Adjust simulated parameters dynamically to see how this wallpaper looks inside real mobile user interface variables!
              </p>

              {/* Wallpaper Alignment Selectors */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-400">Wallpaper Aspect Fit</span>
                <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-[3px] rounded-lg border border-zinc-900">
                  {(['cover', 'contain', 'auto'] as const).map((fit) => (
                    <button
                      key={fit}
                      onClick={() => setPhoneFit(fit)}
                      className={`py-1 text-[9px] font-mono font-bold rounded uppercase transition-all cursor-pointer ${
                        phoneFit === fit 
                          ? 'bg-zinc-800 text-violet-300' 
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {fit}
                    </button>
                  ))}
                </div>
              </div>

              {/* Carrier Label input field */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="uppercase text-zinc-400">Carrier ISP Name</span>
                  <span className="text-[8px] text-zinc-500">e.g. Jazz, Telenor</span>
                </div>
                <input
                  type="text"
                  value={carrierName}
                  onChange={(e) => setCarrierName(e.target.value)}
                  className="bg-zinc-950 border border-zinc-850 rounded-lg px-2.5 py-1.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-violet-500/50"
                  placeholder="Jazz info"
                />
              </div>

              {/* Simulated Charge slider bar */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="uppercase text-zinc-400">Battery Level Charge</span>
                  <span className="text-violet-400 font-bold">{batteryLevel}%</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={batteryLevel}
                  onChange={(e) => setBatteryLevel(parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-violet-500"
                />
                
                {/* Charging toggle check box */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">Simulate AC charging</span>
                  <input
                    type="checkbox"
                    checked={isCharging}
                    onChange={(e) => setIsCharging(e.target.checked)}
                    className="h-3 w-3 accent-violet-500"
                  />
                </div>
              </div>

              {/* Time Configuration switchers */}
              <div className="space-y-1.5 pt-1 border-t border-zinc-850/60">
                <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-400">Dynamic UI Time Mode</span>
                <div className="grid grid-cols-2 gap-1 bg-zinc-950 p-[3px] rounded-lg border border-zinc-900">
                  <button
                    onClick={() => setCurrentTimeMode('static')}
                    className={`py-1 text-[9px] font-mono font-bold rounded uppercase transition-all cursor-pointer ${
                      currentTimeMode === 'static' 
                        ? 'bg-zinc-800 text-violet-300' 
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Preset (05:14 AM)
                  </button>
                  <button
                    onClick={() => setCurrentTimeMode('realtime')}
                    className={`py-1 text-[9px] font-mono font-bold rounded uppercase transition-all cursor-pointer ${
                      currentTimeMode === 'realtime' 
                        ? 'bg-zinc-800 text-violet-300' 
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Your Local Time
                  </button>
                </div>
              </div>

              {currentTimeMode === 'static' && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] font-mono uppercase text-zinc-500">Custom Static Time</span>
                    <input
                      type="text"
                      value={staticTime}
                      onChange={(e) => setStaticTime(e.target.value)}
                      className="bg-zinc-950 border border-zinc-850 rounded px-2 py-1 text-xs text-center font-mono text-zinc-300 focus:outline-none focus:border-violet-500/50"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] font-mono uppercase text-zinc-500">Static Period AM/PM</span>
                    <input
                      type="text"
                      value={staticPeriod}
                      onChange={(e) => setStaticPeriod(e.target.value)}
                      className="bg-zinc-950 border border-zinc-850 rounded px-2 py-1 text-xs text-center font-mono text-zinc-300 focus:outline-none focus:border-violet-500/50"
                    />
                  </div>
                  <div className="col-span-2 flex flex-col gap-1">
                    <span className="text-[8px] font-mono uppercase text-zinc-500">Custom Calendar Line</span>
                    <input
                      type="text"
                      value={staticDate}
                      onChange={(e) => setStaticDate(e.target.value)}
                      className="bg-zinc-950 border border-zinc-850 rounded px-2 py-1 text-xs text-center font-mono text-zinc-300 focus:outline-none focus:border-violet-500/50"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Quick Helper Tips about the Simulation design layout */}
            <div className="bg-[#0c0c14]/40 border border-violet-950/20 rounded-2xl p-4 flex gap-3 text-zinc-400">
              <Info className="h-5 w-5 text-violet-450 shrink-0" />
              <div className="text-[10px] leading-relaxed">
                <span className="text-violet-300 font-bold block mb-1">REALTIME SHUTTER ENGINE</span>
                You can toggle the device security lock by clicking the Dynamic Island capsule, slide the AC battery charger, or trigger the camera buzzer sound to simulate an authentic lockscreen flow.
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
