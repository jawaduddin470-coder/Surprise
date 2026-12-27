import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Disc3,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DEFAULT_PLAYLIST } from '../data/twins';

interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
  durationLabel: string;
  isLocal?: boolean;
}

export function AudioDock() {
  const [tracks, setTracks] = useState<Track[]>(DEFAULT_PLAYLIST);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loopAll, setLoopAll] = useState(true);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [synthMode, setSynthMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusNote, setStatusNote] = useState<string>(
    'Track 1 (Priority) queued · Loops 1 → 2 → 3 continuously across all pages'
  );
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const autoStartAttemptedRef = useRef(false);
  const userManuallyPausedRef = useRef(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<number | null>(null);

  const currentTrack = tracks[currentIndex];

  // Stop Web Audio acoustic chord generator
  const stopSynth = () => {
    if (synthIntervalRef.current !== null) {
      window.clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (synthCtxRef.current && synthCtxRef.current.state === 'running') {
      synthCtxRef.current.suspend().catch(() => {});
    }
  };

  // Gentle plucked acoustic guitar arpeggio (fallback preview until MP4 audio is added)
  const startSynth = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!synthCtxRef.current) {
        synthCtxRef.current = new AudioCtx();
      }
      const ctx = synthCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      // Warm Am -> F -> C -> G fingerpicked progression
      const chords = [
        [110.0, 164.81, 220.0, 261.63, 329.63],
        [87.31, 130.81, 174.61, 220.0, 261.63],
        [130.81, 164.81, 196.0, 261.63, 329.63],
        [98.0, 146.83, 196.0, 246.94, 293.66],
      ];
      let step = 0;

      const pluck = () => {
        const chord = chords[Math.floor(step / 8) % chords.length];
        const notePattern = [0, 2, 3, 4, 3, 2, 1, 3];
        const freq = chord[notePattern[step % notePattern.length]];
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);
        filter.frequency.exponentialRampToValueAtTime(420, now + 1.4);

        const vol = muted ? 0 : volume * 0.11;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

        osc.connect(filter);
        overtone.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 1.9);
        overtone.stop(now + 1.9);

        setProgress(((step % 32) / 31) * 100);
        step += 1;
      };

      stopSynth();
      pluck();
      synthIntervalRef.current = window.setInterval(pluck, 520);
      setSynthMode(true);
      setIsPlaying(true);
      setStatusNote('Playing ambient acoustic preview · Upload your MP4/MP3 to hear the twins');
    } catch {
      setStatusNote('Audio playback unavailable in this browser');
    }
  };

  // Auto-play Track 1 UNMUTED on every fresh open / refresh.
  // Important: keep gesture listeners alive until play() ACTUALLY succeeds
  // (do NOT use { once: true }, because non-activation events like scroll reject).
  useEffect(() => {
    const el = audioRef.current;
    if (!el || autoStartAttemptedRef.current) return;
    autoStartAttemptedRef.current = true;
    setMuted(false);
    el.muted = false;
    el.volume = 0.7;

    let unlocked = false;

    const cleanup = () => {
      window.removeEventListener('click', handleGesture, true);
      window.removeEventListener('pointerdown', handleGesture, true);
      window.removeEventListener('touchend', handleGesture, true);
      window.removeEventListener('keydown', handleGesture, true);
    };

    const attemptPlay = (isGesture: boolean) => {
      if (unlocked || userManuallyPausedRef.current) return;
      el.muted = false;
      if (el.volume === 0) el.volume = 0.7;

      const playPromise = el.play();
      if (!playPromise) return;

      playPromise
        .then(() => {
          unlocked = true;
          setSynthMode(false);
          setIsPlaying(true);
          setAutoplayBlocked(false);
          setStatusNote('Playing 1/3 · Auto-looping across all pages');
          cleanup();
        })
        .catch(() => {
          setAutoplayBlocked(true);
          if (!isGesture) {
            setStatusNote('Tap anywhere on the page to start the music');
          }
        });
    };

    const handleGesture = (e: Event) => {
      // Ignore clicks directly on the pause/mute toggle so we don't fight the user
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-audio-control="true"]')) return;
      attemptPlay(true);
    };

    const handleBeginEvent = () => {
      userManuallyPausedRef.current = false;
      unlocked = false;
      attemptPlay(true);
    };

    // Try immediately on load (works on browsers allowing autoplay)
    attemptPlay(false);

    // Explicit trigger from WelcomeCurtain "Tap to Begin" button
    window.addEventListener('hyder:begin-audio', handleBeginEvent);

    // Capture phase listeners so ANY tap/click/key anywhere unlocks audio reliably
    window.addEventListener('click', handleGesture, true);
    window.addEventListener('pointerdown', handleGesture, true);
    window.addEventListener('touchend', handleGesture, true);
    window.addEventListener('keydown', handleGesture, true);

    return () => {
      window.removeEventListener('hyder:begin-audio', handleBeginEvent);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      stopSynth();
      if (synthCtxRef.current) {
        synthCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  const togglePlay = async () => {
    if (isPlaying) {
      userManuallyPausedRef.current = true;
      audioRef.current?.pause();
      stopSynth();
      setIsPlaying(false);
      return;
    }

    userManuallyPausedRef.current = false;
    const el = audioRef.current;
    if (el && currentTrack.src) {
      el.muted = false;
      if (el.volume === 0) el.volume = 0.7;
      setMuted(false);
      try {
        await el.play();
        setSynthMode(false);
        setIsPlaying(true);
        setAutoplayBlocked(false);
        setStatusNote(
          currentTrack.isLocal
            ? `Playing local clip · ${currentTrack.title}`
            : `Playing ${currentIndex + 1}/${tracks.length} · ${currentTrack.title}`
        );
      } catch {
        // Real track fallback
        startSynth();
      }
    } else {
      startSynth();
    }
  };

  const handleTrackEnd = () => {
    if (loopAll || currentIndex < tracks.length - 1) {
      const next = (currentIndex + 1) % tracks.length;
      setCurrentIndex(next);
      setProgress(0);
      setStatusNote(`Playing ${next + 1}/${tracks.length} · ${tracks[next].title}`);
      window.setTimeout(() => {
        audioRef.current?.play().catch(() => {});
      }, 60);
    } else {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    const prev = (currentIndex - 1 + tracks.length) % tracks.length;
    setCurrentIndex(prev);
    setProgress(0);
    if (isPlaying && !synthMode) {
      window.setTimeout(() => {
        audioRef.current?.play().catch(() => startSynth());
      }, 60);
    }
  };

  const handleNext = () => {
    const next = (currentIndex + 1) % tracks.length;
    setCurrentIndex(next);
    setProgress(0);
    if (isPlaying && !synthMode) {
      window.setTimeout(() => {
        audioRef.current?.play().catch(() => startSynth());
      }, 60);
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const uploaded: Track[] = Array.from(files).map((file, idx) => ({
      id: `local-${Date.now()}-${idx}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      artist: 'Custom Loaded Audio (Looping Continuously)',
      src: URL.createObjectURL(file),
      durationLabel: 'Loaded',
      isLocal: true,
    }));

    setTracks((prev) => {
      const existingLocal = prev.filter((t) => t.isLocal);
      const nextList = [...uploaded, ...existingLocal];
      return nextList.length > 0 ? nextList : DEFAULT_PLAYLIST;
    });
    stopSynth();
    setSynthMode(false);
    setCurrentIndex(0);
    setStatusNote(`Loaded ${uploaded.length} track${uploaded.length > 1 ? 's' : ''} — playing on loop`);
    window.setTimeout(() => {
      audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
    }, 80);
  };

  return (
    <aside
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[390px] z-50"
      aria-label="Background music player"
      data-audio-control="true"
    >
      {/* Subtle tap-to-start hint shown ONLY while browser blocks autoplay */}
      {autoplayBlocked && !isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          className="mb-2 ml-auto flex items-center gap-2 rounded-full border border-amber-400/50 bg-zinc-950/90 px-3.5 py-1.5 text-[11px] font-medium text-amber-200 shadow-lg shadow-amber-500/20 backdrop-blur-md hover:bg-amber-500/20 transition-colors animate-pulse"
        >
          <Volume2 className="h-3.5 w-3.5 text-amber-300" />
          Tap anywhere for the twins’ music
        </button>
      )}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        preload="auto"
        autoPlay
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (el && el.duration) {
            setProgress((el.currentTime / el.duration) * 100);
          }
        }}
        onEnded={handleTrackEnd}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,video/mp4,video/quicktime,video/webm"
        multiple
        onChange={handleUpload}
        className="hidden"
      />

      <div className="glass-panel rounded-2xl shadow-2xl shadow-black/70 overflow-hidden border border-white/12">
        {/* Thin top progress hairline */}
        <div className="h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400 transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>

        <div className="flex items-center gap-3 px-3.5 py-2.5">
          {/* Spinning vinyl icon */}
          <button
            type="button"
            onClick={togglePlay}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 via-zinc-900 to-sky-500/20 border border-white/10 hover:border-amber-400/50 transition-colors"
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          >
            <Disc3
              className={`h-6 w-6 text-amber-300 ${isPlaying ? 'vinyl-spin' : ''}`}
            />
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 border border-white/20">
              {isPlaying ? (
                <Pause className="h-2.5 w-2.5 text-white" />
              ) : (
                <Play className="h-2.5 w-2.5 text-white translate-x-[0.5px]" />
              )}
            </span>
          </button>

          {/* Track details + mini equalizer */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-xs font-semibold text-white">
                {synthMode ? 'Acoustic Preview · Twins' : currentTrack.title}
              </p>
              <div
                className={`flex h-3 items-end gap-[2px] shrink-0 ${isPlaying ? 'eq-playing' : ''}`}
                aria-hidden="true"
              >
                {[1, 2, 3, 4, 5].map((bar) => (
                  <span
                    key={bar}
                    className="eq-bar h-full w-[2px] rounded-full bg-gradient-to-t from-amber-400 to-sky-400"
                    style={{ transform: isPlaying ? undefined : 'scaleY(0.28)' }}
                  />
                ))}
              </div>
            </div>
            <p className="truncate font-mono-code text-[10px] text-zinc-400">
              {synthMode
                ? 'Live guitar arpeggio · Click ↑ to load MP4'
                : `${currentIndex + 1}/${tracks.length} · ${currentTrack.artist}`}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Previous track"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-950 hover:bg-amber-300 transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Next track"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
              aria-label={expanded ? 'Collapse audio panel' : 'Expand audio panel'}
            >
              {expanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronUp className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Expanded controls & upload slot */}
        {expanded && (
          <div className="border-t border-white/10 bg-black/35 px-4 py-3 space-y-3">
            <p className="text-[11px] leading-relaxed text-zinc-300">{statusNote}</p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="text-zinc-300 hover:text-white transition-colors"
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                {muted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (val > 0 && muted) setMuted(false);
                }}
                aria-label="Volume"
                className="h-1 flex-1 accent-amber-400 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setLoopAll((l) => !l)}
                className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-mono-code border transition-colors ${
                  loopAll
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                    : 'border-white/10 text-zinc-400 hover:text-white'
                }`}
                aria-label="Toggle continuous playlist loop"
              >
                <Repeat className="h-3 w-3" />
                {loopAll ? 'Loop On' : 'Loop Off'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-sky-400/40 bg-sky-500/10 px-3 py-2 text-[11px] font-medium text-sky-200 hover:bg-sky-500/20 transition-colors"
              >
                <Upload className="h-3.5 w-3.5" />
                Load Twins’ MP3 / MP4 Clips
              </button>
              <button
                type="button"
                onClick={() => {
                  if (synthMode && isPlaying) {
                    stopSynth();
                    setIsPlaying(false);
                  } else {
                    startSynth();
                  }
                }}
                className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-[11px] font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
              >
                Guitar Demo
              </button>
            </div>

            {/* Track queue */}
            <div className="space-y-1 max-h-28 overflow-y-auto pr-1">
              {tracks.map((track, idx) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setSynthMode(false);
                    audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => startSynth());
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                    idx === currentIndex
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono-code mr-2 text-[10px] opacity-60">
                      0{idx + 1}
                    </span>
                    {track.title}
                  </span>
                  <span className="font-mono-code text-[10px] text-zinc-500 shrink-0 ml-2">
                    {track.durationLabel}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
