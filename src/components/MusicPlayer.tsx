interface MusicPlayerProps {
  platform: 'soundcloud' | 'netease';
  trackId: string;
  className?: string;
}

export default function MusicPlayer({ platform, trackId, className = '' }: MusicPlayerProps) {
  if (platform === 'soundcloud') {
    // SoundCloud Widget Embed
    const src = `https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${trackId}&color=%23C44FFF&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=true`;
    return (
      <div className={`${className}`}>
        <iframe
          width="100%"
          height="166"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src={src}
          className="rounded-sm"
          title="SoundCloud Player"
        />
      </div>
    );
  }

  if (platform === 'netease') {
    // NetEase Cloud Music iframe
    const src = `https://music.163.com/outchain/player?type=2&id=${trackId}&auto=0&height=66`;
    return (
      <div className={`${className}`}>
        <iframe
          width="100%"
          height="86"
          frameBorder="no"
          marginWidth={0}
          marginHeight={0}
          src={src}
          className="rounded-sm"
          title="NetEase Music Player"
        />
      </div>
    );
  }

  return null;
}
