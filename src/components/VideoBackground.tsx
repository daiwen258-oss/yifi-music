import { useEffect, useRef } from 'react';

interface VideoBackgroundProps {
  videoId: string;
  overlayOpacity?: string;
}

export default function VideoBackground({ videoId, overlayOpacity }: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load YouTube IFrame API dynamically
    if (!(window as any).YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      (window as any).onYouTubeIframeAPIReady = () => {
        createPlayer();
      };
    } else {
      createPlayer();
    }

    function createPlayer() {
      if (!containerRef.current) return;
      // Clear previous
      containerRef.current.innerHTML = '';
      const playerDiv = document.createElement('div');
      playerDiv.id = `yt-player-${videoId}`;
      containerRef.current.appendChild(playerDiv);

      new (window as any).YT.Player(`yt-player-${videoId}`, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          loop: 1,
          playlist: videoId,
          modestbranding: 1,
          showinfo: 0,
          rel: 0,
          iv_load_policy: 3,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            event.target.playVideo();
            event.target.setPlaybackQuality?.('hd1080');
          },
        },
      });
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [videoId]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
        style={{
          transform: 'scale(1.5)',
          transformOrigin: 'center center',
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg,
            rgba(10,10,15,${overlayOpacity || '0.75'}) 0%,
            rgba(10,10,15,${parseFloat(overlayOpacity || '0.6') - 0.15}) 50%,
            rgba(10,10,15,${overlayOpacity || '0.85'}) 100%)`,
        }}
      />
    </div>
  );
}
