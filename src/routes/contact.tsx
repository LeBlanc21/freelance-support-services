import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/portfolio";
import { ContactForm } from "@/components/contact-form";
import { pageHead, profile } from "@/lib/portfolio";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact FSS Team",
      "Tell FSS Team about your project and inquire about creative, digital, administrative, or customer support services.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageIntro
        label="LET’S START WITH A CONVERSATION"
        title="Your next idea starts here."
        text="Have a project in mind or need extra support? Tell us what you’re working on, and we’ll explore how FSS Team can help."
      />
      <section className="page-content site-width contact-layout">
        <ContactForm />
        <aside className="contact-aside">
          <h2>A thoughtful hello.</h2>
          <p>
            Share your goals, the support you’re looking for, and your ideal timeline. We’ll discuss
            the right next step.
          </p>
          <div className="contact-detail">
            <h3>Contact by email</h3>
            {profile.email ? (
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            ) : (
              <p>Email contact is not configured yet.</p>
            )}
          </div>
          <div className="contact-detail">
            <h3>Availability & working hours</h3>
            <p>Confirmed individually when we discuss your project.</p>
          </div>
          <div className="contact-detail">
            <h3>Social & professional profiles</h3>
            <p>Verified profile links will be added when provided.</p>
          </div>
          <div className="contact-detail">
            <h3>Your information stays purposeful.</h3>
            <p>
              Inquiries are used only to discuss your project. Please don’t include passwords,
              financial details, or sensitive personal information.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
