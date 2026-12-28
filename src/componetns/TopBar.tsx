import React, { useEffect, useRef, useState } from 'react';
import type { ResourceType } from './VillageMap';
import { formatNumber, formatRate } from './format';
import {
  ChevronDownIcon,
  CrestIcon,
  MailIcon,
  ReportIcon,
  ResourceGlyph,
  SettingsIcon,
  UserIcon,
} from './hudIcons';
import './hud.css';
import './TopBar.css';

export interface TopBarVillageOption {
  id: string;
  label: string;
  coords: string;
}

export interface ResourceSummary {
  type: ResourceType;
  label: string;
  amount: number;
  capacity: number;
  productionPerHour: number;
}

export interface FreeCropSummary {
  current: number;
  max: number;
}

export interface TopBarProps {
  villages: TopBarVillageOption[];
  activeVillageId: string;
  resources: ResourceSummary[];
  freeCrop: FreeCropSummary;
  unreadMessages?: number;
  unreadReports?: number;
  serverTime: string;
  serverName: string;
  onSelectVillage?: (villageId: string) => void;
  onMessagesClick?: () => void;
  onReportsClick?: () => void;
  onSettingsClick?: () => void;
  onProfileClick?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  villages,
  activeVillageId,
  resources,
  freeCrop,
  unreadMessages = 0,
  unreadReports = 0,
  serverTime,
  serverName,
  onSelectVillage,
  onMessagesClick,
  onReportsClick,
  onSettingsClick,
  onProfileClick,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeVillage = villages.find((v) => v.id === activeVillageId) ?? villages[0];

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isCropDeficit = freeCrop.current < 0;

  return (
    <header className="top-bar" aria-label="Górna belka surowców i nawigacji">
      <div className="top-bar__village" ref={dropdownRef}>
        <div className="top-bar__crest" aria-hidden="true">
          <CrestIcon size={26} />
        </div>
        <button
          type="button"
          className="top-bar__selector"
          aria-expanded={menuOpen}
          aria-haspopup="listbox"
          aria-label={
            activeVillage
              ? `Aktywna osada: ${activeVillage.label} (${activeVillage.coords})`
              : 'Wybierz osadę'
          }
          disabled={villages.length === 0}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="top-bar__selector-label">
            {activeVillage ? (
              <>
                <span className="top-bar__selector-name">{activeVillage.label}</span>
                <span className="top-bar__selector-dot" aria-hidden="true">▸</span>
                <span className="top-bar__selector-coords">({activeVillage.coords})</span>
              </>
            ) : (
              <span className="top-bar__selector-name">Brak osad</span>
            )}
          </span>
          <ChevronDownIcon
            size={16}
            className={`top-bar__chevron${menuOpen ? ' top-bar__chevron--open' : ''}`}
          />
        </button>

        {menuOpen && villages.length > 0 && (
          <div className="top-bar__dropdown" role="listbox" aria-label="Lista osad">
            {villages.map((village) => {
              const isSelected = village.id === activeVillageId;
              return (
                <button
                  key={village.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`top-bar__dropdown-item${isSelected ? ' top-bar__dropdown-item--active' : ''}`}
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectVillage?.(village.id);
                  }}
                >
                  <span>{village.label}</span>
                  <span className="top-bar__dropdown-coords">({village.coords})</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="top-bar__resources" role="group" aria-label="Surowce">
        {resources.map((res) => {
          const isFull = res.amount >= res.capacity && res.capacity > 0;
          return (
            <div
              key={res.type}
              className={`top-bar__resource${isFull ? ' top-bar__resource--full' : ''}`}
            >
              <span className="top-bar__resource-icon">
                <ResourceGlyph type={res.type} size={22} />
              </span>
              <div className="top-bar__resource-meta">
                <span className="top-bar__resource-label">{res.label}:</span>
                <span className="top-bar__resource-value">
                  <strong>{formatNumber(res.amount)}</strong>
                  <span className="top-bar__resource-cap"> / {formatNumber(res.capacity)}</span>
                </span>
                <span className="top-bar__resource-rate">{formatRate(res.productionPerHour)}</span>
              </div>
            </div>
          );
        })}

        <div className={`top-bar__resource top-bar__resource--crop${isCropDeficit ? ' top-bar__resource--danger' : ''}`}>
          <div className="top-bar__resource-meta">
            <span className="top-bar__resource-label">Wolne zboże:</span>
            <span className="top-bar__resource-value">
              <strong>{formatNumber(freeCrop.current)}</strong>
              <span className="top-bar__resource-cap"> / {formatNumber(freeCrop.max)}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="top-bar__actions">
        <div className="top-bar__links">
          <button type="button" className="top-bar__link-btn" onClick={onMessagesClick}>
            <MailIcon size={15} />
            <span>Wiadomości ({unreadMessages})</span>
          </button>
          <button type="button" className="top-bar__link-btn" onClick={onReportsClick}>
            <ReportIcon size={15} />
            <span>Raporty ({unreadReports})</span>
          </button>
        </div>

        <div className="top-bar__clock">
          <span className="top-bar__time">{serverTime}</span>
          <span className="top-bar__server">{serverName}</span>
        </div>

        <div className="top-bar__icon-group">
          <button
            type="button"
            className="top-bar__icon-btn"
            aria-label="Ustawienia"
            onClick={onSettingsClick}
          >
            <SettingsIcon size={20} />
          </button>
          <button
            type="button"
            className="top-bar__icon-btn"
            aria-label="Profil gracza"
            onClick={onProfileClick}
          >
            <UserIcon size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};
