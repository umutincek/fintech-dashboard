import { parsePhoneNumber } from 'libphonenumber-js';

// (Example: 🇹🇷 +90 555 444 33 22)
export const formatPhoneWithFlag = (phoneNumber: string) => {
  if (!phoneNumber) return '-';

  try {
    const parsed = parsePhoneNumber(phoneNumber);
    if (parsed) {
      // Country Code (TR, US, GB, etc.)
      const country = parsed.country; 
      // Create flag
      const flag = country 
        ? country.toUpperCase().replace(/./g, char => String.fromCodePoint(char.charCodeAt(0) + 127397)) 
        : '🌐';

      return (
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: '1.2em' }}>{flag}</span>
          <span style={{ fontFamily: 'monospace' }}>{parsed.formatInternational()}</span>
        </span>
      );
    }
  } catch (e) {
    // Return unformatted if parsing fails
    return phoneNumber;
  }
  return phoneNumber;
};