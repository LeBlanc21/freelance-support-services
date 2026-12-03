import { describe, it, expect } from "vitest";
import { services, workflow, inquirySchema, profile } from "@/lib/portfolio";
const valid = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "Virtual assistance inquiry",
  message: "I need assistance organizing my calendar and project files.",
  consent: true,
};
describe("Portfolio requirements", () => {
  it("uses the FSS Team identity with contact delivery unconfigured by default", () => {
    expect(profile.name).toBe("FSS Team");
    expect(profile.email).toBe("");
  });
  it("offers exactly the nine requested freelance services, not teaching", () => {
    expect(services.map((s) => s.title)).toEqual([
      "Virtual Assistance",
      "Social Media Management",
      "Graphic Design",
      "Video Editing",
      "Content Moderation",
      "Customer Support",
      "Cold Calling",
      "Data Entry",
      "Administrative Support",
    ]);
  });
  it("follows the requested five-stage workflow", () => {
    expect(workflow.map((s) => s.title)).toEqual([
      "Initial consultation",
      "Project planning",
      "Execution",
      "Review & communication",
      "Delivery & support",
    ]);
  });
  it("accepts a valid inquiry", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(inquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects missing required fields", () => {
    for (const field of ["name", "subject", "message"])
      expect(inquirySchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
  });
  it("requires consent", () => {
    expect(inquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
});
