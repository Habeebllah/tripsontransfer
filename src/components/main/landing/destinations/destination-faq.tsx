import Faq from "../faq";

export default function DestinationFaq() {
  const faqQuestions = [
    {
      id: 1,
      title: "How often do I get paid?",
      content:
        "Payments are processed weekly (or more often, depending on region) once your earnings reach a minimum threshold.",
    },
    {
      id: 2,
      title: "Is there a loyalty or bonus plan?",
      content:
        "Yes — agents who reach performance milestones unlock higher commission rates and bonuses.",
    },
    {
      id: 3,
      title: "Can I promote multiple vehicle types?",
      content:
        "Absolutely. You can refer rides across all vehicle classes available in your region.",
    },
    {
      id: 4,
      title: "What support do I get?",
      content:
        "You’ll have access to multilingual support, training resources, and a dedicated partner manager.",
    },
  ];

  return <Faq data={faqQuestions} />;
}
