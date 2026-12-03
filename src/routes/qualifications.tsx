import { createFileRoute } from "@tanstack/react-router";
import { ContactBand, PageIntro } from "@/components/portfolio";
import { pageHead } from "@/lib/portfolio";
export const Route = createFileRoute("/qualifications")({
  head: () =>
    pageHead(
      "Team Qualifications & Skills",
      "Explore FSS Team’s freelance capabilities and verified qualifications, with unconfirmed credentials clearly identified.",
    ),
  component: Qualifications,
});
function Qualifications() {
  return (
    <>
      <PageIntro
        label="THE FOUNDATION BEHIND OUR WORK"
        title="Skills with purpose. A mindset for growth."
        text="A transparent look at our capabilities and team background. Specific credentials are added only when confirmed."
      />
      <section className="page-content site-width two-column">
        <div>
          <span className="detail-label">TEAM EXPERIENCE & TRAINING</span>
          <div className="credential">
            <h3>Team education</h3>
            <p>Relevant education and training will be summarized when verified.</p>
            <span className="placeholder-note">Verified team details to be added.</span>
          </div>
          <div className="credential">
            <h3>Relevant experience</h3>
            <p>Verified roles, freelance projects, and responsibilities will be listed here.</p>
            <span className="placeholder-note">Employment and project history to be provided.</span>
          </div>
          <div className="credential">
            <h3>Professional development</h3>
            <p>
              Ongoing learning supports clear communication, thoughtful preparation, and reliable
              delivery across our service areas.
            </p>
            <span className="placeholder-note">
              Relevant courses and training will be added when confirmed.
            </span>
          </div>
          <div className="credential">
            <h3>Certifications & training</h3>
            <p>Relevant verified courses and certifications.</p>
            <span className="placeholder-note">No certifications have been provided yet.</span>
          </div>
        </div>
        <div className="prose">
          <h2>Professional strengths</h2>
          <p>Core capabilities that guide our approach to every project.</p>
          <div className="skill-tags">
            {[
              "Organization",
              "Clear communication",
              "Creative thinking",
              "Attention to detail",
              "Adaptability",
              "Problem-solving",
              "Client collaboration",
              "Confidentiality",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <h2>Technical service areas</h2>
          <p>
            Content planning, visual layout, video assembly, spreadsheet organization, document
            formatting, content review, and customer communication.
          </p>
          <h2>Software & collaboration</h2>
          <p>
            We agree on the tools your project requires. Specific software proficiency will be
            listed after verification.
          </p>
          <div className="tool-list">
            {[
              ["Productivity", "Documents, email & calendars"],
              ["Creative production", "Design & video editing"],
              ["Data organization", "Spreadsheets & records"],
              ["Collaboration", "Tasks, messaging & meetings"],
            ].map(([title, text]) => (
              <div key={title}>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            ))}
          </div>
          <span className="placeholder-note">
            Named software and proficiency levels to be provided.
          </span>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
