import { describe, expect, it } from "vitest";
import { createFoundationSignupPayload } from "@/lib/foundationSignup";

describe("Foundation updates signup", () => {
  it("sends an email-only signup marked for Foundation updates", () => {
    expect(createFoundationSignupPayload("  reader@example.org  ")).toEqual({
      first: "",
      last: "",
      email: "reader@example.org",
      phone: "",
      industry: "Foundation updates",
      source: "foundation",
    });
  });
});