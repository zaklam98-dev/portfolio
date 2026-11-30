import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import CaseStudyHero from "@/components/work/CaseStudyHero";
import PhaseSectionHeader from "@/components/work/PhaseSectionHeader";
import IconCard from "@/components/work/IconCard";
import ProjectGrid from "@/components/work/ProjectGrid";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { selectedWork } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Echo Archive — An Ny Lam",
};

const navItems = [
  { label: "Research", href: "#research" },
  { label: "Solution", href: "#solution" },
  { label: "Experience Walkthrough", href: "#experience-walkthrough" },
  { label: "Reflection", href: "#reflection" },
];

const metaRows = [
  { label: "Project", value: ["Digital Experience Design Studio • UTS"] },
  { label: "Duration", value: ["8 Weeks"] },
  { label: "Team", value: ["5 Designers"] },
  { label: "Deliverables", value: ["Research", "Interaction Design", "Concept Development"] },
];

const fourInsights = [
  {
    title: "Music As Emotional Regulation",
    description:
      "Participants intentionally used music to reduce anxiety, regain calm and navigate overwhelming emotions throughout pregnancy.",
  },
  {
    title: "Music As A Cultural Connection",
    description:
      "For migrant mothers, familiar songs and native languages created a powerful sense of home, preserving cultural identity while connecting with their unborn child.",
  },
  {
    title: "The Baby Is Already Listening",
    description:
      "Fetuses can respond to their mother's voice, while newborns show recognition of familiar voices and stories heard during pregnancy.",
  },
  {
    title: "Objects Carry Memory Across Generations",
    description:
      "Heirlooms help sustain family relationships and shared heritage. Digital archives can complement these physical keepsakes, allowing memories to remain accessible over time.",
  },
];

const processStages = [
  {
    title: "Discover",
    description:
      "We examined the emotional transition to motherhood through academic literature and existing pregnancy-related products, identifying gaps in how current technologies support emotional experiences.",
  },
  {
    title: "Define",
    description:
      "We reframed pregnancy beyond physical development and milestones, focusing on the emotional experience of becoming a mother and the importance of personal meaning-making.",
  },
  {
    title: "Develop",
    description:
      "We explored how a mobile application and a tactile companion could work together. Through concept development and interaction exploration, we brought voice, music and touch into one connected experience.",
  },
  {
    title: "Deliver",
    description:
      "We refined the concept through an interactive app prototype and a physical Companion Stone mockup. We also considered the relationship between technology, personal agency, liminality and ethical responsibility.",
  },
];

const designedInteractions = [
  { gesture: "Single tap", interaction: "Archive the current song" },
  { gesture: "Double tap", interaction: "Open a voice note" },
  { gesture: "Press and hold", interaction: "Activate Breathe mode" },
];

const walkthroughSteps = [
  {
    number: 2,
    title: "Preserve the context",
    description:
      "Every memory is captured together with the music, mood and pregnancy stage that gave it meaning.",
    src: "/images/work/echo-archive/step-2-preserve-context.png",
    width: 558,
    height: 466,
    alt: "Recording a voice note, tagged with feeling \"relentless\" alongside a mood check-in",
    reverse: false,
  },
  {
    number: 3,
    title: "See the journey unfold",
    description:
      "Emotional moments accumulate into a living timeline that evolves throughout pregnancy.",
    src: "/images/work/echo-archive/step-3-journey-unfold.png",
    width: 558,
    height: 536,
    alt: "Your Timeline screen showing a T2 Wrapped insights card and a May 2026 calendar of logged moments",
    reverse: true,
  },
  {
    number: 4,
    title: "Maintain connection",
    description:
      "The archive offers a way to maintain connections with loved ones across physical distance through familiar voices, songs and personal recordings.",
    src: "/images/work/echo-archive/step-4-maintain-connection.png",
    width: 558,
    height: 497,
    alt: "Archive screen showing voice notes saved under Mom, including \"Good morning, little one\" and \"Nani's chai recipe\"",
    reverse: true,
  },
  {
    number: 5,
    title: "Reflect on emotional changes",
    description:
      "Echo Archive surfaces patterns across pregnancy, helping mothers recognise how they have changed over time.",
    src: "/images/work/echo-archive/step-5-reflect-growth.png",
    width: 558,
    height: 505,
    alt: "Echo T2 Insights card reading \"Restless → Grounding, the shift Echo noticed\"",
    reverse: true,
  },
];

const careCards = [
  {
    title: "Privacy & Control",
    description:
      "Personal recordings require secure storage, transparent data handling and user-controlled access. Users should decide what they record, who can access it and what they share.",
  },
  {
    title: "Emotional Agency",
    description:
      "Recording, reflecting and sharing remain voluntary. The experience should never create pressure to document pregnancy or present a particular version of motherhood.",
  },
  {
    title: "Emotional Safety",
    description:
      "Pregnancy can involve uncertainty, grief and ambivalence. Not every moment needs to be positive, and no emotional state should be treated as incorrect. Users should have control over when and how they revisit memories.",
  },
  {
    title: "Cultural Respect",
    description:
      "Sound and inheritance are personal. A lullaby, language or family tradition that carries meaning for one person may be different for another. The experience should allow people to define what is meaningful to them.",
  },
];

const recognitionPhotos = [
  {
    src: "/images/work/echo-archive/recognition-presentation.png",
    alt: "Presenting Echo Archive to the UTS studio cohort",
  },
  {
    src: "/images/work/echo-archive/recognition-trophy.png",
    alt: "The team holding the OzCHI 2026 Student Design Award trophy beside the Echo Archive poster",
  },
  {
    src: "/images/work/echo-archive/recognition-poster.png",
    alt: "Close-up of the OzCHI 2026 Student Design Award trophy against the Echo Archive research poster",
  },
];

const nextProjects = selectedWork
  .filter((project) => project.href !== "/work/echo-archive")
  .map((project) => ({ ...project, number: undefined }));

export default function EchoArchivePage() {
  return (
    <>
      <CaseStudyHero
        image="/images/work/echo-archive/hero.png"
        imageWidth={1728}
        imageHeight={780}
        imageAlt="A phone showing the Echo Archive playlist screen and another showing Sarah's mood check-in, staged beside the cream ceramic Companion Stone on linen with dried flowers"
        title="Echo Archive"
        subtitle="A sonic companion for the liminal space of pregnancy."
        badge="🏆 Winner - OzCHI 2026 Student Design Competition"
        meta={metaRows}
        navItems={navItems}
      />

      <section id="research" className="container-work py-16 md:py-20">
        <Reveal variant="paragraph">
          <Eyebrow variant="muted">Overview</Eyebrow>
        </Reveal>
        <Reveal variant="paragraph" delay={100} className="mt-6">
          <div className="space-y-5 text-lg leading-relaxed text-body">
            <blockquote className="border-l-2 border-ink/30 pl-6 text-2xl leading-snug text-ink md:text-3xl">
              &quot;Pregnancy apps track the baby&apos;s development. But who
              supports the mother&apos;s journey?&quot;
            </blockquote>
            <p>
              Pregnancy is often documented through physical milestones:
              appointments, scans, health updates and weekly baby
              development. Yet becoming a mother is also an emotional
              transition, shaped by uncertainty, changing relationships and
              an evolving sense of identity.
            </p>
            <p>We saw an opportunity to explore this overlooked experience through interaction design.</p>
            <p>
              Our response was Echo Archive:{" "}
              <span className="font-bold text-ink">
                a mobile application paired with a tactile object called the
                Companion Stone.
              </span>{" "}
              Through voice, music and touch, it creates a space for
              expectant mothers to capture meaningful moments, revisit their
              changing experiences and preserve personal memories for the
              future.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 md:mt-20">
          <Reveal variant="heading">
            <PhaseSectionHeader
              eyebrow="01 - The Liminal Moment"
              title="Between who I am and who I am becoming."
              titleClassName="text-[1.8rem] md:text-[2.4rem]"
            />
          </Reveal>
          <Reveal variant="paragraph" delay={100} className="mt-6">
            <div className="space-y-4 text-lg leading-relaxed text-body">
              <p>
                Pregnancy represents a significant life transition. Someone
                may be holding on to familiar parts of their identity while
                beginning to imagine who they might become. This transitional
                state is known as{" "}
                <span className="font-bold text-ink">
                  liminality: a space between one stage of life and another,
                  where familiar structures are changing and the future is
                  not yet clear.
                </span>
              </p>
              <p>
                While pregnancy technologies offer extensive support for
                physical development and health milestones, the emotional
                experience of becoming a mother remains less visible. We
                wanted to explore how technology could support this
                in-between experience, without trying to measure, manage or
                resolve every emotion.
              </p>
            </div>
          </Reveal>

          <div className="mt-12">
            <Reveal variant="paragraph">
              <Eyebrow variant="muted">Research Question</Eyebrow>
            </Reveal>
            <Reveal variant="paragraph" delay={100} className="mt-4">
              <blockquote className="border-l-2 border-ink/30 pl-6 text-2xl leading-snug text-ink md:text-3xl">
                How might technology support emotional reflection and
                meaning-making during the liminal transition to motherhood?
              </blockquote>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <Reveal variant="heading">
            <PhaseSectionHeader
              eyebrow="02 - Research & Discovery"
              title="Looking beyond physical milestones."
              titleClassName="text-[1.8rem] md:text-[2.4rem]"
            />
          </Reveal>
          <Reveal variant="paragraph" delay={100} className="mt-6">
            <div className="space-y-4 text-lg leading-relaxed text-body">
              <p>
                We began with desk research to understand the emotional
                transition to motherhood, the role of sound during pregnancy
                and the ways existing technologies support expectant
                mothers.
              </p>
              <p>Our research involved:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Reviewing more than 30 academic papers.</li>
                <li>Analysing 12 papers in depth.</li>
                <li>Exploring nine existing pregnancy-related products.</li>
              </ul>
              <p>
                We explored literature around pregnancy and identity
                transition, emotional wellbeing, maternal–fetal connection,
                music and prenatal sound, and existing digital experiences.
              </p>
            </div>
          </Reveal>

          <div className="mt-12">
            <Reveal variant="paragraph">
              <Eyebrow variant="muted">Four Insights Shaped Our Direction</Eyebrow>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-body">
                <p>We focused on understanding the everyday emotional experiences of expectant mothers.</p>
                <p>Through interviews and synthesis, five themes consistently emerged.</p>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {fourInsights.map((card, index) => (
                <Reveal key={card.title} variant="card" index={index}>
                  <IconCard title={card.title}>
                    <p>{card.description}</p>
                  </IconCard>
                </Reveal>
              ))}
            </div>

            <Reveal variant="paragraph" delay={150} className="mt-8">
              <div className="space-y-4 text-lg leading-relaxed text-body">
                <p>
                  <span className="font-bold text-ink">Sound became a central part of our exploration.</span>{" "}
                  A familiar voice, a song or a lullaby can carry personal
                  memories, cultural identity and emotional meaning. We also
                  considered how a physical object could give these memories
                  a tangible presence.
                </p>
                <p>This led us to explore a hybrid experience that brings together sound, reflection and touch.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="solution" className="container-work pb-16 md:pb-20">
        <Reveal variant="heading">
          <PhaseSectionHeader
            eyebrow="03 - Design Process"
            title="From understanding the liminal experience to exploring a tangible response."
            titleClassName="text-[1.8rem] md:text-[2.4rem]"
          />
        </Reveal>
        <Reveal variant="paragraph" delay={100} className="mt-6">
          <p className="text-lg leading-relaxed text-body">
            We followed four stages to translate our research into a design
            concept.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processStages.map((stage, index) => (
            <Reveal key={stage.title} variant="card" index={index}>
              <IconCard title={stage.title}>
                <p>{stage.description}</p>
              </IconCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 md:mt-20">
          <Reveal variant="heading">
            <PhaseSectionHeader
              eyebrow="04 - Introducing Echo Archive"
              title="A personal archive of moments, memories and connections."
              titleClassName="text-[1.8rem] md:text-[2.4rem]"
            />
          </Reveal>

          <Reveal variant="image" delay={100} className="mt-10">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/work/echo-archive/intro-mockup.png"
                width={1632}
                height={1038}
                alt="A phone showing Sarah's mood check-in with the Companion Stone connected, staged beside the stone itself on linen with dried flowers"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-20">
          <Reveal variant="heading">
            <PhaseSectionHeader
              eyebrow="05 - The Companion Stone"
              title="A physical connection to something deeply personal."
              titleClassName="text-[1.8rem] md:text-[2.4rem]"
            />
          </Reveal>
          <Reveal variant="paragraph" delay={100} className="mt-6">
            <div className="space-y-4 text-lg leading-relaxed text-body">
              <p>
                Inspired by the traditional worry stone, the Companion Stone
                is a tactile object designed to be held and carried during
                emotionally significant moments.
              </p>
              <p>
                We wanted to create an alternative to screen-based
                interaction, particularly when looking at a phone might feel
                overwhelming. Its simple touch interactions are designed to
                connect the physical object with the digital archive.
              </p>
            </div>
          </Reveal>

          <Reveal variant="image" delay={150} className="mt-8">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/work/echo-archive/companion-stone.png"
                width={960}
                height={552}
                alt="Annotated Companion Stone: integrated cord loop, BLE chip, thumb groove and gold LED ring on the left; single tap to archive a song, double tap to open a voice note, built-in mic and NFC chip for keepsake handoff on the right. 40 x 32mm, ~14g, matte cream ceramic, no display — designed to age with the mother, developing a personal patina over nine months"
                className="h-auto w-full"
              />
            </div>
          </Reveal>

          <div className="mt-12 overflow-x-auto">
            <Reveal variant="paragraph">
              <Eyebrow variant="muted">Designed Interactions</Eyebrow>
            </Reveal>
            <Reveal variant="paragraph" delay={100} className="mt-6">
              <div className="grid min-w-[480px] grid-cols-2 gap-x-8 border-t border-border">
                <p className="pt-4 pb-2 text-lg font-bold text-ink">Gesture</p>
                <p className="pt-4 pb-2 text-lg font-bold text-ink">Intended interaction</p>
                {designedInteractions.map((row) => (
                  <Fragment key={row.gesture}>
                    <p className="border-t border-border py-4 text-body">{row.gesture}</p>
                    <p className="border-t border-border py-4 text-body">{row.interaction}</p>
                  </Fragment>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="experience-walkthrough" className="container-work pb-16 md:pb-20">
        <Reveal variant="heading">
          <h2 className="font-heading text-[1.8rem] font-extrabold text-ink md:text-[2.4rem]">
            Experience Walkthrough
          </h2>
        </Reveal>
        <Reveal variant="paragraph" delay={100} className="mt-6">
          <div className="space-y-4 text-lg leading-relaxed text-body">
            <p>
              To bring the experience to life, we used Claude-assisted
              coding to develop an interactive app prototype. This allowed
              us to explore the proposed interactions beyond static screens
              and demonstrate how the experience could work as a connected
              journey.
            </p>
            <p>
              <span className="font-bold text-ink">View the prototype here:</span>{" "}
              <a
                href="https://echo-archive-jet.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal underline-offset-4 hover:underline"
              >
                https://echo-archive-jet.vercel.app/
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal variant="image" delay={150} className="mt-8">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/work/echo-archive/step-1-capture.png"
              width={1152}
              height={465}
              alt="Capture a moment: tap the Companion Stone to instantly begin recording, removing friction during emotionally significant moments"
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        {[walkthroughSteps.slice(0, 2), walkthroughSteps.slice(2, 4)].map((pair, pairIndex) => (
          <div
            key={pair[0].src}
            className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            {pair.map((step, stepIndex) => (
              <Reveal key={step.src} variant="card" index={pairIndex * 2 + stepIndex}>
                <div
                  className={`flex h-full flex-col gap-6 rounded-xl2 border border-border p-8 sm:flex-row sm:items-center ${
                    step.reverse ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-lg sm:w-2/5 sm:shrink-0">
                    <Image
                      src={step.src}
                      width={step.width}
                      height={step.height}
                      alt={step.alt}
                      className="h-auto w-full"
                    />
                  </div>
                  <div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDE4FB] font-heading text-base font-bold text-[#6D46C9]">
                      {step.number}
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-body">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ))}

        <Reveal variant="image" delay={150} className="mt-6">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/work/echo-archive/keepsake-banner.png"
              width={1152}
              height={327}
              alt="A keepsake for the future: when the time feels right, mothers can choose which memories to preserve and share — their child could one day revisit familiar voices, songs and moments from before they were born. The archive becomes more than a record of pregnancy; it becomes a way to carry personal stories and connections across generations."
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <div className="mt-16 md:mt-20">
          <Reveal variant="heading">
            <PhaseSectionHeader
              eyebrow="06 - Designing With Care"
              title="When technology holds personal memories, design carries responsibility."
              titleClassName="text-[1.8rem] md:text-[2.4rem]"
            />
          </Reveal>
          <Reveal variant="paragraph" delay={100} className="mt-6">
            <p className="text-lg leading-relaxed text-body">
              Echo Archive explores intimate emotional experiences, so
              ethical considerations were central to the concept.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {careCards.map((card, index) => (
              <Reveal key={card.title} variant="card" index={index}>
                <IconCard title={card.title}>
                  <p>{card.description}</p>
                </IconCard>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <Reveal variant="heading">
            <h3 className="font-heading text-[1.8rem] font-extrabold text-ink md:text-[2.4rem]">
              Recognition
            </h3>
          </Reveal>
          <Reveal variant="paragraph" delay={100} className="mt-6">
            <p className="text-lg leading-relaxed text-body">
              The project originated in our UTS Digital Experience Design
              Studio, where we also conducted 10 semi-structured interviews
              as part of the earlier coursework research. The OzCHI
              submission was subsequently developed around desk research and
              further concept refinement.
            </p>
          </Reveal>

          <Reveal variant="image" delay={150} className="mt-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {recognitionPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="relative h-64 overflow-hidden rounded-xl sm:h-72 md:h-96"
                >
                  <Image
                    src={photo.src}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    alt={photo.alt}
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal variant="paragraph" delay={200} className="mt-8">
            <div className="space-y-4 text-lg leading-relaxed text-body">
              <p>Our team was awarded first place for Echo Archive at OzCHI 2026 Student Design Competition.</p>
              <p>
                This recognition was a meaningful milestone for our team and
                an opportunity to share our work with the wider HCI
                community.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="reflection" className="container-work pb-16 md:pb-20">
        <Reveal variant="heading">
          <h2 className="font-heading text-[1.8rem] font-extrabold text-ink md:text-[2.4rem]">
            Reflection
          </h2>
        </Reveal>
        <Reveal variant="paragraph" delay={100} className="mt-6">
          <div className="space-y-4 text-lg leading-relaxed text-body">
            <p>
              One of my biggest takeaways was learning that not every design
              challenge is about reducing friction or making an experience
              more efficient. Sometimes, the role of design is to{" "}
              <span className="font-bold text-ink">
                create space for emotion, reflection and meaning without
                imposing expectations on the people using it.
              </span>
            </p>
            <p>
              I also gained a deeper appreciation for the relationship
              between digital and physical interactions.{" "}
              <span className="font-bold text-ink">
                Exploring the Companion Stone pushed us to think beyond the
                screen and consider how a tangible object could carry
                meaning over time.
              </span>
            </p>
            <p>
              Building an interactive prototype with Claude-assisted coding
              and creating a 3D-printed Stone mockup also gave me an
              opportunity to explore how emerging tools can help translate
              design concepts into more tangible experiences.
            </p>
            <p>
              Most importantly, the project reinforced the responsibility
              that comes with designing for sensitive human experiences.{" "}
              <span className="font-bold text-ink">
                Privacy, emotional agency, cultural differences and
                accessibility need to shape the experience from the
                beginning, not be added as an afterthought.
              </span>
            </p>
          </div>
        </Reveal>

        <div className="mt-16 md:mt-20">
          <Reveal variant="paragraph">
            <Eyebrow variant="muted">Next Projects</Eyebrow>
          </Reveal>
          <div className="mt-8">
            <ProjectGrid projects={nextProjects} columns={3} size="small" />
          </div>
        </div>
      </section>
    </>
  );
}
