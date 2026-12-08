/**
 * Client-care content.
 *
 * Shipping, returns and terms are DRAFTS written to show structure and tone;
 * Greyman must confirm every commitment before launch. The privacy notice
 * describes what this codebase actually does today.
 */

export interface InfoSection {
  heading: string;
  body: string[];
}

export interface InfoPageContent {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  isDraft: boolean;
  sections: InfoSection[];
}

export const shipping: InfoPageContent = {
  slug: "shipping",
  eyebrow: "Client care",
  title: "Shipping",
  intro: "Every order leaves the atelier carefully wrapped and checked by hand.",
  isDraft: true,
  sections: [
    {
      heading: "Within Ghana",
      body: [
        "Delivery is available across all sixteen regions. Delivery fees and timings are confirmed with you at checkout, before any payment is taken.",
        "Within Accra, we aim to arrange delivery at a time that suits you.",
      ],
    },
    {
      heading: "International",
      body: ["International delivery is arranged on request. Contact client care with your destination for a quote."],
    },
    {
      heading: "Tracking",
      body: ["Once your order is dispatched you will receive confirmation and, where available, tracking details."],
    },
  ],
};

export const returns: InfoPageContent = {
  slug: "returns",
  eyebrow: "Client care",
  title: "Returns & exchanges",
  intro: "If a piece is not right, we want to make it right.",
  isDraft: true,
  sections: [
    {
      heading: "Exchanges",
      body: ["Size exchanges are offered on unworn pieces in their original condition and packaging, subject to availability."],
    },
    {
      heading: "Returns",
      body: [
        "Return eligibility, timeframes and refund methods will be confirmed here by Greyman before launch.",
        "Made-to-order or personalised pieces may be excluded.",
      ],
    },
    {
      heading: "How to start",
      body: ["Contact client care with your order reference and we will guide you through the next steps."],
    },
  ],
};

export const privacy: InfoPageContent = {
  slug: "privacy",
  eyebrow: "Legal",
  title: "Privacy",
  intro: "We collect as little as possible, and only what is needed to serve you.",
  isDraft: false,
  sections: [
    {
      heading: "Your bag",
      body: [
        "The contents of your bag are stored in your own browser (local storage) so they are still there when you return. They are not sent to us until you check out.",
      ],
    },
    {
      heading: "Orders and payment",
      body: [
        "At checkout we use your contact and delivery details to price and fulfil your order. Payments are processed by Paystack on their secure page; card and Mobile Money details never pass through this website.",
      ],
    },
    {
      heading: "Newsletter",
      body: [
        "If you subscribe, your email address is used only to send GREYMAN correspondence. You can unsubscribe at any time.",
      ],
    },
    {
      heading: "Cookies and tracking",
      body: [
        "This site does not use advertising or third-party tracking cookies. If analytics are introduced, this notice will be updated first.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You may ask to see, correct or delete personal information we hold about you, in line with Ghana's Data Protection Act, 2012 (Act 843).",
      ],
    },
  ],
};

export const terms: InfoPageContent = {
  slug: "terms",
  eyebrow: "Legal",
  title: "Terms of sale",
  intro: "The terms that apply when you order from GREYMAN.",
  isDraft: true,
  sections: [
    {
      heading: "Orders",
      body: ["An order is confirmed once payment has been verified. We will contact you if a piece becomes unavailable."],
    },
    {
      heading: "Prices",
      body: ["Prices are shown in Ghana cedis (GH₵). Delivery fees are confirmed at checkout before payment."],
    },
    {
      heading: "Craft and character",
      body: [
        "Every piece is made by hand. Small variations in colour, grain and finish are the mark of the maker, not a defect.",
      ],
    },
    {
      heading: "Governing law",
      body: ["These terms are governed by the laws of the Republic of Ghana."],
    },
  ],
};
