import React, { useState } from "react";
import "./SidebarMenu.css";

export interface MenuItem {
  id: string  ;
  label: string;
  subItems?: MenuItem[]; 
}

interface SidebarMenuProps {
  items: MenuItem[];
  open: boolean;
  onClose?: () => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ items, open, onClose }) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderItems = (menuItems: MenuItem[], level = 0) => (
    <ul className={`menu-level menu-level-${level}`}>
      {menuItems.map((item) => (
        <li key={item.id}>
          <div
            className={`menu-item ${expandedItems[item.id] ? "open" : ""}`}
            onClick={() => item.subItems && toggleSubmenu(item.id)}
          >
            {item.label}
            {item.subItems && <span>{expandedItems[item.id] ? "▾" : "▸"}</span>}
          </div>
          {item.subItems && expandedItems[item.id] && renderItems(item.subItems, level + 1)}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`sidebar ${open ? "open" : ""}`}>
        {renderItems(items)}
      </div>
    </>
  );
};
