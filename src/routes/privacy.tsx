import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/portfolio";
import { pageHead, profile } from "@/lib/portfolio";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How Freelance Support Services handles contact information, inquiry processing, third-party services, and privacy requests.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageIntro
        label="YOUR INFORMATION, HANDLED WITH CARE"
        title="Privacy Policy"
        text="Last updated: December 3, 2026. This policy describes information collected through the Freelance Support Services website."
      />
      <article className="page-content site-width legal-content prose">
        <h2>Information you choose to share</h2>
        <p>
          The contact form requests your name, email address, subject, message, and consent to
          respond. This information is used to evaluate and reply to your inquiry, discuss services,
          and communicate about a potential project. Please do not submit sensitive personal
          information.
        </p>
        <h2>How inquiries are processed</h2>
        <p>
          When you submit an inquiry, it is sent to FormSubmit, a third-party email form service,
          and forwarded to FSS Team’s configured receiving inbox. FormSubmit and the email provider
          may process information outside your country under their own privacy terms. This website
          does not keep a separate inquiry database.
        </p>
        <p>
          {profile.email
            ? `You may instead contact FSS Team directly at ${profile.email}. `
            : "Direct email contact is not configured yet. "}
          FormSubmit’s privacy information is available at{" "}
          <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">
            formsubmit.co/privacy.pdf
          </a>
          .
        </p>
        <h2>Retention and access</h2>
        <p>
          FormSubmit states that it retains submissions for 30 days. Inquiries in FSS Team’s inbox
          are retained only for responding, managing an agreed engagement, and meeting applicable
          recordkeeping requirements. Access is limited to FSS Team and the service providers
          needed to deliver the inquiry. Information is not sold or added to a marketing list.
        </p>
        <h2>Your privacy rights</h2>
        <p>
          Subject to applicable law, including the Philippine Data Privacy Act of 2012 where
          applicable, you may ask to access, correct, or delete your inquiry information, withdraw
          consent, or object to processing.{" "}
          {profile.email ? (
            <>
              Email <a href={`mailto:${profile.email}`}>{profile.email}</a> with your request.
            </>
          ) : (
            "FSS Team’s contact email is not configured yet. Please do not submit an inquiry until contact delivery is enabled."
          )}{" "}
          Information needed for legal obligations may have to be retained.
        </p>
        <h2>Cookies and external resources</h2>
        <p>
          This portfolio does not set optional analytics or advertising cookies and does not use
          tracking pixels. It loads fonts from Google Fonts and images from the hosting delivery
          service; those providers receive standard request information such as your IP address. The
          hosting provider may process security and operational logs. No optional-cookie banner is
          needed for the current site; this policy must be reviewed before adding tracking.
        </p>
        <h2>Security and policy updates</h2>
        <p>
          The published website uses HTTPS. We use limited data collection and avoid exposing
          private credentials. No online service can guarantee absolute security. This policy will
          be updated if the site’s processing changes.
        </p>
      </article>
    </>
  );
}
