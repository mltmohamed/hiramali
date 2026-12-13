import type { Dictionary } from "../fr";

export const activities: Dictionary["pages"]["activities"] = {
  meta: {
    title: "Our Activities — Gold, Chemicals & PPE | HIRA COMPANY",
    description:
      "Gold trading (raw, refined, bullion), industrial chemicals supplied to order and personal protective equipment: discover HIRA COMPANY's activities.",
  },
  heading: "Our activities",
  intro: "Three areas of expertise serving the mining and industrial sectors.",
  items: {
    gold: {
      title: "Gold trading",
      description: "Raw and refined gold, bullion and jewellery: we appraise, buy and sell.",
      services: ["Raw and refined gold", "Bars and jewellery", "Appraisal and buy-back at the best price", "Secure and reliable transactions"],
      imageAlt: "Refined gold bars and raw gold nuggets",
    },
    chemicals: {
      title: "Industrial chemicals",
      description: "Products for professional users, supplied to order and in compliance with applicable regulations.",
      services: ["Mercury", "Cyanide", "Chlorine", "Supplied to order"],
      imageAlt: "Stacked blue industrial drums, seen end-on",
    },
    ppe: {
      title: "Personal protective equipment",
      description: "Protective equipment suited to a range of professional sectors.",
      services: ["Helmets", "Gloves", "Safety footwear", "Workwear", "Complete PPE meeting sector requirements"],
      imageAlt: "Yellow safety helmet and protective gloves",
    },
  },
  regulatedNotice: "These substances are hazardous and regulated. Every request is reviewed against the applicable regulations.",
};
