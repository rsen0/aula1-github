import { BrandFilmControls } from "@/components/home/brand-film-controls";

const videoId = "orion-brand-film";

export function BrandFilm() {
  return (
    <figure className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071018] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <video
          id={videoId}
          className="aspect-video h-auto w-full object-cover"
          width={1920}
          height={1080}
          poster="/brand/film-poster.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="OrionTrustLabs engineering film, from complexity to trust"
        >
          <source src="/brand/OrionTrustLabs_Engineering_Trust.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <BrandFilmControls videoId={videoId} />
      </div>
      <figcaption className="sr-only">
        OrionTrustLabs engineering film showing the path from complex on-chain systems to a trusted operational record.
      </figcaption>
    </figure>
  );
}
