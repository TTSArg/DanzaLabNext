type LandscapeFilmProps = {
  title: string;
  video: string | null;
};

function getEmbedUrl(source: string) {
  let url: URL;

  try {
    url = new URL(source, "https://danzalab.com.ar");
  } catch {
    return null;
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, "");

  if (
    host === "youtu.be" ||
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    const videoId =
      host === "youtu.be"
        ? url.pathname.split("/").filter(Boolean)[0]
        : url.searchParams.get("v") ??
          url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];

    return videoId
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?mute=1&playsinline=1`
      : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const videoId = url.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
    if (!videoId) return null;

    if (host === "player.vimeo.com") {
      const embedUrl = new URL(`https://player.vimeo.com/video/${videoId}`);
      embedUrl.search = url.search;
      return embedUrl.toString();
    }

    return `https://player.vimeo.com/video/${videoId}?muted=1&playsinline=1`;
  }

  return null;
}

export default function LandscapeFilm({ title, video }: LandscapeFilmProps) {
  const embedUrl = video ? getEmbedUrl(video) : null;

  if (!video) {
    return (
      <div className="landscape-film landscape-film--pending">
        <div className="landscape-film__placeholder">
          <span className="landscape-film__mark" aria-hidden="true" />
          <p>Obra audiovisual</p>
          <span>Video pendiente de incorporar</span>
        </div>
      </div>
    );
  }

  if (embedUrl) {
    return (
      <div className="landscape-film">
        <iframe
          className="landscape-film__media"
          src={embedUrl}
          title={`Video de ${title}`}
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="landscape-film">
      <video
        className="landscape-film__media"
        aria-label={`Video de ${title}, reproducción en silencio`}
        controls
        muted
        playsInline
        preload="metadata"
      >
        <source src={video} />
      </video>
    </div>
  );
}
