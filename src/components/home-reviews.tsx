import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Sandip Rothe",
    text: "This hospital is located on Muktewadi Medankarwadi Road.All the doctors and nurses in this hospital take very good care of the patients and there is continuous cleanliness. I was admitted there for eight days and they served me very well.",
  },
  {
    name: "Shaurya Dighe",
    text: "Very good hospital with experienced doctors and supportive team.",
  },
  {
    name: "Anonymous reviewer",
    text: "Excellent treatment and caring staff. Highly recommended Care Speciality Hospital.",
  },
  {
    name: "KASHISH PANDIT",
    text: "Very good hospital ..all staff are caring and nice management....my child get recover very fastly.....thanking you Dr Sachin kshirsagar and Team",
  },
  {
    name: "Tirupati Totewad",
    text: `The services were good and the staff and doctors were excellent in all ways."
."Very well done!!!"
"The hospital is clean and well-presented."
."The staff were helpful`,
  },
  {
    name: "RAVIKUMAR MANE",
    text: "Hospital is good hospital staff is good behaviour dr sachin kshirsagar is Good perosn",
  },
  {
    name: "Sandip Rathod",
    text: "Care speciality hospital as wall management wall staff and Dr Sachin ksrisager good Dr\nHospital is clean and clear",
  },
  {
    name: "Rahul Patil",
    text: "Verry good & care patient well & immediate feed back to any problem.",
  },
] as const;

export function HomeReviews() {
  const [paused, setPaused] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const firstReview = useRef<HTMLDivElement>(null);
  const repeatedReview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = viewport.current;
    const first = firstReview.current;
    const repeated = repeatedReview.current;
    if (!container || !first || !repeated || paused) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let position = container.scrollLeft;
    let loopWidth = repeated.offsetLeft - first.offsetLeft;
    let visible = false;

    function advance(time: number) {
      if (container && loopWidth > 0) {
        const current = container.scrollLeft;
        if (Math.abs(current - position) > 1) position = current;
        const elapsed = lastTime ? Math.min(time - lastTime, 32) : 0;
        position = (position + elapsed * 0.035) % loopWidth;
        container.scrollLeft = position;
      }

      lastTime = time;
      frame = window.requestAnimationFrame(advance);
    }

    function updateAnimation() {
      window.cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !reducedMotion.matches) frame = window.requestAnimationFrame(advance);
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      updateAnimation();
    });
    const resize = new ResizeObserver(() => {
      loopWidth = repeated.offsetLeft - first.offsetLeft;
    });
    intersection.observe(container);
    resize.observe(container);
    reducedMotion.addEventListener("change", updateAnimation);
    return () => {
      window.cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      reducedMotion.removeEventListener("change", updateAnimation);
    };
  }, [paused]);

  function moveReview(direction: -1 | 1) {
    const container = viewport.current;
    const first = firstReview.current;
    const repeated = repeatedReview.current;
    if (!container || !first || !repeated) return;

    const loopWidth = repeated.offsetLeft - first.offsetLeft;
    if (loopWidth <= 0) return;
    const step = loopWidth / reviews.length;
    container.scrollLeft = (container.scrollLeft + direction * step + loopWidth) % loopWidth;
  }
  return (
    <section className="border-t border-border bg-secondary/60">
      <div className="page-wrap section-space">
        <h2 id="patient-reviews" className="section-title mb-6">
          What patients say
        </h2>
        <div
          ref={viewport}
          role="region"
          aria-labelledby="patient-reviews"
          className="overflow-x-auto [scrollbar-width:none]"
        >
          <div className="relative flex w-full items-stretch">
            {[...reviews, ...reviews].map(({ name, text }, index) => (
              <div
                key={index}
                ref={
                  index === 0 ? firstReview : index === reviews.length ? repeatedReview : undefined
                }
                aria-hidden={index >= reviews.length}
                className="flex min-w-0 shrink-0 basis-full pr-4 sm:basis-1/2 lg:basis-1/3"
              >
                <figure className="flex w-full flex-col rounded-2xl border border-border bg-white p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span role="img" aria-label="5 out of 5 stars" className="flex gap-1">
                      {Array.from({ length: 5 }, (_, star) => (
                        <Star
                          key={star}
                          aria-hidden="true"
                          className="size-4 fill-current text-amber-600"
                        />
                      ))}
                    </span>
                    <Quote aria-hidden="true" className="size-7 text-primary/30" />
                  </div>
                  <blockquote className="flex-1 whitespace-pre-line text-sm leading-7 text-foreground">
                    {text}
                  </blockquote>
                  <figcaption className="mt-5 border-t border-border pt-4 text-sm">
                    <span className="block font-bold">{name}</span>
                    <span className="text-muted-foreground">Google review</span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-10 rounded-full motion-reduce:hidden"
            aria-label={paused ? "Resume automatic review slides" : "Pause automatic review slides"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-10 rounded-full"
            aria-label="Previous review"
            onClick={() => moveReview(-1)}
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-10 rounded-full"
            aria-label="Next review"
            onClick={() => moveReview(1)}
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
