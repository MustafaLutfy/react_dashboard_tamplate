import React, { useState, useEffect } from 'react';
import { Modal, Input, List, Typography, Tag, Empty } from 'antd';
import { SearchOutlined, UserOutlined, ShoppingCartOutlined, FileTextOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { mockUsers, mockOrders, mockPosts } from '../../data/mock';

const { Text } = Typography;

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'user' | 'order' | 'post';
  url: string;
}

interface GlobalSearchProps {
  visible: boolean;
  onClose: () => void;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({ visible, onClose }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    } else {
      setResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (!visible) {
          // Trigger open - handled by parent
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [visible]);

  const performSearch = (query: string) => {
    const q = query.toLowerCase();
    const searchResults: SearchResult[] = [];

    // Search users
    mockUsers
      .filter(
        (u) =>
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      )
      .forEach((user) => {
        searchResults.push({
          id: user.id,
          title: user.fullName,
          description: user.email,
          type: 'user',
          url: `/users/${user.id}`,
        });
      });

    // Search orders
    mockOrders
      .filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q)
      )
      .forEach((order) => {
        searchResults.push({
          id: order.id,
          title: order.orderNumber,
          description: `${order.customerName} - $${order.totalAmount}`,
          type: 'order',
          url: `/orders/${order.id}`,
        });
      });

    // Search posts
    mockPosts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q)
      )
      .forEach((post) => {
        searchResults.push({
          id: post.id,
          title: post.title,
          description: post.excerpt,
          type: 'post',
          url: `/posts/${post.id}/edit`,
        });
      });

    setResults(searchResults.slice(0, 10));
  };

  const handleResultClick = (url: string) => {
    navigate(url);
    onClose();
    setSearchQuery('');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <UserOutlined />;
      case 'order':
        return <ShoppingCartOutlined />;
      case 'post':
        return <FileTextOutlined />;
      default:
        return <SearchOutlined />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'user':
        return 'blue';
      case 'order':
        return 'green';
      case 'post':
        return 'purple';
      default:
        return 'default';
    }
  };

  return (
    <Modal
      title="Global Search"
      open={visible}
      onCancel={() => {
        onClose();
        setSearchQuery('');
      }}
      footer={null}
      width={600}
    >
      <Input
        size="large"
        placeholder="Search users, orders, posts... (Ctrl+K)"
        prefix={<SearchOutlined />}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        autoFocus
        allowClear
      />

      <div style={{ marginTop: 16, maxHeight: 400, overflow: 'auto' }}>
        {results.length > 0 ? (
          <List
            dataSource={results}
            renderItem={(item) => (
              <List.Item
                style={{ cursor: 'pointer' }}
                onClick={() => handleResultClick(item.url)}
              >
                <List.Item.Meta
                  avatar={getIcon(item.type)}
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Text>{item.title}</Text>
                      <Tag color={getTypeColor(item.type)}>
                        {item.type.toUpperCase()}
                      </Tag>
                    </div>
                  }
                  description={
                    <Text type="secondary" ellipsis>
                      {item.description}
                    </Text>
                  }
                />
              </List.Item>
            )}
          />
        ) : searchQuery ? (
          <Empty description="No results found" />
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
            <SearchOutlined style={{ fontSize: 48, marginBottom: 16 }} />
            <p>Start typing to search across users, orders, and posts</p>
            <p style={{ fontSize: 12 }}>Press Ctrl+K to open search anytime</p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default GlobalSearch;
