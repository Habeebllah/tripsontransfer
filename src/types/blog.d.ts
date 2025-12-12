type Tag = {
  id: number;
  name: string;
  slug: string;
  created_at: string;
};

type Article = {
  id: number;
  title: string;
  slug: string;
  author_name: string;
  category_name: string;
  tags: Tag[];
  featured_image_url: string;
  excerpt: string;
  is_featured: boolean;
  published_at: string;
  view_count: number;
  created_at: string;
};

type BlogArticleResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: Article[];
};

type Resource = {
  id: number;
  title: string;
  slug: string;
  author_name: string;
  category_name: string;
  tags: Tag[];
  resource_type: "pdf" | "video" | "link" | "other";
  external_url: string;
  featured_image_url: string;
  description: string;
  is_featured: boolean;
  download_count: number;
  created_at: string;
};

type BlogResourceResponse = ApiResponse & {
  count: number;
  next: number | null;
  previous: number | null;
  results: Resource[];
};
