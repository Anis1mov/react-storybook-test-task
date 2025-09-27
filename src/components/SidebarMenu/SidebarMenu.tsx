import React, { useState, useEffect, useRef } from 'react';
import './SidebarMenu.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  href?: string;
  children?: MenuItem[];
  disabled?: boolean;
}

export interface SidebarMenuProps {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  className?: string;
  onItemClick?: (item: MenuItem) => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isOpen,
  onClose,
  title = 'Меню',
  className = '',
  onItemClick,
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.disabled) return;

    if (item.children && item.children.length > 0) {
      toggleExpanded(item.id);
    } else {
      setActiveItem(item.id);
      if (onItemClick) {
        onItemClick(item);
      }
      if (item.href) {
        window.location.href = item.href;
      }
    }
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const isExpanded = expandedItems.has(item.id);
    const isActive = activeItem === item.id;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id} className="sidebar-menu__item">
        <div
          className={`sidebar-menu__item-content ${
            isActive ? 'sidebar-menu__item-content--active' : ''
          } ${item.disabled ? 'sidebar-menu__item-content--disabled' : ''}`}
          style={{ paddingLeft: `${16 + level * 20}px` }}
          onClick={() => handleItemClick(item)}
        >
          {item.icon && (
            <span className="sidebar-menu__item-icon">{item.icon}</span>
          )}
          <span className="sidebar-menu__item-label">{item.label}</span>
          {hasChildren && (
            <span
              className={`sidebar-menu__item-arrow ${
                isExpanded ? 'sidebar-menu__item-arrow--expanded' : ''
              }`}
            >
              ▶
            </span>
          )}
        </div>

        {hasChildren && (
          <div
            className={`sidebar-menu__submenu ${
              isExpanded ? 'sidebar-menu__submenu--expanded' : ''
            }`}
          >
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="sidebar-menu__overlay" onClick={onClose} />}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`sidebar-menu ${isOpen ? 'sidebar-menu--open' : ''} ${className}`}
      >
        <div className="sidebar-menu__header">
          <h2 className="sidebar-menu__title">{title}</h2>
          <button
            className="sidebar-menu__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="sidebar-menu__content">
          {items.map(item => renderMenuItem(item))}
        </div>
      </div>
    </>
  );
};
