import Faq from "../faq";

export default function BusinessFaq() {
  const faqQuestions = [
    {
      title: "Can I set up payments on invoice?",
      content: "Yes — for approved business partners, we offer monthly invoicing or scheduled billing as needed.",
    },
    {
      title: "What if I need multiple transfers at once?",
      content: "We support bulk bookings and recurring reservations, ideal for corporate shuttles, events, or airport transfers.",
    },
    {
      title: "Are there volume discounts or special rates?",
      content: "Absolutely — the more you travel, the better the pricing. Custom rates are possible based on partnership scale.",
    },
  ];

  return <Faq data={faqQuestions} />;
}