import { getSingleBlogArticleApi } from "@/services/apis/blog.api";

type PageParams = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function page({ params }: PageParams) {
  const { slug } = await params;
  const rsp = getSingleBlogArticleApi(slug);
  console.log("🚀 ~ page ~ rsp:", rsp);

  return (
    <main className="py-16 md:py-24">
      <div className="col-center container gap-6 md:gap-8">
        <div className="col-center gap-2 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Manage projects, focus on what&apos;s important, and organize work.
          </h1>
          <p className="text-Grey-600 text-base font-normal md:text-lg">
            Helps you manage projects one place for seamless collaboration.
          </p>
        </div>
        <div className="flex-center bg-Grey-25 h-40 w-full text-center uppercase md:h-60">
          Image goes in here
        </div>

        <div className="col-start w-full gap-2">
          <h3 className="text-xl font-bold md:text-2xl">
            Streamline your projects
          </h3>
          <p className="text-Grey-600 text-base font-normal md:text-lg">
            Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat.
          </p>
        </div>
        <div className="col-start w-full gap-2">
          <h3 className="text-xl font-bold md:text-2xl">
            Prioritize effectively
          </h3>
          <p className="text-Grey-600 text-base font-normal md:text-lg">
            Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat.
          </p>
        </div>
      </div>
    </main>
  );
}
