import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { formatPhoneWithFlag } from './formatters';

describe('formatPhoneWithFlag Utility', () => {
  it('should format TR number correctly with flag', () => {
    render(<>{formatPhoneWithFlag('+905551234567')}</>);
    
    // Is Flag and Formatted Number are displayed
    expect(screen.getByText('🇹🇷')).toBeInTheDocument();
    expect(screen.getByText('+90 555 123 45 67')).toBeInTheDocument();
  });

  it('should format US number correctly with flag', () => {
    render(<>{formatPhoneWithFlag('+12025550156')}</>);
    
    expect(screen.getByText('🇺🇸')).toBeInTheDocument();
    expect(screen.getByText('+1 202 555 0156')).toBeInTheDocument();
  });

  it('should return raw value if input is invalid', () => {
    const rawValue = 'invalid-phone';
    const result = formatPhoneWithFlag(rawValue);
    expect(result).toBe(rawValue);
  });
});