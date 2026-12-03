import { createFileRoute } from "@tanstack/react-router";
import { ContactBand, PageIntro, PortraitPlaceholder, TextLink } from "@/components/portfolio";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About FSS Team",
      "Meet FSS Team and learn about our thoughtful, adaptable approach to creative, digital and administrative freelance support.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        label="THE TEAM BEHIND THE WORK"
        title="Thoughtful partners. A versatile team."
        text="FSS Team provides creative, digital, administrative, and customer-focused freelance support."
      />
      <section className="page-content site-width two-column">
        <div>
          <PortraitPlaceholder />
        </div>
        <div className="prose">
          <h2>Here to make your workday lighter.</h2>
          <p>
            Running a business means balancing the big picture with countless little details. Our
            approach supports both: helping you communicate clearly, stay organized, and bring your
            ideas into focus.
          </p>
          <p>
            Our freelance services span nine areas, from virtual assistance and social media to
            creative production and customer support. We shape support around your priorities,
            rather than asking your business to fit a fixed package.
          </p>
          <h2>Care, clarity, and collaboration.</h2>
          <p>
            FSS Team values dependable follow-through, thoughtful communication, and a practical
            approach to problem-solving. We take time to understand your expectations, ask useful
            questions, and keep agreed goals at the center of the work.
          </p>
          <p>
            Your processes and brand matter. Before starting, we clarify how you work, what needs
            attention, and which tools or guidelines to follow.
          </p>
          <TextLink to="/how-i-work">How We’ll Work Together</TextLink>
        </div>
      </section>
      <section className="section site-width prose">
        <div className="two-column">
          <div>
            <h2>A clear picture of our capabilities.</h2>
            <p>
              Team experience, education, and project details are shared only when verified.
              Credibility comes from honest information—not inflated claims.
            </p>
            <TextLink to="/qualifications">View Qualifications</TextLink>
          </div>
          <div>
            <h2>What our team brings.</h2>
            <ul>
              <li>Adaptability across creative and operational tasks.</li>
              <li>Attention to detail in documents, content, and records.</li>
              <li>A communication-first approach to client collaboration.</li>
              <li>Organization, respect for confidentiality, and thoughtful problem-solving.</li>
            </ul>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
