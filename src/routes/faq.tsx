import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ContactBand, PageIntro, TextLink } from "@/components/portfolio";
import { pageHead, faqs } from "@/lib/portfolio";
export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageHead(
      "Frequently Asked Questions",
      "Answers about FSS Team’s freelance services, availability, project timelines, communication, revisions, and payment arrangements.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }),
      },
    ],
  }),
  component: FAQ,
});
function FAQ() {
  return (
    <>
      <PageIntro
        label="A FEW THINGS YOU MIGHT BE WONDERING"
        title="Clear answers. A confident start."
        text="A little clarity goes a long way. Find answers to common questions about working together."
      />
      <section className="page-content site-width faq-layout">
        <aside className="faq-aside">
          <h2>
            Have something
            <br />
            <em>else in mind?</em>
          </h2>
          <p>
            Every business is different. If your question isn’t here, let’s talk about what you
            need.
          </p>
          <TextLink to="/contact">Ask FSS Team</TextLink>
        </aside>
        <Accordion type="single" collapsible className="faq-list">
          {faqs.map(([q, a], i) => (
            <AccordionItem value={`q${i}`} key={q}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>
                <p>{a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <ContactBand />
    </>
  );
}
