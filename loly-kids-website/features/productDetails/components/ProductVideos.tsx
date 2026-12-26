
import { getTranslations } from 'next-intl/server';
import { ProductVideo } from "../product.types";
import { mediaUrl } from "../utils/media-url";

;

export default async function ProductVideos({ videos }: { videos: ProductVideo[] }) {
  const t = await getTranslations("ProductDetails");
  if (!videos.length) return null;

  return (
    <section className="mt-12 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 font-serif">{t("videos")}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...videos].sort((a, b) => a.sortOrder - b.sortOrder).map((video) => (
          <video key={video.id} controls playsInline preload="metadata" className="w-full rounded-3xl bg-black">
            <source src={mediaUrl(video.url)} type={video.contentType} />
          </video>
        ))}
      </div>
    </section>
  );
}
