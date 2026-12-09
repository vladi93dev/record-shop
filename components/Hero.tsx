"use client";

import { useState, useEffect, useRef } from "react";

import { Play, Pause } from "lucide-react";

type Track = {
  title: string;
  artist: string;
  src: string;
};

const tracks: Track[] = [
  // {
  //   title: "Dream Pop Lofi",
  //   artist: "Dragon Studio",
  //   src: "/audio/dragon-studio_dream-pop-lofi.mp3",
  // },
  // {
  //   title: "Bioluminescent Horizon",
  //   artist: "Turning Pages",
  //   src: "/audio/turning_pages-bioluminescent-horizon.mp3",
  // },
  // {
  //   title: "Herbstlied in Zartbitter",
  //   artist: "olleaugust",
  //   src: "/audio/olleaugust_herbstlied-in-zartbitter.mp3",
  // },
  {
    title: "Split memmories",
    artist: "IdoBerg",
    src: "/audio/idoberg-split-memmories.mp3",
  },
];

export default function Hero() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);

  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const audioRef = useRef<HTMLAudioElement>(null);

  async function handlePlayPause() {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.7;

    setPlaybackError(null);

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);

      if (collapseTimer.current !== null) {
        clearTimeout(collapseTimer.current);
        collapseTimer.current = null;
      }

      setIsPlayerExpanded(false);
      return;
    }
    try {
      if (currentTrack === null) {
        const randomIndex = Math.floor(Math.random() * tracks.length);
        const randomTrack = tracks[randomIndex];

        setCurrentTrack(randomTrack);
        audio.src = randomTrack.src;
      }

      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setCurrentTrack(null);
      setPlaybackError("Couldn't play this track. Try again.");
    }
  }

  function revealPlayer() {
    if (collapseTimer.current !== null) {
      clearTimeout(collapseTimer.current);
    }

    setIsPlayerExpanded(true);

    collapseTimer.current = setTimeout(() => {
      setIsPlayerExpanded(false);
      collapseTimer.current = null;
    }, 4000);
  }

  useEffect(() => {
    return () => {
      if (collapseTimer.current !== null) {
        clearTimeout(collapseTimer.current);
      }
    };
  }, []);

  return (
    <>
      <section className="hero">
        <audio ref={audioRef} loop />

        <div className="hero-content">
          <p className="eyebrow">Independent record store</p>

          <h1>
            <span>Records That</span>
            <span>Stay With You</span>
          </h1>

          <p className="hero-description">
            New and used vinyl, carefully selected for people who still love
            digging through records.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#arrivals">
              Browse New Arrivals
            </a>

            <a className="secondary-button" href="#visit">
              Visit the Shop
            </a>
          </div>
        </div>

        <div className="hero-art">
          <img
            className={`vinyl ${isPlaying ? "vinyl-playing" : ""}`}
            src="/images/vinyl_2.png"
            alt="Illustrated vinyl record"
          />
        </div>
      </section>
      <div
        className={`music-player ${currentTrack ? "has-track" : ""} ${
          isPlayerExpanded ? "is-expanded" : ""
        }`}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse" && !isPlaying) {
            revealPlayer();
          }
        }}
      >
        <span className="player-track">
          {currentTrack && (
            <span className="player-track-inner">
              <span className="track-copy">
                {currentTrack.title}
                <span className="player-artist"> — {currentTrack.artist}</span>
              </span>

              <span className="track-copy">
                {currentTrack.title}
                <span className="player-artist"> — {currentTrack.artist}</span>
              </span>
            </span>
          )}
        </span>

        {playbackError && (
          <span className="player-error" role="status">
            {playbackError}
          </span>
        )}

        <button
          type="button"
          onClick={handlePlayPause}
          className="player-control"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? (
            <Pause size={15} strokeWidth={1.8} />
          ) : (
            <Play size={15} strokeWidth={1.8} />
          )}
        </button>
      </div>
    </>
  );
}
