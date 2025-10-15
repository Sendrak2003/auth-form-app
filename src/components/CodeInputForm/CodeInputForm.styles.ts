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

export const CodeContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: #f5f5f5;
`;

export const CodeCard = styled.div`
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
  font-family: var(--Typography-Font-Family-fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: 16px;
  font-weight: 500;
  font-style: normal;
  color: #000000;
  letter-spacing: 0%;
`;

export const HeaderSection = styled.div`
  margin-bottom: 24px;
  position: relative;
`;

export const BackButton = styled.button`
  position: absolute;
  left: 0;
  top: 0;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.04);
  }
  
  svg {
    width: 20px;
    height: 20px;
    color: #000000;
  }
`;

export const TitleSection = styled.div`
  margin-bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Title = styled.h1`
  font-family: var(--Typography-Font-Family-fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: 24px;
  font-weight: 600;
  font-style: normal;
  color: #000000;
  margin: 0;
  text-align: center;
  line-height: 1.3;
  letter-spacing: 0%;
`;

export const Subtitle = styled.p`
  width: 376px;
  height: 48px;
  opacity: 1;
  font-family: var(--Typography-Font-Family-fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-weight: 400;
  font-style: normal;
  font-size: var(--Typography-Font-Size-fontSizeLG, 16px);
  line-height: var(--Typography-Line-Height-lineHeightLG, 24px);
  letter-spacing: 0%;
  text-align: center;
  vertical-align: middle;
  color: var(--colorText, #000000E0);
  margin: 8px auto 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const FormContainer = styled.div`
  .ant-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .ant-form-item {
    margin-bottom: 0 !important;
  }

  /* Стили для собственного CodeInput компонента */
  .code-input-container {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin: 20px 0;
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

export const VerifyButton = styled.button<{ $isActive?: boolean }>`
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 6px;
  font-family: var(--Typography-Font-Family-fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: 16px;
  font-weight: 400;
  font-style: normal;
  letter-spacing: 0%;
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

export const SecondaryButton = styled.button<{ $isActive?: boolean }>`
  width: 100%;
  height: 40px;
  border: 1px solid #D9D9D9;
  border-radius: 6px;
  background: transparent;
  color: #000000;
  font-family: var(--Typography-Font-Family-fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: 16px;
  font-weight: 400;
  font-style: normal;
  letter-spacing: 0%;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #1677FF;
    color: #1677FF;
  }

  &:disabled {
    background: #f5f5f5;
    color: #d9d9d9;
    border-color: #d9d9d9;
    cursor: not-allowed;
  }
`;

export const ResendSection = styled.div`
  text-align: center;
  margin-top: 20px;
`;

export const ResendText = styled.span`
  font-size: 14px;
  color: #00000073;
`;

export const ResendLink = styled.button`
  background: none;
  border: none;
  color: #1677FF;
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
  margin-left: 4px;
  
  &:hover {
    color: #0050b3;
  }
  
  &:disabled {
    color: #d9d9d9;
    cursor: not-allowed;
    text-decoration: none;
  }
`;

export const TimerDisplay = styled.div`
  font-family: var(--Typography-Font-Family-fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
  font-size: 14px;
  font-weight: 400;
  color: #666666;
  text-align: center;
  margin-top: 8px;
  padding: 8px 12px;
  background: #f5f5f5;
  border-radius: 4px;
  border: 1px solid #e8e8e8;
  
  strong {
    color: #1677FF;
    font-weight: 600;
  }
`;
