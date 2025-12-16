import React from 'react';
import { NavItem, PhenomenonType } from '../types';

interface NavigationProps {
  items: NavItem[];
  activeTab: PhenomenonType;
  onTabChange: (id: PhenomenonType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ items, activeTab, onTabChange }) => {
  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 z-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex w-full justify-between items-center max-w-4xl mx-auto">
            {items.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`group flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ease-in-out min-w-[100px]
                    ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105'
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                    }`}
                >
                  <Icon
                    size={24}
                    className={`mb-1 transition-transform duration-300 ${
                      isActive ? 'scale-110' : 'group-hover:scale-110'
                    }`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span
                    className={`text-xs font-semibold tracking-wider ${
                      isActive ? 'text-white' : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

