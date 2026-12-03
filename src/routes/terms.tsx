import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/portfolio";
import { pageHead, profile } from "@/lib/portfolio";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Website terms and general freelance engagement expectations for Freelance Support Services.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageIntro
        label="CLEAR EXPECTATIONS, FROM THE START"
        title="Terms & Conditions"
        text="Last updated: December 3, 2026. These terms apply to use of this portfolio website."
      />
      <article className="page-content site-width legal-content prose">
        <h2>Website information</h2>
        <p>
          This website presents the freelance services of {profile.name}. Descriptions explain
          possible services and do not guarantee availability, a specific outcome, or acceptance of
          a project. Unconfirmed professional information is clearly identified.
        </p>
        <h2>Inquiries and agreements</h2>
        <p>
          Submitting an inquiry does not create a client relationship or a binding service
          agreement. Before work begins, both parties must agree in writing on scope, deliverables,
          deadlines, fees, payment arrangements, revisions, and any ongoing support.
        </p>
        <h2>Project materials and confidentiality</h2>
        <p>
          Clients should provide materials they are authorized to use and only the system access
          needed for agreed tasks. Confidentiality requirements, ownership of deliverables,
          licensing, and permitted use are defined in the project agreement.
        </p>
        <h2>Revisions, cancellations and payments</h2>
        <p>
          Revision allowances, changes in scope, cancellation terms, deposits, payment milestones,
          and refunds are agreed individually before work starts. This website does not collect
          payment or impose an undisclosed fee.
        </p>
        <h2>Responsible use</h2>
        <p>
          Do not use the site to send spam, unlawful material, malicious files, or another person’s
          confidential information. Third-party services and linked websites operate under their own
          terms.
        </p>
        <h2>Limitations</h2>
        <p>
          Reasonable care is taken to keep the site accurate and available, but uninterrupted access
          is not guaranteed. Nothing in these terms excludes rights or responsibilities that cannot
          legally be excluded under applicable law.
        </p>
        <h2>Questions</h2>
        <p>
          {profile.email ? (
            <>
              For questions about these terms, email{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </>
          ) : (
            "FSS Team’s contact email is not configured yet."
          )}{" "}
          A project-specific written agreement takes precedence for the services it covers.
        </p>
      </article>
    </>
  );
}
