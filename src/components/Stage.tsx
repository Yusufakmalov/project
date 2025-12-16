import React from 'react';
import { PhenomenonType } from '../types';
import MechanicalSim from './simulations/MechanicalSim';
import ThermalSim from './simulations/ThermalSim';
import ElectricalSim from './simulations/ElectricalSim';
import OpticalSim from './simulations/OpticalSim';

interface StageProps {
  activeTab: PhenomenonType;
}

const Stage: React.FC<StageProps> = ({ activeTab }) => {
  return (
    <main className="flex-1 relative w-full h-[calc(100vh-80px)] overflow-hidden">
      {/* Using key to force remount so simulations reset cleanly on tab switch */}
      <div key={activeTab} className="w-full h-full animate-fade-in">
        {activeTab === PhenomenonType.MECHANICAL && <MechanicalSim />}
        {activeTab === PhenomenonType.THERMAL && <ThermalSim />}
        {activeTab === PhenomenonType.ELECTRICAL && <ElectricalSim />}
        {activeTab === PhenomenonType.OPTICAL && <OpticalSim />}
      </div>
    </main>
  );
};

export default Stage;

