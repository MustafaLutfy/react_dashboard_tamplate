import React, { useEffect, useState } from 'react';
import { Table, Button, Input, Select, Space, Tag, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import { postsService } from '../../services/api';
import type { PostListItem, PostFilters, PostStatus } from '../../core/types';
import { formatDate } from '../../core/utils';

const getStatusColor = (status: PostStatus): string => {
  const colors: Record<PostStatus, string> = {
    draft: 'default',
    published: 'green',
    unpublished: 'orange',
    scheduled: 'blue',
  };
  return colors[status] || 'default';
};

const PostsList: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState<PostListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<PostFilters>({});

  useEffect(() => {
    loadPosts();
  }, [page, pageSize, filters]);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const response = await postsService.getPosts(page, pageSize, filters);
      if (response.success) {
        setPosts(response.data.data);
        setTotal(response.data.total);
      }
    } catch (error) {
      message.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await postsService.deletePost(id);
      if (response.success) {
        message.success(response.message);
        loadPosts();
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to delete post');
    }
  };

  const columns: ColumnsType<PostListItem> = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (title, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{title}</div>
          <div style={{ fontSize: 12, color: '#888' }}>{record.excerpt}</div>
        </div>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="purple">{category}</Tag>,
    },
    {
      title: 'Author',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: PostStatus) => (
        <Tag color={getStatusColor(status)}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Views',
      dataIndex: 'viewCount',
      key: 'viewCount',
      sorter: (a, b) => a.viewCount - b.viewCount,
    },
    {
      title: 'Published',
      dataIndex: 'publishedAt',
      key: 'publishedAt',
      render: (date) => date ? formatDate(date) : <span style={{ color: '#888' }}>Not published</span>,
      sorter: (a, b) => {
        if (!a.publishedAt) return 1;
        if (!b.publishedAt) return -1;
        return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
      },
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => formatDate(date),
    },
    {
      title: t('common.actions'),
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => window.open(`/posts/${record.slug}`, '_blank')}
          >
            View
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/posts/${record.id}/edit`)}
          >
            {t('common.edit')}
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this post?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              {t('common.delete')}
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>{t('posts.title')}</h2>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => navigate('/posts/create')}
            >
              {t('posts.createPost')}
            </Button>
          </div>

          <Space style={{ width: '100%' }}>
            <Input
              placeholder={t('common.search')}
              prefix={<SearchOutlined />}
              style={{ width: 300 }}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              allowClear
            />
            <Select
              placeholder="Filter by status"
              style={{ width: 150 }}
              onChange={(value) => setFilters({ ...filters, status: value })}
              allowClear
            >
              <Select.Option value="draft">Draft</Select.Option>
              <Select.Option value="published">Published</Select.Option>
              <Select.Option value="unpublished">Unpublished</Select.Option>
              <Select.Option value="scheduled">Scheduled</Select.Option>
            </Select>
            <Select
              placeholder="Filter by category"
              style={{ width: 150 }}
              onChange={(value) => setFilters({ ...filters, category: value })}
              allowClear
            >
              <Select.Option value="News">News</Select.Option>
              <Select.Option value="Blog">Blog</Select.Option>
              <Select.Option value="Tutorial">Tutorial</Select.Option>
              <Select.Option value="Update">Update</Select.Option>
            </Select>
          </Space>

          <Table
            columns={columns}
            dataSource={posts}
            rowKey="id"
            loading={loading}
            scroll={{ x: 'max-content' }}
            pagination={{
              current: page,
              pageSize,
              total,
              onChange: (p, ps) => {
                setPage(p);
                setPageSize(ps || 10);
              },
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} posts`,
            }}
          />
        </Space>
      </Card>
    </div>
  );
};

export default PostsList;
