import { Api } from "./api";

export const getAllBlogArticleApi = async (page?: number) => {
  let url = "/blog/articles/";

  if (page) {
    url += `?page=${page}`;
  }

  return Api.get<BlogArticleResponse>(url);
};

export const getSingleBlogArticleApi = async (slug: string) => {
  return Api.get<Article>(`/blog/articles/${slug}`);
};

export const getAllBlogResourcesApi = async (page?: number) => {
  let url = "/blog/resources/";

  if (page) {
    url += `?page=${page}`;
  }

  return Api.get<BlogResourceResponse>(url);
};
