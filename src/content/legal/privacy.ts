import { business } from "@/config/business";
import { TBC, type LegalDoc } from "./types";

const entity = business.legalName ? `${business.legalName} trading as ${business.name}` : business.name;
const contactLines = [
  `Email: ${business.email ?? TBC}`,
  ...(business.phone.enabled ? [`Phone: ${business.phone.display}`] : []),
  `Post: ${business.postalAddress ?? TBC}`,
];

export const privacyPolicy: LegalDoc = {
  title: "Privacy policy",
  updated: "December 2026",
  intro: [
    `${entity}${business.abn ? ` (ABN ${business.abn})` : ""} ("Gippsland Firewood", "we", "us") delivers firewood in Gippsland, Victoria. We respect your privacy and handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth).`,
    "This policy explains what we collect, why we collect it, and what you can do about it.",
  ],
  sections: [
    {
      heading: "What we collect",
      body: [
        "We only collect what we need to deliver your firewood and run your account. This may include:",
        [
          "your name, mobile number and email address",
          "your delivery address and any unloading instructions you give us (for example, where to drop the wood or a note about your dog)",
          "what you've ordered, your weekly plan and Gum Club membership, and your delivery history",
          "messages you send us",
          "payment details, once online payments are available. These are handled by our payment provider and we don't store full card numbers.",
        ],
        "When you visit our website, our hosting provider automatically records technical information such as your IP address, browser type and the pages requested. We use this to keep the site secure and working. We don't use advertising or analytics cookies.",
        "The delivery-area checker on our homepage runs in your browser. What you type there is not sent to us or stored.",
      ],
    },
    {
      heading: "How we collect it",
      body: [
        "We collect personal information directly from you: when you submit a booking request, join a weekly plan or the Gum Club, enter our winter draw, or contact us. You don't have to give us your details, but we can't take a booking or deliver firewood without them.",
      ],
    },
    {
      heading: "Why we use it",
      body: [
        "We use your personal information to:",
        [
          "confirm, schedule and deliver your firewood",
          "contact you about your booking, deliveries, plan or membership",
          "manage your Gum Club membership and run the monthly winter draw, including contacting and announcing winners as set out in the draw terms",
          "handle payments, refunds and accounting",
          "answer your questions and resolve complaints",
          "keep our website and services secure and improve them",
          "meet our legal obligations",
        ],
        "We'll only send you marketing if you've agreed to it, and every marketing message will include a simple way to opt out. We never sell your personal information.",
      ],
    },
    {
      heading: "Who we share it with",
      body: [
        "We share personal information only when we need to, with:",
        [
          "our delivery staff and contractors, so they can deliver your order",
          "service providers who help us run the business, including website hosting (Vercel), email delivery (Resend), and, once available, payment processing",
          "professional advisers such as our accountant or lawyer",
          "government agencies or others where the law requires or permits it",
        ],
        "Some of these providers store data on servers outside Australia, including in the United States. We take reasonable steps to make sure they handle your information in a way consistent with the Australian Privacy Principles.",
      ],
    },
    {
      heading: "How we keep it safe",
      body: [
        "We take reasonable steps to protect your personal information from misuse, interference, loss and unauthorised access, change or disclosure. Our website uses encrypted connections (HTTPS), and access to customer information is limited to people who need it. We delete or de-identify personal information when we no longer need it for any purpose permitted by law.",
      ],
    },
    {
      heading: "Accessing or correcting your information",
      body: [
        "You can ask for access to the personal information we hold about you, or ask us to correct it, using the contact details below. We'll respond within a reasonable time, usually 30 days. If we can't give you access, we'll explain why.",
      ],
    },
    {
      heading: "Complaints",
      body: [
        "If you have a concern about how we've handled your personal information, please contact us first so we can try to fix it. If you're not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au or on 1300 363 992.",
      ],
    },
    {
      heading: "Contact us",
      body: [contactLines],
    },
    {
      heading: "Changes to this policy",
      body: ["We may update this policy from time to time. The latest version will always be on this page."],
    },
  ],
};
