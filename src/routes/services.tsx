import { createFileRoute } from "@tanstack/react-router";
import { ContactBand, PageIntro, ServiceCards } from "@/components/portfolio";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Freelance Services",
      "Explore all nine freelance services from FSS Team: virtual assistance, social media, design, video, moderation, support, calling, data entry, and administration.",
    ),
  component: Services,
});
function Services() {
  return (
    <>
      <PageIntro
        label="NINE WAYS TO MOVE YOUR BUSINESS FORWARD"
        title="The right support, right where you need it."
        text="Creative ideas, organized operations, and thoughtful communication. Choose a focused service or let’s discuss support across several areas."
      />
      <section className="page-content site-width">
        <ServiceCards />
        <p className="workflow-note">
          Each project is scoped individually. Deliverables, timelines, revisions, and fees are
          agreed before work begins.
        </p>
      </section>
      <ContactBand />
    </>
  );
}
