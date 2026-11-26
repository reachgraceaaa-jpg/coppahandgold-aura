export const createFoundationSignupPayload = (email: string) => ({
  first: "",
  last: "",
  email: email.trim(),
  phone: "",
  industry: "Foundation updates",
  source: "foundation",
});