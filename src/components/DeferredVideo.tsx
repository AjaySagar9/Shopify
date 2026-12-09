'use client';

import { useEffect, useRef, useState } from 'react';

interface DeferredVideoProps {
  src: string;
  poster: string;
}

export default function DeferredVideo({ src, poster }: DeferredVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!('IntersectionObserver' in window)) {
      setIsNearViewport(true);
      setIsVisible(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    const playbackObserver = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });

    preloadObserver.observe(video);
    playbackObserver.observe(video);
    return () => {
      preloadObserver.disconnect();
      playbackObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible && isNearViewport) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isNearViewport, isVisible]);

  return (
    <video
      ref={videoRef}
      playsInline
      loop
      muted
      preload="none"
      poster={isNearViewport ? poster : undefined}
      src={isNearViewport ? src : undefined}
    />
  );
}
