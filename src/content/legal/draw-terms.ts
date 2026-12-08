import { approvedAreas, business, draw, formatPrice, gumClub } from "@/config/business";
import { TBC, type LegalDoc } from "./types";

const promoter = business.legalName
  ? `${business.legalName}${business.abn ? ` (ABN ${business.abn})` : ""} trading as ${business.name}`
  : `${business.name}${business.abn ? ` (ABN ${business.abn})` : ""}`;
const months = draw.months.join(", ").replace(/, ([^,]*)$/, " and $1");
const areas = approvedAreas.map((a) => a.suburb).join(", ");
const prize = draw.prize ?? TBC;
const value = draw.prizeValue != null ? formatPrice(draw.prizeValue) : TBC;

export const drawTerms: LegalDoc = {
  title: `${draw.name}: terms and conditions`,
  updated: "December 2026",
  intro: [
    `These terms apply to the ${draw.name} (the "Promotion"). Being a member of ${gumClub.name} during a draw month means you accept these terms.`,
  ],
  sections: [
    {
      heading: "1. The promoter",
      body: [`The promoter is ${promoter}, ${business.postalAddress ?? TBC} (the "Promoter", "we", "us").`],
    },
    {
      heading: "2. Promotion period",
      body: [
        `The Promotion runs over winter ${draw.season}, with one draw for each of ${months} ${draw.season}. Each month is a separate entry period: it starts at 12:00am AEST on the first day of the month and ends at 11:59pm AEST on the last day of that month.`,
      ],
    },
    {
      heading: "3. Who can enter",
      body: [
        "To be eligible for a monthly draw, you must:",
        [
          `be ${draw.minimumAge} or older`,
          `live at a delivery address in our approved service area (currently ${areas})`,
          `be a member of ${gumClub.name} at the end of that month's entry period. This includes customers on an active weekly firewood plan, which comes with Gum Club membership.`,
        ],
        "Employees and contractors of the Promoter, and their immediate families, can't enter.",
      ],
    },
    {
      heading: "4. How to enter",
      body: [
        `Eligible members are entered automatically. You get one entry per monthly draw, however many orders you place. You don't need to buy anything extra to enter. Membership must be held as described in clause 3.`,
      ],
    },
    {
      heading: "5. The draw",
      body: [
        `Each monthly draw will be held on ${draw.drawTiming ?? TBC} at ${draw.drawLocation ?? TBC}. The winner will be chosen at random from all valid entries for that month, using a computerised random selection process. There will be ${draw.winnersPerDraw} winner${draw.winnersPerDraw > 1 ? "s" : ""} per monthly draw.`,
      ],
    },
    {
      heading: "6. The prize",
      body: [
        `Each monthly prize is: ${prize}. Retail value: ${value} (AUD, including GST). The total prize pool across the Promotion is ${draw.prizeValue != null ? formatPrice(draw.prizeValue * draw.winnersPerDraw * draw.months.length) : TBC}.`,
        "Firewood prizes are delivered to the winner's address within our service area, at a time agreed with the winner. Prizes can't be transferred or exchanged, and can't be redeemed for cash. If a prize becomes unavailable for reasons beyond our control, we'll substitute a prize of equal or greater value.",
      ],
    },
    {
      heading: "7. Winner notification",
      body: [
        `We'll contact the winner by phone and email within 2 business days of the draw. With the winner's consent, we'll publish their first name and suburb on our website.`,
      ],
    },
    {
      heading: "8. Unclaimed prizes",
      body: [
        `If a winner can't be contacted or doesn't claim their prize within ${draw.claimDays} days of the draw, or is found to be ineligible, the prize will be redrawn. The redraw will be held at the same place and by the same method on the next business day after that period ends. We'll contact the redraw winner the same way.`,
      ],
    },
    {
      heading: "9. Privacy",
      body: [
        "We collect entrants' personal information to run the Promotion, including to contact winners and deliver prizes. We handle it in line with our privacy policy, available on this website.",
      ],
    },
    {
      heading: "10. General",
      body: [
        [
          "We may disqualify any entry we reasonably believe was made fraudulently or in breach of these terms.",
          "If the Promotion is interfered with by events beyond our reasonable control, we may modify, suspend or cancel it, subject to any directions from a relevant authority.",
          "Winners are responsible for any tax implications of their prize. You may wish to get independent financial advice.",
          "Nothing in these terms excludes, restricts or modifies any rights you have under the Australian Consumer Law that can't be excluded.",
          `Permit numbers, where required: ${draw.permits ?? TBC}.`,
        ],
      ],
    },
  ],
};
