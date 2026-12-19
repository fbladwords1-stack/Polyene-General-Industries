import type { Faq } from "@/types";

/** Answers drafted from the current site. [CLIENT TO CONFIRM answers] */
export const faqs: Faq[] = [
  {
    category: "Ordering",
    order: 1,
    question: "What is the minimum order quantity?",
    answer:
      "It depends on the product. For example, PolyLring barrels start at 3,000 pieces and Polysharps 1 L collectors at 10,000 pieces. Each product page shows its MOQ where one applies. [CLIENT TO CONFIRM]",
  },
  {
    category: "Ordering",
    order: 2,
    question: "Are the prices on the website final?",
    answer:
      "Prices are list prices per unit and are updated regularly. Taxes, freight and volume terms are confirmed in your quotation. [CLIENT TO CONFIRM]",
  },
  {
    category: "Delivery",
    order: 3,
    question: "Do you deliver outside Chennai?",
    answer:
      "Yes. Polyene ships by road, and the Polychute system has been supplied to projects in Bangalore, Delhi, Hyderabad, Mumbai, Pune, Kolkata and other cities. [CLIENT TO CONFIRM lead times]",
  },
  {
    category: "Products",
    order: 4,
    question: "Can you make custom sizes or colours?",
    answer: "[CLIENT TO CONFIRM: custom capacity, colour and branding options, and the MOQ for each]",
  },
  {
    category: "Products",
    order: 5,
    question: "Which products are food grade?",
    answer: "[CLIENT TO CONFIRM: list of food-grade products and grades of resin used]",
  },
  {
    category: "Poly Dispenser",
    order: 6,
    question: "Which cans does the Poly Dispenser fit?",
    answer:
      "The Poly Dispenser fits the 5 L, 20 L and 35 L Stackable Jerry Cans only. It does not fit other cans in the range.",
  },
  {
    category: "Poly Dispenser",
    order: 7,
    question: "Can I order the Poly Dispenser separately?",
    answer: "[CLIENT TO CONFIRM: sold separately, or only with the stackable cans]",
  },
];
