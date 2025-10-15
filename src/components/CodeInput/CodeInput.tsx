import { useState, useRef, useEffect, KeyboardEvent } from 'react';

interface CodeInputProps {
  fields?: number;
  value: string;
  onChange: (value: string) => void;
  name?: string;
  type?: string;
  inputMode?: 'numeric' | 'text';
  pattern?: string;
  disabled?: boolean;
  error?: boolean;
  autoFocus?: boolean;
}

const CodeInput = ({ 
  fields = 6, 
  value, 
  onChange, 
  name = 'code',
  type = 'text',
  inputMode = 'numeric',
  pattern = '[0-9]*',
  disabled = false,
  error = false,
  autoFocus = false
}: CodeInputProps) => {
  const [values, setValues] = useState<string[]>(
    value.split('').slice(0, fields).concat(Array(fields - value.length).fill(''))
  );
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Синхронизируем внутреннее состояние с внешним значением
    const newValues = value.split('').slice(0, fields).concat(Array(fields - value.length).fill(''));
    setValues(newValues);
  }, [value, fields]);

  useEffect(() => {
    // Автофокус на первое поле
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const handleChange = (index: number, inputValue: string) => {
    // Ограничиваем ввод одним символом
    const newValue = inputValue.slice(-1);
    
    const newValues = [...values];
    newValues[index] = newValue;
    setValues(newValues);
    
    // Объединяем все значения и передаем родителю
    const combinedValue = newValues.join('');
    onChange(combinedValue);
    
    // Автоматически переходим к следующему полю
    if (newValue && index < fields - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Обработка Backspace
    if (e.key === 'Backspace') {
      if (!values[index] && index > 0) {
        // Если текущее поле пустое, переходим к предыдущему
        inputRefs.current[index - 1]?.focus();
      } else {
        // Очищаем текущее поле
        const newValues = [...values];
        newValues[index] = '';
        setValues(newValues);
        const combinedValue = newValues.join('');
        onChange(combinedValue);
      }
    }
    
    // Обработка стрелок
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < fields - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    
    // Обработка Delete
    if (e.key === 'Delete') {
      const newValues = [...values];
      newValues[index] = '';
      setValues(newValues);
      const combinedValue = newValues.join('');
      onChange(combinedValue);
    }

    // Обработка Enter
    if (e.key === 'Enter') {
      e.preventDefault();
      // Можно добавить логику отправки формы
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, ''); // Убираем все нецифровые символы
    
    if (pastedData.length > 0) {
      const newValues = Array(fields).fill('');
      for (let i = 0; i < Math.min(pastedData.length, fields); i++) {
        newValues[i] = pastedData[i];
      }
      setValues(newValues);
      onChange(newValues.join(''));
      
      // Фокусируемся на последнем заполненном поле
      const lastFilledIndex = Math.min(pastedData.length - 1, fields - 1);
      inputRefs.current[lastFilledIndex]?.focus();
    }
  };

  const handleFocus = (index: number) => {
    setFocusedIndex(index);
  };

  const handleBlur = () => {
    setFocusedIndex(-1);
  };

  const getInputStyle = (index: number) => {
    const isFocused = focusedIndex === index;
    const hasValue = values[index] !== '';
    
    return {
      width: '48px',
      height: '48px',
      border: error 
        ? '1px solid #ff4d4f' 
        : isFocused 
          ? '1px solid #1677FF' 
          : hasValue 
            ? '1px solid #52c41a' 
            : '1px solid #d9d9d9',
      borderRadius: '8px',
      textAlign: 'center' as const,
      fontSize: '20px',
      fontWeight: '500',
      color: disabled ? '#bfbfbf' : '#000000',
      background: disabled ? '#f5f5f5' : '#ffffff',
      outline: 'none',
      boxShadow: isFocused ? '0 0 0 1px rgba(22, 119, 255, 0.2)' : 'none',
      transition: 'all 0.2s ease',
      cursor: disabled ? 'not-allowed' : 'text',
    };
  };

  return (
    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
      {Array.from({ length: fields }, (_, index) => (
        <input
          key={index}
          ref={(el) => { inputRefs.current[index] = el; }}
          type={type}
          name={`${name}-${index}`}
          value={values[index] || ''}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          onFocus={() => handleFocus(index)}
          onBlur={handleBlur}
          inputMode={inputMode}
          pattern={pattern}
          maxLength={1}
          disabled={disabled}
          style={getInputStyle(index)}
        />
      ))}
    </div>
  );
};

export default CodeInput;
