import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useLocation } from 'react-router-dom';
import { Form, Typography, Space } from 'antd';
import { ArrowLeftOutlined, CheckCircleOutlined } from '@ant-design/icons';
import CodeInput from '../CodeInput';
import axios from 'axios';
import { authAPI } from '../../api/auth.api';
import { 
  VerificationCodeRequest, 
  VerificationCodeApiError, 
  VerificationCodeFieldErrors,
  GenerateCodeRequest 
} from '../../types/auth.types';
import {
  CodeContainer,
  CodeCard,
  LogoSection,
  LogoCircle,
  CompanyText,
  HeaderSection,
  BackButton,
  TitleSection,
  Title,
  Subtitle,
  FormContainer,
  VerifyButton,
  SecondaryButton,
  TimerDisplay,
} from './CodeInputForm.styles';

const CodeInputForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get email from navigation state
  const email = location.state?.email || 'test@mail.ru';
  
  console.log('Email for code verification:', email);
  const [form] = Form.useForm();
  const [fieldErrors, setFieldErrors] = useState<VerificationCodeFieldErrors>({});
  const [code, setCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(60);
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [codeStatus, setCodeStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const verifyMutation = useMutation({
    mutationFn: (data: VerificationCodeRequest) => authAPI.verifyCode(data),
    onSuccess: (data) => {
      console.log('Code confirmed:', data);
      setCodeStatus('success');
      
      // Save token to localStorage
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));

      // Small delay before navigation to show success
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    },
    onError: (error) => {
      console.error('Code verification error:', error);
      setCodeStatus('error');
      setFieldErrors({});

      if (axios.isAxiosError(error)) {
        const apiError = error.response?.data as VerificationCodeApiError;
        
        // Handle field errors
        if (apiError?.fields) {
          const errors: VerificationCodeFieldErrors = {};
          Object.entries(apiError.fields).forEach(([key, value]) => {
            if (value && (key === 'code' || key === 'email')) {
              errors[key] = value;
            }
          });
          setFieldErrors(errors);
        }

        // Update attempts left
        if (apiError?.attemptsLeft !== undefined) {
          setAttemptsLeft(apiError.attemptsLeft);
        }
      }
    },
  });

  const generateCodeMutation = useMutation({
    mutationFn: (data: GenerateCodeRequest) => authAPI.generateNewCode(data),
    onSuccess: (data) => {
      console.log('New code generated:', data.data.code);
      setCodeStatus('idle');
      setAttemptsLeft(data.data.attemptsLeft);
      
      // Show notification to user
      alert(`New code: ${data.data.code}`);
      
      // Start cooldown
      setResendCooldown(60);
      
      // Clear current code in form
      setCode('');
    },
    onError: (error) => {
      console.error('Error generating new code:', error);
      setCodeStatus('error');
    },
  });

  // Check code validity
  const isCodeValid = (): boolean => {
    return Boolean(code && code.length === 6 && !fieldErrors.code);
  };

  const handleCodeChange = (value: string) => {
    setCode(value);
    setFieldErrors({});
    setCodeStatus('idle');
    // Reset error when code changes
    if (verifyMutation.error) {
      verifyMutation.reset();
    }
  };

  const handleSubmit = () => {
    if (isCodeValid()) {
      setFieldErrors({});
      setCodeStatus('idle');
      
      const requestData: VerificationCodeRequest = {
        email,
        code,
        ipAddress: '127.0.0.1', // In real app get from API
        userAgent: navigator.userAgent
      };
      
      verifyMutation.mutate(requestData);
    }
  };

  const handleResendCode = async () => {
    if (resendCooldown === 0 && !isGeneratingCode) {
      setIsGeneratingCode(true);
      
      try {
        console.log('Requesting new code for:', email);
        
        const requestData: GenerateCodeRequest = {
          email,
          ipAddress: '127.0.0.1',
          userAgent: navigator.userAgent
        };
        
        // Call API to generate new code
        generateCodeMutation.mutate(requestData);
        
      } catch (error) {
        console.error('Error generating new code:', error);
      } finally {
        setIsGeneratingCode(false);
      }
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  // Cooldown for resend
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown(resendCooldown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  // Automatically start timer when component loads
  useEffect(() => {
    console.log('Component loaded, starting initial timer');
  }, []);



  return (
    <CodeContainer>
      <CodeCard>
        <HeaderSection>
          <BackButton onClick={handleBackToLogin}>
            <ArrowLeftOutlined />
          </BackButton>
          
          <LogoSection>
            <LogoCircle />
            <CompanyText>Company</CompanyText>
          </LogoSection>
          
          <TitleSection>
            <Title>Two-Factor Authentication</Title>
            <Subtitle>
              Enter the 6-digit code from the Google Authenticator app
            </Subtitle>
          </TitleSection>
        </HeaderSection>


        <FormContainer>
          <Form
            form={form}
            name="verify-code"
            onFinish={handleSubmit}
            layout="vertical"
            size="large"
          >
            <Form.Item
              validateStatus={verifyMutation.error ? 'error' : ''}
              help={verifyMutation.error ? 'Invalid code' : ''}
              style={{ textAlign: 'left' }}
            >
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <CodeInput
                  fields={6}
                  value={code}
                  onChange={handleCodeChange}
                  name="code"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  disabled={verifyMutation.isPending || generateCodeMutation.isPending}
                  error={!!verifyMutation.error}
                  autoFocus={true}
                />
                
                {attemptsLeft < 3 && (
                  <div style={{ textAlign: 'center', marginTop: '8px' }}>
                    <Typography.Text type="warning">
                      Attempts left: {attemptsLeft}
                    </Typography.Text>
                  </div>
                )}
                
                {codeStatus === 'success' && (
                  <div style={{ textAlign: 'center', marginTop: '8px' }}>
                    <CheckCircleOutlined style={{ color: '#52c41a' }} />
                    <Typography.Text 
                      type="success"
                      style={{ marginLeft: 8 }}
                    >
                      Code confirmed!
                    </Typography.Text>
                  </div>
                )}
              </Space>
            </Form.Item>

            <Form.Item>
              <VerifyButton
                type="button"
                onClick={handleSubmit}
                disabled={!isCodeValid() || verifyMutation.isPending || generateCodeMutation.isPending}
                $isActive={isCodeValid() && !verifyMutation.isPending && !generateCodeMutation.isPending}
              >
                {verifyMutation.isPending ? 'Verifying...' : 'Confirm Code'}
              </VerifyButton>
            </Form.Item>

            <Form.Item>
              <SecondaryButton
                type="button"
                onClick={handleResendCode}
                disabled={resendCooldown > 0 || isGeneratingCode || generateCodeMutation.isPending}
              >
                {generateCodeMutation.isPending ? (
                  'Generating...'
                ) : resendCooldown > 0 ? (
                  <>
                    New code in <strong>{resendCooldown}s</strong>
                  </>
                ) : (
                  'Get New Code'
                )}
              </SecondaryButton>
            </Form.Item>

            {resendCooldown > 0 && (
              <Form.Item style={{ marginBottom: 0 }}>
                <TimerDisplay>
                  ⏱️ New code will be available in <strong>{resendCooldown}</strong> seconds
                </TimerDisplay>
              </Form.Item>
            )}

          </Form>
        </FormContainer>

      </CodeCard>
    </CodeContainer>
  );
};

export default CodeInputForm;
