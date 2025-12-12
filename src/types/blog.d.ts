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
  author_email: string;
  category: number;
  category_name: string;
  tags: Tag[];
  featured_image: string;
  featured_image_url: string;
  content: string;
  excerpt: string;
  status: "draft" | "published";
  is_featured: boolean;
  published_at: string;
  view_count: number;
  meta_title: string;
  meta_description: string;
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
