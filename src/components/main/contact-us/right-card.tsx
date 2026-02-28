import ContactUsForm from "./contact-us-form";

export default function RightCard() {
  return (
    <div className="border-Grey-50 w-full rounded-xl border px-4 py-6 md:px-6 md:py-10 lg:px-10">
      <h3 className="pb-2 text-xl font-bold">
        Message Us Through Contact Form
      </h3>
      <p className="pb-4 text-sm font-normal">
        We are here to help you with any questions you may have. Please fill out
        the form below and we will get back to you as soon as possible.
      </p>
      <ContactUsForm />
    </div>
  );
}
