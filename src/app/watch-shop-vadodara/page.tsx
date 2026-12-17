import { MessageCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { getPublishedWatches, getShopSettings } from "@/lib/store";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VisitShopSection } from "@/components/VisitShopSection";
import { TrackedAnchor } from "@/components/TrackedLink";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Watch Shop Vadodara | Mukesh Watch, Gotri",
  description:
    "Looking for a watch shop near me in Gotri, Vadodara? Visit Mukesh Watch on Makrand Desai Road for watches for sale and personalized assistance.",
  path: "/watch-shop-vadodara/",
});

export default async function WatchShopPage() {
  const [watches, settings] = await Promise.all([
    getPublishedWatches(),
    getShopSettings(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ name: "Watch Shop Vadodara", path: "/watch-shop-vadodara/" }]}
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Gotri, Vadodara</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Visit Mukesh Watch – Watch Shop in Gotri, Vadodara
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Searching for a watch shop near me or a reliable watch shop in
            Vadodara? Alongside watch repair and servicing, Mukesh Watch is a
            local watch shop in Gotri offering watches for sale with
            personalized, one-on-one assistance on Makrand Desai Road.
          </p>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {watches.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {watches.map((watch, idx) => {
                const enquiryMsg = encodeURIComponent(
                  `Hello Mukesh Watch, I would like to enquire about the "${watch.name}" listed on your website.`
                );
                return (
                  <Reveal key={watch.id} delay={idx * 60}>
                    <article className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-5 shadow-[0_10px_30px_rgba(15,16,18,0.05)] transition-all hover:-translate-y-1 hover:shadow-md">
                      <div>
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                          {watch.image ? (
                            <img
                              src={watch.image}
                              alt={watch.name}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-xs text-[#6B7280]">
                              Photograph available on enquiry
                            </div>
                          )}
                        </div>
                        <p className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-[#D92D20] uppercase">
                          {watch.category}
                        </p>
                        <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1012]">
                          {watch.name}
                        </h2>
                        {watch.price && (
                          <p className="mt-1.5 text-sm font-semibold text-[#0F1012]">
                            {watch.price}
                          </p>
                        )}
                        <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                          {watch.description}
                        </p>
                      </div>
                      <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                        <TrackedAnchor
                          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${enquiryMsg}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          eventName="whatsapp_click"
                          eventLocation="watch_shop_card"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#20BD5A]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Enquire on WhatsApp</span>
                        </TrackedAnchor>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal className="rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-10 text-center shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-14">
              <h2 className="font-serif text-3xl font-semibold text-[#0F1012]">
                Enquire About Available Watches
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
                Our in-store watch selection is updated directly by the shop.
                Contact Mukesh Watch on WhatsApp or call us to ask about
                currently available wristwatches, or visit our Gotri shop to see
                the collection in person.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <TrackedAnchor
                  href={`${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(
                    "Hello Mukesh Watch, I would like to enquire about watches available for sale at your shop."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventLocation="watch_shop_empty"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#20BD5A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </TrackedAnchor>
                <TrackedAnchor
                  href={SITE_CONFIG.phoneHref}
                  eventName="phone_click"
                  eventLocation="watch_shop_empty"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-6 py-3.5 text-xs font-medium tracking-wider text-white uppercase shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </TrackedAnchor>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <VisitShopSection openingHours={settings.openingHours} />
    </>
  );
}
