import AboutMeForm from "./about-me-form";

export default function AboutMeTab() {
  return (
    <div className="flex w-full flex-col items-start justify-start gap-y-6">
      <h2 className="text-base font-medium md:text-lg text-Grey-900">About Me</h2>
      <AboutMeForm />
    </div>
  );
}
