import type { Dictionary } from "../fr";

export const contact: Dictionary["pages"]["contact"] = {
  meta: {
    title: "Contact & Quote — HIRA COMPANY, Bamako (Mali)",
    description: "Get in touch with HIRA COMPANY in Bamako by phone, by email or through our form for any information or quote request.",
  },
  heading: "Contact us",
  intro: "A question or a quote request? Write to us or call us directly.",
  imageAlt: "Mining machinery in an open-pit mine",
  infoTitle: "Our details",
  phoneTitle: "Phone",
  emailTitle: "Email",
  cityTitle: "City",
  callButton: "Call us",
  emailButton: "Send an email",
  form: {
    title: "Send us a message",
    requiredHint: "Fields marked with * are required.",
    labels: { name: "Full name", company: "Company", email: "Email address", phone: "Phone", activity: "Area of interest", subject: "Subject", message: "Message" },
    activityPlaceholder: "Choose an activity",
    activities: { gold: "Gold trading", chemicals: "Industrial chemicals", ppe: "Personal protective equipment", other: "Other enquiry" },
    quoteSubject: "Quote request",
    errors: { required: "This field is required.", email: "Enter a valid email address.", phone: "Enter a valid phone number.", tooLong: "This text is too long." },
    submit: "Send message",
    sending: "Sending…",
    success: "Your message has been sent. Thank you, we will get back to you as soon as possible.",
    failure: "Your message could not be sent. Please try again, or contact us by phone or email.",
    rateLimited: "Too many messages sent. Please wait a few minutes before trying again.",
    privacy: "The information you enter is sent by email to HIRA COMPANY so that your request can be handled.",
  },
};
