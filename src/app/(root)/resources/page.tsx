import ResourceCards from "@/components/main/resources/resource-cards";
import ResourceHeader from "@/components/main/resources/resource-header";
import { Metadata } from "next";
import { use } from "react";

export const metadata: Metadata = {
  title: "For Resources",
};

export default function Page(props: {
  searchParams: Promise<{
    page?: string;
  }>;
}) {
  const { page } = use(props.searchParams);

  return (
    <main>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="col-center w-full gap-6">
            <ResourceHeader />

            <ResourceCards page={Number(page ?? 1)} />
          </div>
        </div>
      </section>
    </main>
  );
}
