import type { ReactNode } from 'react';
import './frame.css';

export interface ImageFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** LCP image? Then eager + high priority. Everything else lazy. */
  priority?: boolean;
  /** Optional title line, for product screenshots. */
  url?: string;
}

/** Image with reserved space (no layout shift) and an optional title line. */
export function ImageFrame({ src, alt, width, height, priority, url }: ImageFrameProps) {
  return (
    <div className="wt-frame">
      {url && <FrameChrome url={url} />}
      <img src={src} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" style={{ aspectRatio: `${width} / ${height}` }} />
    </div>
  );
}

export function FrameChrome({ url }: { url: string }) {
  return (
    <div className="wt-frame__chrome" aria-hidden="true">
      <span className="wt-frame__url">{url}</span>
    </div>
  );
}

export interface VideoFrameProps {
  src: string;
  poster: string;
  /** Describe the video for people who cannot see it; captions track required for speech. */
  label: string;
  /** WebVTT captions. Required: every video with speech ships captions. Silent loops use an empty-cue file. */
  captions: string;
  width: number;
  height: number;
}

/** Native video: never autoplays with sound; controls always available; poster reserves space. */
export function VideoFrame({ src, poster, label, captions, width, height }: VideoFrameProps) {
  return (
    <div className="wt-frame" style={{ aspectRatio: `${width} / ${height}` }}>
      <video controls preload="none" poster={poster} aria-label={label} width={width} height={height}>
        <source src={src} />
        <track kind="captions" src={captions} srcLang="en" label="English" default />
      </video>
    </div>
  );
}

/** For live HTML product mocks: same frame, arbitrary children. */
export function ProductFrame({ url, children }: { url?: string; children: ReactNode }) {
  return <div className="wt-frame">{url && <FrameChrome url={url} />}{children}</div>;
}
