import { createFileRoute } from "@tanstack/react-router";
import { ContactBand, PageIntro, Reveal } from "@/components/portfolio";
import { pageHead, workflow } from "@/lib/portfolio";
export const Route = createFileRoute("/how-i-work")({
  head: () =>
    pageHead(
      "How We Work",
      "A clear five-step freelance process: consultation, planning, execution, review and communication, then delivery and support.",
    ),
  component: Process,
});
function Process() {
  return (
    <>
      <PageIntro
        label="A CLEAR PROCESS. A SHARED GOAL."
        title="From the first hello to the final detail."
        text="Good collaboration doesn’t have to be complicated. Here’s how we turn your needs into a practical plan and thoughtful work."
      />
      <section className="page-content site-width">
        <div className="workflow">
          {workflow.map((step, i) => (
            <Reveal key={step.title}>
              <div className="workflow-step">
                <span>0{i + 1}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <p className="workflow-note">
            You stay involved without needing to manage every detail. The scope, communication
            rhythm, and handover are shaped around your project.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
