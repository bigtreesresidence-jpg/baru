import React from 'react';
import { PartnerBank } from '../data/residenceData';

interface BankLogoProps {
  bankId: PartnerBank['id'];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-6 w-auto',
  md: 'h-8 w-auto',
  lg: 'h-10 w-auto',
};

export const BankLogo: React.FC<BankLogoProps> = ({
  bankId,
  size = 'md',
  className = '',
}) => {
  const sizeClass = SIZE_CLASSES[size];

  switch (bankId) {
    case 'btn':
      return (
        <svg
          viewBox="0 0 156 44"
          className={`${sizeClass} ${className}`}
          role="img"
          aria-label="Logo Bank BTN"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Iconic BTN Hexagon House Emblem */}
          <polygon points="22,3 39,12.5 39,31.5 22,41 5,31.5 5,12.5" fill="#00529B" />
          <path d="M12 21.5L22 13L32 21.5H28.5V31H15.5V21.5H12Z" fill="#FDB813" />
          <rect x="19.5" y="23.5" width="5" height="7.5" fill="#00529B" />
          <path d="M22 6.5L35.5 14V16.8L22 9.3L8.5 16.8V14L22 6.5Z" fill="#E31E24" />
          {/* BTN Wordmark */}
          <text
            x="47"
            y="29"
            fill="#00529B"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="24"
            letterSpacing="0.02em"
          >
            BTN
          </text>
          <text
            x="104"
            y="29"
            fill="#E31E24"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="700"
            fontSize="11"
            letterSpacing="0.06em"
          >
            KPR
          </text>
          <rect x="47" y="33" width="82" height="2.5" rx="1.25" fill="#FDB813" />
        </svg>
      );

    case 'bsn':
      return (
        <svg
          viewBox="0 0 164 44"
          className={`${sizeClass} ${className}`}
          role="img"
          aria-label="Logo Bank BSN Syariah"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* BSN Syariah Geometric Octagram / Crescent Mark */}
          <rect x="4" y="6" width="32" height="32" rx="7" fill="#007A5E" />
          <path
            d="M23.8 13.5C18.6 13.5 14.5 17.5 14.5 22.5C14.5 27.5 18.6 31.5 23.8 31.5C25.9 31.5 27.8 30.8 29.3 29.6C28.3 29.9 27.2 30.1 26.1 30.1C21.5 30.1 17.8 26.7 17.8 22.5C17.8 18.3 21.5 14.9 26.1 14.9C27.2 14.9 28.3 15.1 29.3 15.4C27.8 14.2 25.9 13.5 23.8 13.5Z"
            fill="#F5B82E"
          />
          <polygon
            points="27.5,18.2 28.5,21 31.4,21 29,22.7 29.9,25.5 27.5,23.8 25.1,25.5 26,22.7 23.6,21 26.5,21"
            fill="#FFFFFF"
          />
          {/* BSN Wordmark */}
          <text
            x="45"
            y="24"
            fill="#006A52"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="0.03em"
          >
            BSN
          </text>
          <text
            x="46"
            y="36"
            fill="#B4831D"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="700"
            fontSize="9.5"
            letterSpacing="0.16em"
          >
            SYARIAH
          </text>
        </svg>
      );

    case 'dki':
      return (
        <svg
          viewBox="0 0 172 44"
          className={`${sizeClass} ${className}`}
          role="img"
          aria-label="Logo Bank DKI"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Bank DKI Iconic Flame / Monas Dynamic Emblem */}
          <path
            d="M21 5C21 5 31 13.5 31 23C31 28.8 26.5 33.5 21 34.5C15.5 33.5 11 28.8 11 23C11 13.5 21 5 21 5Z"
            fill="#D91E2A"
          />
          <path
            d="M21 12.5C21 12.5 26.2 17.8 26.2 23.5C26.2 27.2 23.9 29.8 21 30.8C18.1 29.8 15.8 27.2 15.8 23.5C15.8 17.8 21 12.5 21 12.5Z"
            fill="#FDB813"
          />
          <rect x="9" y="36" width="24" height="3" rx="1.5" fill="#D91E2A" />
          {/* Bank DKI Wordmark */}
          <text
            x="41"
            y="29"
            fill="#1E293B"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="600"
            fontSize="18"
            letterSpacing="-0.01em"
          >
            Bank
          </text>
          <text
            x="89"
            y="29"
            fill="#D91E2A"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="22"
            letterSpacing="0.02em"
          >
            DKI
          </text>
        </svg>
      );

    case 'bri':
      return (
        <svg
          viewBox="0 0 162 44"
          className={`${sizeClass} ${className}`}
          role="img"
          aria-label="Logo Bank BRI"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* BRI Iconic Royal Blue Rounded Square Monogram */}
          <rect x="4" y="6" width="32" height="32" rx="6" fill="#00529C" />
          <path
            d="M11 14H20.5C23 14 24.5 15.4 24.5 17.5C24.5 19.1 23.6 20.2 22.1 20.7C23.9 21.1 25 22.4 25 24.3C25 26.7 23.3 28.2 20.5 28.2H11V14ZM14.5 19.6H19.4C20.5 19.6 21.1 19 21.1 18.1C21.1 17.2 20.5 16.7 19.4 16.7H14.5V19.6ZM14.5 25.5H19.7C20.9 25.5 21.6 24.9 21.6 23.9C21.6 22.9 20.9 22.3 19.7 22.3H14.5V25.5Z"
            fill="#FFFFFF"
          />
          <rect x="27" y="14" width="3.5" height="14.2" fill="#F37021" />
          {/* BANK BRI Wordmark */}
          <text
            x="45"
            y="29"
            fill="#00529C"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="0.02em"
          >
            BANK BRI
          </text>
          <rect x="45" y="33" width="96" height="2.2" rx="1.1" fill="#00529C" opacity="0.22" />
        </svg>
      );

    case 'mandiri':
      return (
        <svg
          viewBox="0 0 176 44"
          className={`${sizeClass} ${className}`}
          role="img"
          aria-label="Logo Bank Mandiri"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Iconic Mandiri Sweeping Golden Ribbon Above Wordmark */}
          <path
            d="M72 13.5C96 4.5 130 3.5 162 11.5C136 8.2 104 10.2 76 17.2L72 13.5Z"
            fill="#FFB700"
          />
          <path
            d="M84 15.8C106 9.8 134 9.5 157 14.5C136 12.2 111 13.5 87 18.2L84 15.8Z"
            fill="#003D79"
            opacity="0.25"
          />
          {/* Iconic lowercase bold navy mandiri wordmark */}
          <text
            x="8"
            y="34"
            fill="#003D79"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="26"
            letterSpacing="-0.03em"
          >
            mandiri
          </text>
        </svg>
      );

    case 'bni':
      return (
        <svg
          viewBox="0 0 156 44"
          className={`${sizeClass} ${className}`}
          role="img"
          aria-label="Logo Bank BNI"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Iconic BNI 46 Emblem + Bold Deep Teal Wordmark */}
          <rect x="4" y="8" width="38" height="28" rx="4" fill="#F15A22" />
          <text
            x="23"
            y="28"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="17"
            letterSpacing="-0.03em"
          >
            46
          </text>
          <text
            x="50"
            y="31"
            fill="#005E6A"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="27"
            letterSpacing="0.03em"
          >
            BNI
          </text>
          <rect x="51" y="34.5" width="54" height="2.5" rx="1.25" fill="#F15A22" />
        </svg>
      );
  }
};
