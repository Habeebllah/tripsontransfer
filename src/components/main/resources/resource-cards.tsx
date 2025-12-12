import BaseButton from "@/components/ui/buttons/base-button";
import EmptyUI from "@/components/ui/empty-ui/empty-ui";
import ErrorUI from "@/components/ui/error-ui/error-ui";
import { getAllBlogResourcesApi } from "@/services/apis/blog.api";
import Image from "next/image";

export default async function ResourceCards() {
  const rsp = await getAllBlogResourcesApi();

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
      <div className="w-full flex-1 space-y-6 bg-white group-has-data-pending/pending:animate-pulse">
        <ErrorUI {...errorDetails} />
      </div>
    );
  }

  const resources = rsp.body.results;

  return (
    <div className="w-full">
      {resources.length === 0 ? (
        <EmptyUI
          content="No resources found"
          descripton="All resources will show here"
          className="text-Grey-400 border-Grey-100"
        />
      ) : (
        <div className="mt-6 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, idx) => (
            <div
              key={idx}
              className="col-start border-Grey-200 w-full gap-6 overflow-hidden rounded-2xl border"
            >
              <div className="bg-Grey-25 h-40 w-full md:h-60">
                <Image
                  src={resource.featured_image_url}
                  alt={`${resource.title} image`}
                  fill
                />
              </div>
              <div className="col-start w-full gap-3 p-4">
                <h2 className="text-xl font-bold md:text-2xl">
                  {resource.title}
                </h2>
                {resource.description.length > 0 && (
                  <p className="text-Grey-600 w-[336px] truncate text-base font-normal">
                    {resource.description}
                  </p>
                )}
                <BaseButton
                  href={resource.external_url}
                  className="flex-center mt-3 w-full gap-2 py-2!"
                >
                  <span>Download this</span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9 11V17L11 15"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 17L7 15"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </BaseButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
