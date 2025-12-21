import ResourceCards from "@/components/main/resources/resource-cards";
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
            <div className="col-center gap-2 text-center">
              <h4 className="text-Green-400 text-center text-lg font-bold uppercase md:text-xl">
                LATEST Resources
              </h4>
              <h1 className="text-4xl font-bold md:text-5xl">
                Use the resources below
              </h1>
            </div>

            <ResourceCards page={Number(page ?? 1)} />
          </div>
        </div>
      </section>
    </main>
  );
}
