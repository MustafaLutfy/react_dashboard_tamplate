import type { PostListItem, PostDetail, CreatePostRequest, UpdatePostRequest, PostFilters, Category, PaginatedResponse, ApiResponse } from '../../core/types';
import { mockPosts, getPostListItems, mockCategories } from '../../data/mock';
import { sleep, generateId } from '../../core/utils';

class PostsService {
  async getPosts(page: number = 1, pageSize: number = 10, filters?: PostFilters): Promise<ApiResponse<PaginatedResponse<PostListItem>>> {
    await sleep(600);

    let filtered = [...getPostListItems()];

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(search) ||
        p.excerpt.toLowerCase().includes(search)
      );
    }

    if (filters?.status) {
      filtered = filtered.filter(p => p.status === filters.status);
    }

    if (filters?.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    if (filters?.author) {
      filtered = filtered.filter(p => p.authorId === filters.author);
    }

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

    return {
      success: true,
      data: {
        data,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  async getPost(id: string): Promise<ApiResponse<PostDetail>> {
    await sleep(400);

    const post = mockPosts.find(p => p.id === id);

    if (!post) {
      return {
        success: false,
        data: {} as PostDetail,
        message: 'Post not found',
      };
    }

    return {
      success: true,
      data: post,
    };
  }

  async getCategories(): Promise<ApiResponse<Category[]>> {
    await sleep(300);

    return {
      success: true,
      data: mockCategories,
    };
  }

  async createPost(request: CreatePostRequest): Promise<ApiResponse<PostDetail>> {
    await sleep(800);

    const newPost: PostDetail = {
      id: generateId(),
      title: request.title,
      slug: request.slug,
      excerpt: request.excerpt,
      content: request.content,
      status: request.status,
      category: request.category,
      author: 'Current User',
      authorId: '1',
      featuredImage: request.featuredImage,
      viewCount: 0,
      tags: request.tags,
      seoTitle: request.seoTitle,
      seoDescription: request.seoDescription,
      seoKeywords: request.seoKeywords,
      createdAt: new Date(),
      updatedAt: new Date(),
      publishedAt: request.status === 'published' ? new Date() : undefined,
      attachments: [],
    };

    // Add to mock posts array
    mockPosts.push(newPost);

    return {
      success: true,
      data: newPost,
      message: 'Post created successfully',
    };
  }

  async updatePost(id: string, request: UpdatePostRequest): Promise<ApiResponse<PostDetail>> {
    await sleep(800);

    const post = mockPosts.find(p => p.id === id);

    if (!post) {
      return {
        success: false,
        data: {} as PostDetail,
        message: 'Post not found',
      };
    }

    // Update the post in place
    Object.assign(post, request);
    post.updatedAt = new Date();

    return {
      success: true,
      data: post,
      message: 'Post updated successfully',
    };
  }

  async deletePost(id: string): Promise<ApiResponse<void>> {
    await sleep(600);

    const index = mockPosts.findIndex(p => p.id === id);

    if (index === -1) {
      return {
        success: false,
        data: undefined,
        message: 'Post not found',
      };
    }

    // Remove from mock posts array
    mockPosts.splice(index, 1);

    return {
      success: true,
      data: undefined,
      message: 'Post deleted successfully',
    };
  }

  async publishPost(id: string): Promise<ApiResponse<PostDetail>> {
    await sleep(500);

    const post = mockPosts.find(p => p.id === id);

    if (!post) {
      return {
        success: false,
        data: {} as PostDetail,
        message: 'Post not found',
      };
    }

    // Update the post in place
    post.status = 'published';
    post.publishedAt = new Date();
    post.updatedAt = new Date();

    return {
      success: true,
      data: post,
      message: 'Post published successfully',
    };
  }

  async unpublishPost(id: string): Promise<ApiResponse<PostDetail>> {
    await sleep(500);

    const post = mockPosts.find(p => p.id === id);

    if (!post) {
      return {
        success: false,
        data: {} as PostDetail,
        message: 'Post not found',
      };
    }

    // Update the post in place
    post.status = 'unpublished';
    post.updatedAt = new Date();

    return {
      success: true,
      data: post,
      message: 'Post unpublished',
    };
  }
}

export const postsService = new PostsService();
