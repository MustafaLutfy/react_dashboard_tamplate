import type { Attachment } from './common.types';

export type PostStatus = 'draft' | 'published' | 'unpublished' | 'scheduled';

export interface PostListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  status: PostStatus;
  category: string;
  author: string;
  authorId: string;
  featuredImage?: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
}

export interface PostDetail extends PostListItem {
  content: string;
  tags: string[];
  attachments: Attachment[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
}

export interface CreatePostRequest {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  status: PostStatus;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  publishedAt?: Date;
}

export interface UpdatePostRequest {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  category?: string;
  tags?: string[];
  status?: PostStatus;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  publishedAt?: Date;
}

export interface PostFilters {
  search?: string;
  status?: PostStatus;
  category?: string;
  author?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  postCount: number;
}
