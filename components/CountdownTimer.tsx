
import React from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { Promotion } from '../types';

interface CountdownTimerProps {
  promotion: Promotion;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ promotion }) => {
  if (!promotion.isActive || !promotion.endDate || !promotion.startDate) return null;
  
  const now = new Date().getTime();
  const startTime = new Date(promotion.startDate).getTime();
  const endTime = new Date(promotion.endDate).getTime();

  if (now < startTime || now > endTime) return null;

  const { days, hours, minutes, seconds, isExpired } = useCountdown(promotion.endDate);

  if (isExpired) return null;

  const TimeBlock: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <span className="text-2xl md:text-3xl font-bold text-brand-primary">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs text-gray-500 uppercase">{label}</span>
    </div>
  );

  return (
    <div className="bg-yellow-100 border-2 border-dashed border-yellow-400 rounded-lg p-4 my-6 text-center">
      <h3 className="text-xl font-bold text-brand-primary mb-2">{promotion.title || 'Offre en cours'}</h3>
      <div className="flex justify-center items-center space-x-4 my-3">
        <TimeBlock value={days} label="Jours" />
        <span className="text-2xl font-bold text-brand-primary">:</span>
        <TimeBlock value={hours} label="Heures" />
        <span className="text-2xl font-bold text-brand-primary">:</span>
        <TimeBlock value={minutes} label="Min" />
        <span className="text-2xl font-bold text-brand-primary">:</span>
        <TimeBlock value={seconds} label="Sec" />
      </div>
      {promotion.urgencyText && <p className="text-brand-primary font-semibold mt-2 animate-pulse">{promotion.urgencyText}</p>}
    </div>
  );
};

export default CountdownTimer;
