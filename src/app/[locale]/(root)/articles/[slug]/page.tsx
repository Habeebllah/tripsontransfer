import GetUserName from "@/components/main/header/get-user-name";
import BackButton from "@/components/ui/buttons/back-button";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { formatDate } from "@/helpers/date";
import { getSingleBlogArticleApi } from "@/services/apis/blog.api";
import Image from "next/image";

type PageParams = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function page({ params }: PageParams) {
  const { slug } = await params;
  const rsp = await getSingleBlogArticleApi(slug);

  if (!rsp.ok) {
    const code = rsp.body.code;
    const message = rsp.body.message;
    const description = rsp.body.message;

    const errorDetails = {
      code,
      message,
      description,
    };

    return (
      <div className="w-full flex-1 space-y-6 bg-white py-16 group-has-data-pending/pending:animate-pulse md:py-24">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const article = rsp.body;

  return (
    <main className="py-16 md:py-20">
      <div className="col-center container gap-6 md:gap-8">
        <div className="flex-start gap-2 w-full">
          <BackButton />
          <span className="text-sm md:text-base font-medium">Go back</span>
        </div>
        <div className="col-center gap-2 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">{article.title}</h1>
          <p className="text-Grey-600 text-base font-normal md:text-lg">
            {article.excerpt}
          </p>
        </div>
        <div className="flex-center bg-Grey-25 relative h-60 w-full max-w-7xl overflow-hidden rounded-2xl md:h-[400px]">
          <Image
            src={article.featured_image_url}
            alt={`${article.title} image`}
            fill
          />
        </div>

        <div className="col-start w-full gap-2">
          {/* <h3 className="text-xl font-bold md:text-2xl">
            Streamline your projects
          </h3> */}
          <p className="text-Grey-600 text-base font-normal whitespace-pre-line md:text-lg">
            {article.content}
          </p>
        </div>

        <div className="w-full">
          <div className="flex-start gap-3">
            <GetUserName
              fullName={article.author_name}
              className="border-Grey-200 size-12 border"
            />
            <div className="col-start gap-0.5">
              <h4 className="text-sm font-bold md:text-base">
                {article.author_name}
              </h4>
              <p className="text-Grey-600 text-xs font-normal md:text-sm">
                {formatDate(article.published_at)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
