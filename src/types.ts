import { LucideIcon } from 'lucide-react';

export enum PhenomenonType {
  MECHANICAL = 'MECHANICAL',
  THERMAL = 'THERMAL',
  ELECTRICAL = 'ELECTRICAL',
  OPTICAL = 'OPTICAL',
}

export interface NavItem {
  id: PhenomenonType;
  label: string;
  icon: LucideIcon;
  description: string;
  color: string;
}

export interface SimulationProps {
  isActive: boolean;
}

