import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const work = [
  {
    number: "01",
    title: "Structured Tech Textbooks",
    description:
      "Illustrated, rigorous textbooks covering foundational computing, logic, systems, and modern technology, engineered for offline study.",
  },
  {
    number: "02",
    title: "Practical Workbooks",
    description:
      "Write-in exercise books designed for active problem-solving, allowing students to practice, retain, and own their work.",
  },
  {
    number: "03",
    title: "Built for LMIC Classrooms",
    description:
      "Tailored for schools across Nigeria, Africa, and comparable LMIC contexts, enabling teachers and students to engage with modern tech using books and pencils.",
  },
];

const Foundation = () => {
  useEffect(() => {
    document.title = "CoppahandGold Foundation — Impact";
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute(
      "content",
      "Foundational technology education for children across Nigeria, Africa, and low- and middle-income contexts.",
    );
  }, []);

  return (
    <main className="relative">
      <Navigation />

      <section className="px-6 pb-24 pt-36 sm:px-8 md:px-20 md:pb-32 md:pt-48">
        <div className="mx-auto max-w-[1320px]">
          <div className="label-teal mb-7">COPPAHANDGOLD FOUNDATION</div>
          <h1 className="serif mb-8 max-w-5xl text-5xl leading-[0.98] sm:text-6xl md:text-7xl">
            Closing the global tech divide, one printed page at a time.
          </h1>
          <p className="muted-text max-w-4xl text-base leading-8 md:text-lg md:leading-9">
            Foundational technology education for children across Nigeria, Africa, and low- and middle-income contexts. We publish structured textbooks and workbooks that bring computing and modern tech literacy into classrooms without broadband, stable power, or hardware.
          </p>
        </div>
      </section>

      <section className="border-b border-border/60 px-6 py-24 sm:px-8 md:px-20 md:py-36">
        <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div>
            <div className="label-teal mb-7">THE APPROACH</div>
            <h2 className="serif max-w-xl text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
              Practical tech literacy, independent of broadband.
            </h2>
          </div>
          <p className="muted-text max-w-2xl self-end text-base leading-8 md:text-lg md:leading-9">
            While students in advanced economies build fluency in computing and artificial intelligence from an early age, millions of classrooms across Nigeria, Africa, and other LMICs still operate without reliable broadband, stable power, or hardware. Rather than waiting years for better infrastructure, we translate complex technological concepts into structured print curricula that put real capability directly into students&apos; hands today.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-8 md:px-20 md:py-36">
        <div className="mx-auto max-w-[1320px]">
          <div className="label-teal mb-7">WHAT WE DO</div>
          <h2 className="serif mb-12 max-w-3xl text-4xl leading-[1.08] sm:text-5xl md:mb-16 md:text-6xl">
            Printed tech textbooks and workbooks.
          </h2>
          <div className="grid border-t border-border/70 md:grid-cols-3">
            {work.map((item) => (
              <article
                key={item.number}
                className="border-b border-border/70 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <div className="label-teal mb-7">{item.number} /</div>
                <h3 className="serif mb-5 text-2xl leading-tight md:text-3xl">{item.title}</h3>
                <p className="muted-text text-sm leading-7 md:text-base md:leading-8">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 px-6 py-24 sm:px-8 md:px-20 md:py-36">
        <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-24">
          <div>
            <div className="label-teal mb-7">COPPAHANDGOLD ECOSYSTEM</div>
            <p className="muted-text max-w-3xl text-sm leading-7 md:text-base md:leading-8">
              CoppahandGold Foundation is the social impact arm of CoppahandGold. Built at the intersection of wellness and legacy, the foundation extends our commitment to community by investing in foundational education for the next generation.
            </p>
          </div>

          <div className="border-t border-border/70 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="muted-text text-sm leading-7 md:text-base md:leading-8">
              For inquiries or institutional correspondence, write to{" "}
              <a className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary" href="mailto:foundation@coppahandgold.org">
                foundation@coppahandgold.org
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer hideCalendar />
    </main>
  );
};

export default Foundation;