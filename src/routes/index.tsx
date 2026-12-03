import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Palette,
  Headphones,
  FolderOpen,
  ShieldCheck,
  MessagesSquare,
  Lightbulb,
  ListChecks,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ContactBand,
  Eyebrow,
  PortraitPlaceholder,
  Reveal,
  ServiceCards,
  TextLink,
} from "@/components/portfolio";
import { brandName, pageHead, profile } from "@/lib/portfolio";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Creative & Digital Freelance Support",
      "Meet FSS Team, your freelance partner for virtual assistance, creative services, social media, customer support and administrative work.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          alternateName: profile.name,
          description: "Creative, digital, administrative, and customer support services.",
          name: brandName,
          knowsAbout: [
            "Virtual Assistance",
            "Social Media Management",
            "Graphic Design",
            "Video Editing",
            "Content Moderation",
            "Customer Support",
            "Cold Calling",
            "Data Entry",
            "Administrative Support",
          ],
        }),
      },
    ],
  }),
  component: Home,
});
const strengths = [
  {
    icon: ShieldCheck,
    title: "Reliability you can count on",
    text: "Clear commitments, careful follow-through, and respect for your time.",
  },
  {
    icon: MessagesSquare,
    title: "Communication that’s clear",
    text: "Thoughtful updates and open conversations, so we stay on the same page.",
  },
  {
    icon: Lightbulb,
    title: "A creative, adaptable mindset",
    text: "Fresh thinking and a flexible approach to your business and its needs.",
  },
  {
    icon: ListChecks,
    title: "Care in the little details",
    text: "Organized work and careful checks, from the first brief to the final delivery.",
  },
];
function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src="/workspace-fallback.svg"
          alt="Bright creative workspace with a laptop, plant and neatly organized desk"
          fetchPriority="high"
          width={1800}
          height={1200}
        />
        <div className="hero-content site-width">
          <div className="hero-copy">
            <Eyebrow>FREELANCE SUPPORT SERVICES · CREATIVE & DIGITAL SUPPORT</Eyebrow>
            <h1>
              Thoughtful work.
              <br />
              <em>Reliable support.</em>
            </h1>
            <p className="hero-description">
              FSS Team helps businesses move forward with creative, digital, and administrative
              support—so you can focus on what you do best.
            </p>
            <div className="hero-actions">
              <Button asChild variant="secondary" size="lg">
                <Link to="/contact">
                  Work With Us <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">
                  View Our Services <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <div className="hero-identity">
              <div className="mini-monogram" aria-label="FSS Team brand mark">
                FSS
              </div>
              <div>
                <strong>FSS Team</strong>
                <small>Freelance Support Services</small>
              </div>
            </div>
          </div>
        </div>
        <span className="hero-caption">A little creativity. A lot of capability.</span>
      </section>
      <div className="expertise-strip">
        <div className="site-width expertise-inner">
          <span>A VERSATILE TEAM. SUPPORT THAT MOVES WITH YOU.</span>
          <div className="expertise-items">
            <span>
              <BriefcaseBusiness size={18} strokeWidth={1.4} />
              Virtual Assistance
            </span>
            <span>
              <Palette size={18} strokeWidth={1.4} />
              Creative Services
            </span>
            <span>
              <Headphones size={18} strokeWidth={1.4} />
              Customer Support
            </span>
            <span>
              <FolderOpen size={18} strokeWidth={1.4} />
              Administrative Support
            </span>
          </div>
        </div>
      </div>
      <section className="section site-width">
        <Reveal>
          <div className="section-heading">
            <div>
              <Eyebrow>HOW WE CAN HELP</Eyebrow>
              <h2>
                More support.
                <br />
                <em>More room to grow.</em>
              </h2>
            </div>
            <p>
              From the everyday essentials to the creative details, get the support your business
              needs to keep moving.
            </p>
          </div>
        </Reveal>
        <ServiceCards featured />
        <div className="section-end">
          <TextLink>Explore All 9 Services</TextLink>
        </div>
      </section>
      <section className="about-band">
        <div className="site-width about-layout">
          <Reveal>
            <PortraitPlaceholder />
          </Reveal>
          <Reveal className="about-copy">
            <Eyebrow>THE TEAM BEHIND THE PROCESS</Eyebrow>
            <h2>
              Meet the FSS Team.
              <br />
              <em>Your work, in thoughtful hands.</em>
            </h2>
            <p>
              We bring a versatile approach to freelance work, combining creative thinking with
              organized, practical support.
            </p>
            <p>
              Whether it’s a content calendar, a customer conversation, or the details that keep
              your day running smoothly, we approach each task with care and clear communication.
            </p>
            <TextLink to="/about">Meet the Team</TextLink>
          </Reveal>
        </div>
      </section>
      <section className="section site-width">
        <Reveal>
          <div className="section-heading">
            <div>
              <Eyebrow>THE WAY WE WORK</Eyebrow>
              <h2>
                Good work. <em>Better together.</em>
              </h2>
            </div>
            <TextLink to="/how-i-work">See Our Process</TextLink>
          </div>
          <div className="strength-grid">
            {strengths.map((s) => (
              <div className="strength" key={s.title}>
                <s.icon size={25} strokeWidth={1.3} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <ContactBand />
    </>
  );
}
