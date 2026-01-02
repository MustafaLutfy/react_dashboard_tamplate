import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Select, message, Row, Col, DatePicker, Tag } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { postsService } from '../../services/api';
import type { CreatePostRequest, UpdatePostRequest, PostStatus } from '../../core/types';
import dayjs from 'dayjs';

const { TextArea } = Input;

const PostForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [inputTag, setInputTag] = useState('');

  const isEditMode = !!id;

  useEffect(() => {
    if (isEditMode) {
      loadPost();
    }
  }, [id]);

  const loadPost = async () => {
    setFetchingData(true);
    try {
      const response = await postsService.getPost(id!);
      if (response.success) {
        const post = response.data;
        form.setFieldsValue({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          category: post.category,
          status: post.status,
          featuredImage: post.featuredImage,
          seoTitle: post.seoTitle,
          seoDescription: post.seoDescription,
          seoKeywords: post.seoKeywords?.join(', '),
          publishedAt: post.publishedAt ? dayjs(post.publishedAt) : undefined,
        });
        setContent(post.content);
        setTags(post.tags);
      } else {
        message.error(response.message);
        navigate('/posts');
      }
    } catch (error) {
      message.error('Failed to load post');
    } finally {
      setFetchingData(false);
    }
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const payload = {
        title: values.title,
        slug: values.slug,
        excerpt: values.excerpt,
        content,
        category: values.category,
        tags,
        status: values.status as PostStatus,
        featuredImage: values.featuredImage,
        seoTitle: values.seoTitle,
        seoDescription: values.seoDescription,
        seoKeywords: values.seoKeywords?.split(',').map((k: string) => k.trim()).filter(Boolean),
        publishedAt: values.publishedAt ? values.publishedAt.toDate() : undefined,
      };

      let response;
      if (isEditMode) {
        const updatePayload: UpdatePostRequest = payload;
        response = await postsService.updatePost(id!, updatePayload);
      } else {
        const createPayload: CreatePostRequest = payload;
        response = await postsService.createPost(createPayload);
      }

      if (response.success) {
        message.success(response.message);
        navigate('/posts');
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error(isEditMode ? 'Failed to update post' : 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    if (!isEditMode) {
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      form.setFieldsValue({ slug });
    }
  };

  const handleAddTag = () => {
    if (inputTag && !tags.includes(inputTag)) {
      setTags([...tags, inputTag]);
      setInputTag('');
    }
  };

  const handleRemoveTag = (removedTag: string) => {
    setTags(tags.filter(tag => tag !== removedTag));
  };

  return (
    <div>
      <Card title={isEditMode ? t('posts.editPost') : t('posts.createPost')}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ status: 'draft' }}
        >
          <Row gutter={16}>
            <Col span={16}>
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: 'Please enter title' }]}
              >
                <Input
                  placeholder="Post Title"
                  disabled={fetchingData}
                  onChange={handleTitleChange}
                />
              </Form.Item>

              <Form.Item
                name="slug"
                label="Slug"
                rules={[{ required: true, message: 'Please enter slug' }]}
              >
                <Input placeholder="post-slug" disabled={fetchingData} />
              </Form.Item>

              <Form.Item
                name="excerpt"
                label="Excerpt"
                rules={[{ required: true, message: 'Please enter excerpt' }]}
              >
                <Input.TextArea
                  placeholder="Short description"
                  rows={3}
                  disabled={fetchingData}
                />
              </Form.Item>

              <Form.Item label="Content" required>
                <TextArea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={20}
                  placeholder="Write your post content here... (HTML supported)"
                  style={{ fontFamily: 'monospace' }}
                />
              </Form.Item>

              <Form.Item label="Tags">
                <div style={{ marginBottom: 8 }}>
                  {tags.map((tag) => (
                    <Tag
                      key={tag}
                      closable
                      onClose={() => handleRemoveTag(tag)}
                      style={{ marginBottom: 8 }}
                    >
                      {tag}
                    </Tag>
                  ))}
                </div>
                <Input
                  placeholder="Add tag and press Enter"
                  value={inputTag}
                  onChange={(e) => setInputTag(e.target.value)}
                  onPressEnter={handleAddTag}
                  suffix={
                    <Button size="small" type="link" onClick={handleAddTag}>
                      Add
                    </Button>
                  }
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Card size="small" title="Publish Settings" style={{ marginBottom: 16 }}>
                <Form.Item
                  name="status"
                  label="Status"
                  rules={[{ required: true, message: 'Please select status' }]}
                >
                  <Select disabled={fetchingData}>
                    <Select.Option value="draft">Draft</Select.Option>
                    <Select.Option value="published">Published</Select.Option>
                    <Select.Option value="unpublished">Unpublished</Select.Option>
                    <Select.Option value="scheduled">Scheduled</Select.Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  name="category"
                  label="Category"
                  rules={[{ required: true, message: 'Please select category' }]}
                >
                  <Select placeholder="Select Category" disabled={fetchingData}>
                    <Select.Option value="News">News</Select.Option>
                    <Select.Option value="Blog">Blog</Select.Option>
                    <Select.Option value="Tutorial">Tutorial</Select.Option>
                    <Select.Option value="Update">Update</Select.Option>
                  </Select>
                </Form.Item>

                <Form.Item name="publishedAt" label="Publish Date">
                  <DatePicker showTime style={{ width: '100%' }} disabled={fetchingData} />
                </Form.Item>
              </Card>

              <Card size="small" title="Featured Image" style={{ marginBottom: 16 }}>
                <Form.Item name="featuredImage">
                  <Input placeholder="Image URL" disabled={fetchingData} />
                </Form.Item>
              </Card>

              <Card size="small" title="SEO Settings">
                <Form.Item name="seoTitle" label="SEO Title">
                  <Input placeholder="SEO Title" disabled={fetchingData} />
                </Form.Item>

                <Form.Item name="seoDescription" label="SEO Description">
                  <Input.TextArea
                    placeholder="SEO Description"
                    rows={3}
                    disabled={fetchingData}
                  />
                </Form.Item>

                <Form.Item name="seoKeywords" label="SEO Keywords">
                  <Input
                    placeholder="keyword1, keyword2, keyword3"
                    disabled={fetchingData}
                  />
                </Form.Item>
              </Card>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} style={{ marginRight: 8 }}>
              {isEditMode ? t('common.update') : t('common.create')}
            </Button>
            <Button onClick={() => navigate('/posts')}>
              {t('common.cancel')}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default PostForm;
