import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrier - Setting",
};

export default function page() {
  return (
    <main>
      <h1 className="text-Grey-900 px-5 pt-4 pb-5 text-3xl font-medium md:text-4xl">
        Settings
      </h1>
    </main>
  );
}
