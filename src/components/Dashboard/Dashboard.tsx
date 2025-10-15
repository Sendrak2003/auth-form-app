import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Typography, Space } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { User } from '../../types/auth.types';

const { Title, Text } = Typography;

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (userData && token) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        handleLogout();
      }
    } else {
      handleLogout();
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#f5f5f5'
      }}>
        <Card loading style={{ width: 400 }} />
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '40px 20px',
      backgroundColor: '#f5f5f5'
    }}>
      <div style={{ 
        maxWidth: 800, 
        margin: '0 auto' 
      }}>
        <Card>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}>
              <div>
                <Title level={2} style={{ margin: 0 }}>
                  <UserOutlined style={{ marginRight: 12 }} />
                  Welcome!
                </Title>
                <Text type="secondary">
                  You have successfully logged into the system
                </Text>
              </div>
              
              <Button 
                type="primary" 
                danger 
                icon={<LogoutOutlined />}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>

            <Card type="inner">
              <Title level={4}>User Information</Title>
              <Space direction="vertical" style={{ width: '100%' }}>
                <div>
                  <Text strong>ID:</Text> <Text>{user.id}</Text>
                </div>
                <div>
                  <Text strong>Name:</Text> <Text>{user.name}</Text>
                </div>
                <div>
                  <Text strong>Email:</Text> <Text>{user.email}</Text>
                </div>
              </Space>
            </Card>

            <Card type="inner">
              <Title level={4}>Authorization Status</Title>
              <Space>
                <div style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: '#52c41a'
                }} />
                <Text strong style={{ color: '#52c41a' }}>
                  Authorized
                </Text>
              </Space>
              <div style={{ marginTop: 12 }}>
                <Text type="secondary">
                  Token is valid, system access granted
                </Text>
              </div>
            </Card>
          </Space>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
