import { Reveal } from "./Reveal";

export function InteriorDesignerVideo() {
  return (
    <section className="-mt-6 pb-16 md:-mt-10 md:pb-24" aria-label="Interior design film">
      <div className="w-full">
        <Reveal>
          <div className="relative w-full overflow-hidden border-y border-gold/25 bg-navy/95">
            <video
              className="h-[88vh] min-h-[30rem] w-full object-cover md:h-[96vh]"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Interior design showcase video background"
            >
              <source src="/interior-designer.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/55 to-navy/25" />

            <div className="absolute inset-0 flex items-end md:items-center">
              <div className="max-w-2xl px-6 py-8 md:px-16 md:py-14 text-cream">
                <p className="eyebrow mb-4 text-gold">Interior Vision</p>
                <h2 className="font-display text-4xl leading-[1.05] md:text-6xl">
                  Spaces that feel
                  <em className="not-italic text-gold"> effortless</em>,
                  <br />
                  and look unforgettable.
                </h2>
                <p className="mt-5 max-w-xl text-sm md:text-base text-cream/85">
                  A cinematic glimpse into our design language before you explore the selected project collection.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
