'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from '@ds/icons';

interface MediaVideoProps { src: string; poster: string; captions: string; label: string; title: string; focus?: string }

/**
 * Native player: nothing downloads or moves until asked. One branded button starts it, then the browser's own
 * controls take over. Without JavaScript the native controls are there from the start.
 */
export function MediaVideo({ src, poster, captions, label, title, focus }: MediaVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  // Phones draw a play button of their own in the middle of idle controls, under ours.
  useEffect(() => {
    if (video.current?.paused) video.current.controls = false;
  }, []);
  return (
    <>
      <video ref={video} controls playsInline preload="none" poster={poster} aria-label={label} style={{ objectPosition: focus }} onPlay={(e) => {
        e.currentTarget.controls = true;
        setStarted(true);
      }}>
        <source src={src} type="video/mp4" />
        <track kind="captions" src={captions} srcLang="en" label="English" default />
      </video>
      {!started && (
        <button
          type="button"
          className="md__mark md__play"
          aria-label={`Play video: ${title}`}
          onClick={() => {
            const player = video.current;
            if (!player) return;
            // The button leaves once playback starts, so focus goes to the player first.
            player.controls = true;
            player.focus();
            player.play().catch(() => {});
          }}
        >
          <Play aria-hidden="true" />
        </button>
      )}
    </>
  );
}
