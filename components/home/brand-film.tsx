import { getImageProps } from "next/image";

export function BrandFilm() {
  const { props: poster } = getImageProps({
    src: "/brand/film-poster.png",
    width: 480,
    height: 270,
    alt: "",
  });

  return (
    <figure className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#071018] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <video
          className="aspect-video h-auto w-full object-cover"
          width={1920}
          height={1080}
          poster={poster.src}
          controls
          muted
          playsInline
          preload="none"
          aria-label="OrionTrustLabs engineering film, from complexity to trust"
        >
          <source src="/brand/OrionTrustLabs_Engineering_Trust.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <figcaption className="sr-only">
        OrionTrustLabs engineering film showing the path from complex on-chain systems to a trusted operational record.
      </figcaption>
    </figure>
  );
}
