import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: #f5f5f5;
`;

export const LoginCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 32px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 0.5s ease-out;

  @media (max-width: 480px) {
    padding: 30px 24px;
  }
`;

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 376px;
  height: 64px;
  gap: 10px;
  padding: 16px 12px;
  margin: 0 auto 4px auto;
`;

export const LogoCircle = styled.div`
  width: 24px;
  height: 24px;
  background-color: #1677FF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  &::before {
    content: '';
    width: 12px;
    height: 12px;
    background-color: #D9D9D9;
    border-radius: 50%;
    position: absolute;
  }
`;

export const CompanyText = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: #000000;
`;

export const HeaderSection = styled.div`
  margin-bottom: 24px;
`;

export const TitleSection = styled.div`
  margin-bottom: 0;
`;

export const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #000000;
  margin: 0;
  text-align: center;
  line-height: 1.3;
`;

export const FormContainer = styled.div`
  .ant-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .ant-form-item {
    margin-bottom: 0 !important;
  }

  .ant-input, .ant-input-password, .ant-input-affix-wrapper {
    border: 1px dashed #d9d9d9 !important;
    border-radius: 6px !important;
    padding: 0 12px !important;
    width: 376px !important;
    height: 40px !important;
    
    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 30px white inset !important;
      -webkit-text-fill-color: #000 !important;
      transition: background-color 5000s ease-in-out 0s !important;
    }
  }

  .ant-input:focus, .ant-input-password:focus, .ant-input-affix-wrapper:focus {
    border-color: #1677FF !important;
    box-shadow: none !important;
  }

  .ant-input-affix-wrapper-focused {
    border-color: #1677FF !important;
    box-shadow: none !important;
  }

  .ant-input-affix-wrapper .ant-input {
    border: none !important;
    box-shadow: none !important;
  }

  .ant-input-password .ant-input {
    border: none !important;
    box-shadow: none !important;
  }

  .ant-input-prefix, .ant-input-affix-wrapper .ant-input-prefix {
    color: var(--Components-Input-Global-colorIcon, #00000073) !important;
    opacity: 1 !important;
    font-size: 16px !important;
    display: flex !important;
    align-items: center !important;
  }
    
  .ant-form-item-explain-error {
    font-family: var(--Components-Input-Global-fontFamily, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif) !important;
    font-weight: var(--Typography-Font-Weight-fontWeightNormal, 400) !important;
    font-style: normal !important;
    font-size: var(--Components-Input-Global-fontSize, 14px) !important;
    line-height: var(--Components-Input-Global-lineHeight, 1.5714285714285714) !important;
    letter-spacing: 0% !important;
    color: #ff4d4f !important;
  }
`;

export const LoginButton = styled.button<{ $isActive?: boolean }>`
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 400;
  transition: all 0.2s ease;

  ${({ $isActive }) => $isActive ? `
    background: var(--Components-Button-Global-colorPrimary, #1677FF);
    box-shadow: 0px 2px 0px 0px #0591FF1A;
    color: var(--Components-Button-Component-primaryColor, #FFFFFF);
    cursor: pointer;

    &:hover {
      background: #0050b3;
    }
  ` : `
    background: var(--Components-Button-Global-colorBgContainerDisabled, #0000000A);
    border: 1px solid var(--Components-Button-Component-borderColorDisabled, #D9D9D9);
    color: rgba(0, 0, 0, 0.4);
    cursor: not-allowed;
    opacity: 1;
  `}

  &:disabled {
    ${({ $isActive }) => !$isActive && `
      background: var(--Components-Button-Global-colorBgContainerDisabled, #0000000A);
      border: 1px solid var(--Components-Button-Component-borderColorDisabled, #D9D9D9);
      color: rgba(0, 0, 0, 0.4);
      cursor: not-allowed;
      opacity: 1;
    `}
  }
`;

