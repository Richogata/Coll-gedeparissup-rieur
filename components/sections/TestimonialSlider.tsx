"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import SafeImage from "@/components/ui/SafeImage";
import { testimonials } from "@/lib/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialSlider() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle eyebrow="Temoignages" title="Ils ont choisi l’excellence digitale" />
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3800, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 } }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.name}>
              <article className="glass h-full rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <SafeImage
                    src={testimonial.image}
                    fallbackSrc="/images/fallback-student.svg"
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <p className="text-sm text-brand-soft">{testimonial.role}</p>
                  </div>
                </div>
                {testimonial.quote?.trim() ? (
                  <p className="mt-4 text-sm text-slate-100">“{testimonial.quote}”</p>
                ) : null}
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
