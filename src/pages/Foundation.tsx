import { type FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { createFoundationSignupPayload } from "@/lib/foundationSignup";
import classroom from "@/assets/foundation-classroom.jpg";

const work = [
  {
    number: "01",
    title: "Offline-First Textbooks",
    description:
      "Illustrated, easy-to-follow textbooks that break down foundational computing, logic, hardware, and modern technology concepts on paper.",
  },
  {
    number: "02",
    title: "Hands-On Workbooks",
    description:
      "Structured, write-in workbooks modeled after classic school exercise books—giving children practical exercises they can work through and keep.",
  },
  {
    number: "03",
    title: "Built for Underserved Classrooms",
    description:
      "Designed specifically for schools in rural areas like Benue State, allowing teachers and students to engage with technology education using tools they already know how to use: books and pencils.",
  },
];

const Foundation = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "CoppahandGold Foundation — Printed Technology Education";
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute(
      "content",
      "Printed technology textbooks and hands-on workbooks for children in classrooms without reliable internet, electricity, or computers.",
    );
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke("waitlist-submit", {
        body: createFoundationSignupPayload(email),
      });

      if (error || (data && data.success === false)) {
        throw new Error((data && data.error) || error?.message || "Something went wrong");
      }

      setSubmitted(true);
      setEmail("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative">
      <Navigation />

      <section className="px-6 pb-12 pt-36 sm:px-8 md:px-20 md:pb-16 md:pt-48">
        <div className="mx-auto max-w-[1320px]">
          <div className="label-teal mb-7">COPPAHANDGOLD FOUNDATION</div>
          <h1 className="serif mb-8 max-w-5xl text-5xl leading-[0.98] sm:text-6xl md:text-7xl">
            Closing the global tech divide, one printed page at a time.
          </h1>
          <p className="muted-text max-w-4xl text-base leading-8 md:text-lg md:leading-9">
            A child in rural Benue deserves the same foundational tech education as a child in Singapore. We are creating printed textbooks and hands-on workbooks that teach modern technology concepts—without needing internet, electricity, or computers.
          </p>
        </div>
      </section>

      <figure className="aspect-[1.12/1] w-full overflow-hidden border-y border-border/60 sm:aspect-[1.7/1] md:aspect-[2.1/1]">
        <img
          src={classroom}
          alt="Children learning from printed books in a sunlit classroom with their teacher."
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </figure>

      <section className="border-b border-border/60 px-6 py-24 sm:px-8 md:px-20 md:py-36">
        <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div>
            <div className="label-teal mb-7">WHY WE ARE BUILDING THIS</div>
            <h2 className="serif max-w-xl text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
              Tech education shouldn&apos;t require broadband.
            </h2>
          </div>
          <p className="muted-text max-w-2xl self-end text-base leading-8 md:text-lg md:leading-9">
            Around the world, children are learning how technology and artificial intelligence work from an early age. Meanwhile, millions of children in rural Nigeria attend schools without reliable electricity, internet access, or computers. If tech literacy depends on hardware and connectivity, rural students will be left behind before they even finish primary school.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-8 md:px-20 md:py-36">
        <div className="mx-auto max-w-[1320px]">
          <div className="label-teal mb-7">WHAT WE DO</div>
          <h2 className="serif mb-12 max-w-3xl text-4xl leading-[1.08] sm:text-5xl md:mb-16 md:text-6xl">
            Printed tech textbooks &amp; workbooks.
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
        <div className="mx-auto grid max-w-[1320px] gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-24">
          <div>
            <div className="label-teal mb-7">OUR CONNECTION TO COPPAHANDGOLD</div>
            <p className="serif max-w-3xl text-3xl leading-[1.28] sm:text-4xl md:text-5xl">
              CoppahandGold Foundation is the social impact arm of CoppahandGold. Built at the intersection of wellness and legacy, our foundation extends our commitment to community by investing in foundational education for the next generation.
            </p>
          </div>

          <div className="flex flex-col justify-center border-t border-border/70 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="muted-text text-sm leading-7 md:text-base">
              For inquiries or to follow our progress, reach us at{" "}
              <a className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary" href="mailto:foundation@coppahandgold.org">
                foundation@coppahandgold.org
              </a>
            </p>

            <div className="mt-12 border-t border-border/70 pt-8">
              <p className="serif mb-6 text-2xl leading-snug sm:text-3xl">
                Get updates as we launch our first print edition.
              </p>
              {submitted ? (
                <p className="muted-text border-b border-border/70 py-3 text-sm" role="status" aria-live="polite">
                  Thank you. You&apos;re on the Foundation updates list.
                </p>
              ) : (
                <form className="flex flex-col gap-4 sm:flex-row sm:items-end" onSubmit={handleSubmit}>
                  <label className="sr-only" htmlFor="foundation-email">Email address</label>
                  <input
                    id="foundation-email"
                    className="input-dark"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="btn-teal-filled h-auto shrink-0 rounded-none px-6 py-3 text-[0.68rem] font-normal disabled:opacity-60"
                  >
                    {submitting ? "Submitting…" : "Sign up"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer hideCalendar />
    </main>
  );
};

export default Foundation;