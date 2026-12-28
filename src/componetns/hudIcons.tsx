import React from 'react';
import type { ResourceType } from './VillageMap';

interface IconProps {
  className?: string;
  size?: number;
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
  focusable: false as const,
});

export const CrestIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3L4.5 6.2V11.6C4.5 16.4 7.7 20.1 12 21.5C16.3 20.1 19.5 16.4 19.5 11.6V6.2L12 3Z" />
    <path d="M12 6.8C10.5 9.2 10.5 12.6 12 16.5C13.5 12.6 13.5 9.2 12 6.8Z" fill="currentColor" fillOpacity="0.28" />
    <path d="M8.5 12.2C9.8 12.4 11 13.6 12 15.8C13 13.6 14.2 12.4 15.5 12.2" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6 9L12 15L18 9" />
  </svg>
);

export const WoodIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <ellipse cx="7.5" cy="12" rx="3" ry="5" />
    <path d="M7.5 7H17C18.7 7 20 9.2 20 12C20 14.8 18.7 17 17 17H7.5" />
    <path d="M11 10.5H15.5M12 13.8H16.5" strokeOpacity="0.65" />
  </svg>
);

export const ClayIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 17.5H20L18 11.5L14 13L11.5 6.5L7.5 9.5L4 17.5Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M7.5 17.5L10.5 13.5L13.5 17.5" strokeOpacity="0.65" />
  </svg>
);

export const IronIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4.5 14.5L9.5 8.5H19.5L14.5 14.5H4.5Z" fill="currentColor" fillOpacity="0.22" />
    <path d="M4.5 14.5L6.2 17.5H16.2L19.5 11.5V8.5" />
    <path d="M14.5 14.5L16.2 17.5" />
  </svg>
);

export const CropIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 20V5" />
    <path d="M12 15C9.5 15 7.5 13.5 7 11C9.5 11 11.5 12.5 12 15Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 11C9.5 11 7.8 9.4 7.5 7C10 7.1 11.6 8.6 12 11Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 15C14.5 15 16.5 13.5 17 11C14.5 11 12.5 12.5 12 15Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 11C14.5 11 16.2 9.4 16.5 7C14 7.1 12.4 8.6 12 11Z" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

export const ResourceGlyph: React.FC<IconProps & { type: ResourceType }> = ({ type, ...props }) => {
  switch (type) {
    case 'wood':
      return <WoodIcon {...props} />;
    case 'clay':
      return <ClayIcon {...props} />;
    case 'iron':
      return <IronIcon {...props} />;
    case 'crop':
      return <CropIcon {...props} />;
  }
};

export const MailIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" fill="currentColor" fillOpacity="0.16" />
    <path d="M3.5 6.5L12 13L20.5 6.5" />
  </svg>
);

export const ReportIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6 3.5H15L19 7.5V20.5H6V3.5Z" fill="currentColor" fillOpacity="0.16" />
    <path d="M14.5 3.5V8H19" />
    <path d="M9 12H16M9 15.5H14" />
  </svg>
);

export const SettingsIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15A1.7 1.7 0 0 0 19.7 16.8L19.8 16.9A2 2 0 1 1 17 19.7L16.9 19.6A1.7 1.7 0 0 0 15.1 19.3A1.7 1.7 0 0 0 14.1 20.8V21A2 2 0 1 1 10.1 21V20.9A1.7 1.7 0 0 0 9 19.3A1.7 1.7 0 0 0 7.2 19.6L7.1 19.7A2 2 0 1 1 4.3 16.9L4.4 16.8A1.7 1.7 0 0 0 4.7 15A1.7 1.7 0 0 0 3.2 14H3A2 2 0 1 1 3 10H3.1A1.7 1.7 0 0 0 4.7 8.9A1.7 1.7 0 0 0 4.4 7.1L4.3 7A2 2 0 1 1 7.1 4.2L7.2 4.3A1.7 1.7 0 0 0 9 4.6H9.1A1.7 1.7 0 0 0 10.1 3.1V3A2 2 0 1 1 14.1 3V3.1A1.7 1.7 0 0 0 15.1 4.6A1.7 1.7 0 0 0 16.9 4.3L17 4.2A2 2 0 1 1 19.8 7L19.7 7.1A1.7 1.7 0 0 0 19.4 8.9V9A1.7 1.7 0 0 0 20.9 10H21A2 2 0 1 1 21 14H20.9A1.7 1.7 0 0 0 19.4 15Z" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="8.2" r="3.6" fill="currentColor" fillOpacity="0.2" />
    <path d="M5 19.5C5.6 15.8 8.5 13.5 12 13.5C15.5 13.5 18.4 15.8 19 19.5" fill="currentColor" fillOpacity="0.16" />
  </svg>
);

export const GalaxyIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-22 12 12)" />
    <ellipse cx="12" cy="12" rx="5.5" ry="2.2" transform="rotate(-22 12 12)" strokeOpacity="0.7" />
    <circle cx="12" cy="12" r="1.8" fill="currentColor" />
  </svg>
);

export const AlertCircleIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12.5" />
    <circle cx="12" cy="16" r="0.8" fill="currentColor" />
  </svg>
);

export const SwordsIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 19L19 5M15 5H19V9" />
    <path d="M19 19L5 5M5 9V5H9" />
    <path d="M6.5 14.5L9.5 17.5M14.5 17.5L17.5 14.5" />
  </svg>
);

export const UsersIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="9.2" cy="8.5" r="2.8" fill="currentColor" fillOpacity="0.2" />
    <path d="M4.2 18.5C4.6 15.6 6.6 13.8 9.2 13.8C11.8 13.8 13.8 15.6 14.2 18.5" />
    <circle cx="16.2" cy="9.2" r="2.1" />
    <path d="M15.4 14.1C17.4 14.3 19.2 15.8 19.6 18.2" />
  </svg>
);

export const ExpeditionIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 12L19 5L14 20L11 13L4 12Z" fill="currentColor" fillOpacity="0.18" />
  </svg>
);

export const MerchantIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="4" y="8" width="16" height="11" rx="2" fill="currentColor" fillOpacity="0.16" />
    <path d="M8.5 8V6.2C8.5 5.5 9.1 5 9.8 5H14.2C14.9 5 15.5 5.5 15.5 6.2V8" />
    <path d="M4 13H20" strokeOpacity="0.6" />
  </svg>
);

export const InfantryIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="10.5" cy="6.5" r="2.5" fill="currentColor" fillOpacity="0.22" />
    <path d="M7 19L8 11.5L13 11.5L14 19" fill="currentColor" fillOpacity="0.18" />
    <path d="M17 4.5V19" />
    <path d="M15.5 6L17 4L18.5 6" />
  </svg>
);

export const ShieldUnitIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12.5" cy="6.5" r="2.5" fill="currentColor" fillOpacity="0.22" />
    <path d="M10.5 11.5L15 11.5L16 19H9.5" />
    <path d="M6.5 10.5C6.5 10.5 9.8 10.5 9.8 13.5C9.8 16.5 6.5 18.2 6.5 18.2C6.5 18.2 4.2 16.5 4.2 13.5C4.2 10.5 6.5 10.5 6.5 10.5Z" fill="currentColor" fillOpacity="0.25" />
  </svg>
);

export const CavalryIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 18V13.5L9.5 11.5L12.5 7.5L15.5 8.5L14.5 11L18.5 13V18" fill="currentColor" fillOpacity="0.18" />
    <path d="M10 11.5L10.5 6.5" />
    <circle cx="11" cy="5" r="1.5" fill="currentColor" />
  </svg>
);

export const CatapultIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="7" cy="17.5" r="2.2" />
    <circle cx="17" cy="17.5" r="2.2" />
    <path d="M4.5 15H19.5" />
    <path d="M13 15L7 6.5" />
    <circle cx="6.2" cy="6" r="1.6" fill="currentColor" />
  </svg>
);

export const RamIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 13.5L8.5 9H16L20 13.5H4Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M5 15.5H19" />
    <circle cx="8" cy="18" r="1.8" />
    <circle cx="16" cy="18" r="1.8" />
  </svg>
);

export const ScoutIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10 5C14.5 8 15 16 10 19" />
    <path d="M10 5V19" strokeOpacity="0.5" />
    <path d="M6 12H18.5M16 9.5L19 12L16 14.5" />
  </svg>
);

export const BuildingIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 19.5H20" />
    <path d="M5.5 19.5V10.5L9.5 10.5V7.5L12 5L14.5 7.5V10.5H18.5V19.5" fill="currentColor" fillOpacity="0.18" />
    <path d="M10.5 19.5V15H13.5V19.5" />
  </svg>
);

export const AcademyIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 9.5L12 5L20 9.5H4Z" fill="currentColor" fillOpacity="0.22" />
    <path d="M6.5 9.5V17.5M10.2 9.5V17.5M13.8 9.5V17.5M17.5 9.5V17.5" />
    <path d="M4 19.5H20M5 17.5H19" />
  </svg>
);

export const RankBadgeIcon: React.FC<IconProps> = ({ size = 26, className }) => (
  <svg {...baseProps(size, className)}>
    <path
      d="M12 3.5L13.3 6.1L16.2 6.5L14.1 8.5L14.6 11.4L12 10L9.4 11.4L9.9 8.5L7.8 6.5L10.7 6.1L12 3.5Z"
      fill="currentColor"
      fillOpacity="0.35"
    />
    <path d="M6.5 13.5L12 16.5L17.5 13.5" />
    <path d="M6.5 17.5L12 20.5L17.5 17.5" />
  </svg>
);

export const PulseIcon: React.FC<IconProps> = ({ size = 28, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M2 12H6.5L8.5 7.5L11.5 17L14.5 5.5L17 14L18.5 12H22" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps> = ({ size = 14, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M20 11A8 8 0 0 0 6.5 6.5L4 9" />
    <path d="M4 4V9H9" />
    <path d="M4 13A8 8 0 0 0 17.5 17.5L20 15" />
    <path d="M20 20V15H15" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M19 12H5" />
    <path d="M11 6L5 12L11 18" />
  </svg>
);

export const HelmetIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 13A7 7 0 0 1 19 13V17.5H15.5V14H8.5V17.5H5V13Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 6V12" />
  </svg>
);

export const ArmorIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M8 5L12 7L16 5L19 7.5L17 11.5V19H7V11.5L5 7.5L8 5Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 7V19" strokeOpacity="0.6" />
  </svg>
);

export const SwordIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M18.5 4.5L19.5 5.5L10.5 14.5L9.5 13.5L18.5 4.5Z" fill="currentColor" fillOpacity="0.25" />
    <path d="M7.5 11.5L12.5 16.5" />
    <path d="M5 19L8.5 15.5" />
  </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 4L5.5 6.8V12C5.5 16.2 8.2 19.3 12 20.5C15.8 19.3 18.5 16.2 18.5 12V6.8L12 4Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M12 7V17.5M8.5 11H15.5" strokeOpacity="0.65" />
  </svg>
);

export const BootsIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6.5 5.5H11V14L14.5 15.5V18.5H6.5V5.5Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M14 7.5H17.5V15L20 16.2V18.5H14" strokeOpacity="0.75" />
  </svg>
);

export const MountIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M7 19V12.5L9 7.5L13 5L15 7.5L18 9.5L16 12.5L13.5 12L14 19" fill="currentColor" fillOpacity="0.2" />
    <circle cx="12.5" cy="8.2" r="0.8" fill="currentColor" />
  </svg>
);

export const PotionIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10 4H14M11 4V7.5L7 13.5C6.4 14.5 7.1 16 8.3 16H15.7C16.9 16 17.6 14.5 17 13.5L13 7.5V4" fill="currentColor" fillOpacity="0.2" />
    <path d="M8.5 19H15.5" strokeOpacity="0.5" />
  </svg>
);

export const CageIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="5" y="5.5" width="14" height="13" rx="1.5" fill="currentColor" fillOpacity="0.16" />
    <path d="M9.5 5.5V18.5M14.5 5.5V18.5M5 12H19" />
  </svg>
);

export const ScrollIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M7 6.5C7 5.4 7.9 4.5 9 4.5H17.5C18.6 4.5 19.5 5.4 19.5 6.5V15.5C19.5 16.6 18.6 17.5 17.5 17.5H7V6.5Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M7 14.5H5.5C4.7 14.5 4 15.2 4 16V17.5C4 18.3 4.7 19 5.5 19H16.5" />
    <path d="M10.5 9H16M10.5 12.5H14.5" />
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5.5 5.5H16.5C17.6 5.5 18.5 6.4 18.5 7.5V18.5H7.5C6.4 18.5 5.5 17.6 5.5 16.5V5.5Z" fill="currentColor" fillOpacity="0.2" />
    <path d="M5.5 15.5H18.5" />
    <path d="M10 9.5H14.5" />
  </svg>
);

export const WrenchIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M14.7 6.3A4 4 0 0 0 9.3 11.7L4.8 16.2A1.5 1.5 0 0 0 6.9 18.3L11.4 13.8A4 4 0 0 0 16.8 8.4L14.5 10.7L12.4 8.6L14.7 6.3Z" fill="currentColor" fillOpacity="0.2" />
  </svg>
);
