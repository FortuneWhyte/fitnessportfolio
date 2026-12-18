import { testimonials } from '../content.js'
import Reveal from './Reveal.jsx'

export default function Testimonials() {
  return (
    <section className="py-32 px-8 md:px-20 bg-black/30 scroll-mt-20">
      <Reveal className="text-center mb-16">
        <h2 className="font-heading text-6xl md:text-7xl">{testimonials.headline}</h2>
      </Reveal>

      <Reveal className="grid md:grid-cols-3 gap-8">
        {testimonials.items.map((item, i) => (
          <figure
            key={i}
            className="bg-charcoal p-10 rounded-2xl relative border border-white/5 hover:border-accent/40 transition-colors flex flex-col"
          >
            <span
              aria-hidden="true"
              className="font-heading text-accent text-8xl leading-none h-14 mb-4 select-none"
            >
              &ldquo;
            </span>
            <blockquote className="text-lg md:text-xl leading-relaxed text-white/90 mb-10 flex-1">
              {item.quote}
            </blockquote>
            <figcaption>
              <p className="font-bold">{item.name}</p>
              <p className="text-xs text-soft-gray uppercase tracking-widest">
                {[item.age && `Age ${item.age}`, item.program].filter(Boolean).join(' · ')}
              </p>
            </figcaption>
          </figure>
        ))}
      </Reveal>
    </section>
  )
}
