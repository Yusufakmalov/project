import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Stage from './components/Stage';
import { NavItem, PhenomenonType } from './types';
import { Activity, Flame, Zap, Sun } from 'lucide-react';

const NAV_ITEMS: NavItem[] = [
  {
    id: PhenomenonType.MECHANICAL,
    label: 'MECHANICAL',
    icon: Activity,
    description: 'Motion & Forces',
    color: 'bg-indigo-600',
  },
  {
    id: PhenomenonType.THERMAL,
    label: 'THERMAL',
    icon: Flame,
    description: 'Heat Energy',
    color: 'bg-red-500',
  },
  {
    id: PhenomenonType.ELECTRICAL,
    label: 'ELECTRICAL',
    icon: Zap,
    description: 'Charge & Current',
    color: 'bg-yellow-500',
  },
  {
    id: PhenomenonType.OPTICAL,
    label: 'OPTICAL',
    icon: Sun,
    description: 'Light & Optics',
    color: 'bg-orange-400',
  },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PhenomenonType>(PhenomenonType.MECHANICAL);

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-50 text-slate-900 font-sans">
      <Navigation items={NAV_ITEMS} activeTab={activeTab} onTabChange={setActiveTab} />
      <Stage activeTab={activeTab} />
    </div>
  );
};

export default App;

