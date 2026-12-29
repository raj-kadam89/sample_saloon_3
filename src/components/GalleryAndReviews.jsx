import { Star } from "lucide-react";
import { GALLERY_ITEMS, REVIEWS } from "../data/salonData";

export default function GalleryAndReviews() {
  return (
    <>
      <section id="gallery" className="border-t border-white/8 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                Studio Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
                Crafted Inside Sample Saloon
              </h2>
            </div>
            <p className="text-sm text-[#A8A29E]">
              Precision cuts, serene spa rituals, and camera-ready bridal artistry.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#161412]"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF6A]">
                    {item.tag}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#F7F3EC]">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="reviews"
        className="border-t border-white/8 bg-[#110F0E] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Client Stories
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
              Loved by Our Regulars
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161412] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#D4AF6A]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#D6D3D1]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-white/8 pt-4">
                  <p className="text-sm font-semibold text-[#F7F3EC]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#D4AF6A]">{review.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
