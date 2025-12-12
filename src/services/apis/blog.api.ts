import { Api } from "./api";

export const getAllBlogArticleApi = async () => {
  return Api.get<BlogArticleResponse>("/blog/articles/");
};

export const getSingleBlogArticleApi = async (slug: string) => {
  return Api.get<Article>(`/blog/articles/${slug}`);
};

export const getAllBlogResourcesApi = async () => {
  return Api.get<BlogResourceResponse>("/blog/resources/");
};
