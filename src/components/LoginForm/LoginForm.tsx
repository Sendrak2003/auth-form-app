import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Alert } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import axios from 'axios';
import { authAPI } from '../../api/auth.api';
import { LoginRequest, ApiError, FieldErrors } from '../../types/auth.types';
import {
  LoginContainer,
  LoginCard,
  LogoSection,
  LogoCircle,
  CompanyText,
  HeaderSection,
  TitleSection,
  Title,
  FormContainer,
  LoginButton,
} from './LoginForm.styles';

const LoginForm = () => {
  const [form] = Form.useForm();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [passwordLength, setPasswordLength] = useState(0);
  const [formValues, setFormValues] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginRequest) => authAPI.login(credentials),
    onSuccess: (data) => {
      console.log('Successful login:', data);
      
      // Save token to localStorage
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));

      // Navigate to code verification screen
      navigate('/verify-code', { 
        state: { 
          email: data.data.user.email,
          user: data.data.user 
        } 
      });
    },
    onError: (error) => {
      console.error('Login error:', error);
      setFieldErrors({});

      if (axios.isAxiosError(error)) {
        const apiError = error.response?.data as ApiError;
        
        // Handle field errors
        if (apiError?.fields) {
          const errors: FieldErrors = {};
          Object.entries(apiError.fields).forEach(([key, value]) => {
            if (value && (key === 'email' || key === 'password')) {
              errors[key] = value;
            }
          });
          setFieldErrors(errors);
        }
      }
    },
  });

  const handleSubmit = (values: LoginRequest) => {
    setFieldErrors({});
    loginMutation.mutate(values);
  };

  // Check form validity
  const isFormValid = (): boolean => {
    return Boolean(
      formValues.email && 
      formValues.password && 
      formValues.password.length >= 6 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email) &&
      !fieldErrors.email &&
      !fieldErrors.password
    );
  };

  const handleFormChange = () => {
    const values = form.getFieldsValue();
    setFormValues(values);
  };

  const getErrorMessage = () => {
    if (!loginMutation.error) return null;

    if (axios.isAxiosError(loginMutation.error)) {
      const apiError = loginMutation.error.response?.data as ApiError;
      
      switch (apiError?.error) {
        case 'VALIDATION_ERROR':
          return 'Please fill in all required fields';
        case 'INVALID_EMAIL':
          return 'Please enter a valid email address';
        case 'USER_NOT_FOUND':
          return 'User with this email not found';
        case 'INVALID_PASSWORD':
          return 'Invalid password. Please try again.';
        case 'TOO_MANY_REQUESTS':
          return 'Too many login attempts. Please try again in 5 minutes.';
        case 'SERVER_ERROR':
          return 'Internal server error. Please try again later.';
        case 'SERVICE_UNAVAILABLE':
          return 'Service temporarily unavailable. Please try again later.';
        default:
          return apiError?.message || 'An unknown error occurred';
      }
    }

    if (loginMutation.error.message === 'Network Error') {
      return 'Network error. Please check your internet connection.';
    }

    return 'An error occurred. Please try again.';
  };

  return (
    <LoginContainer>
      <LoginCard>
        <HeaderSection>
          <LogoSection>
            <LogoCircle />
            <CompanyText>Company</CompanyText>
          </LogoSection>
          
          <TitleSection>
            <Title>Sign in to your account to continue</Title>
          </TitleSection>
        </HeaderSection>

        {loginMutation.error && (
          <Alert
            message={getErrorMessage()}
            type="error"
            showIcon
            closable
            onClose={() => loginMutation.reset()}
            style={{ marginBottom: 24 }}
            className="error-text"
          />
        )}

        <FormContainer>
          <Form
            form={form}
            name="login"
            onFinish={handleSubmit}
            onValuesChange={handleFormChange}
            layout="vertical"
            size="large"
            autoComplete="off"
          >
            <Form.Item
              name="email"
              validateStatus={fieldErrors.email ? 'error' : ''}
              help={fieldErrors.email}
              rules={[
                { required: true, message: 'Please enter email' },
                { type: 'email', message: 'Invalid email' },
              ]}
            >
            <Input
              prefix={<UserOutlined />}
              placeholder="Email"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            </Form.Item>

            <Form.Item
              name="password"
              validateStatus={fieldErrors.password ? 'error' : ''}
              help={fieldErrors.password}
              rules={[
                { required: true, message: 'Please enter password' },
                { min: 6, message: 'Minimum 6 characters' },
              ]}
            >
              <div style={{ position: 'relative' }}>
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Password"
              autoComplete="new-password"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
              onChange={(e) => setPasswordLength(e.target.value.length)}
            />
                {passwordLength > 0 && (
                  <div style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: '#ff4d4f',
                    color: 'white',
                    borderRadius: '4px',
                    padding: '2px 6px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {passwordLength}
                  </div>
                )}
              </div>
            </Form.Item>

            <Form.Item>
              <LoginButton
                type="submit"
                disabled={!isFormValid()}
                $isActive={isFormValid()}
              >
                Log in
              </LoginButton>
            </Form.Item>
          </Form>
        </FormContainer>

      </LoginCard>
    </LoginContainer>
  );
};

export default LoginForm;

