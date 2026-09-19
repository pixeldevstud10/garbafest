import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { EVENT } from '../../lib/constants';

interface CountdownTimerProps {
  className?: string;
}

const TimeSegment: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const display = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center min-w-[3.5rem] sm:min-w-[4.5rem]">
      <span className="font-mono text-3xl sm:text-5xl md:text-6xl text-gold-gradient font-bold tracking-tight drop-shadow-sm">
        {display}
      </span>
      <span className="text-[#8C5832] text-[10px] sm:text-xs font-mono uppercase tracking-widest mt-1 font-bold">
        {label}
      </span>
    </div>
  );
};

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ className }) => {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(EVENT.dateISO);

  if (isExpired) {
    return (
      <div className={`text-center ${className ?? ''}`}>
        <p className="font-display text-2xl sm:text-4xl text-garba-gold font-bold tracking-widest">
          THE EVENT IS NOW LIVE!
        </p>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-2 sm:gap-4 md:gap-6 ${className ?? ''}`}>
      <TimeSegment value={days} label="Days" />
      <span className="font-mono text-xl sm:text-3xl md:text-4xl text-[#D97706]/70 pb-5 font-bold">:</span>
      <TimeSegment value={hours} label="Hours" />
      <span className="font-mono text-xl sm:text-3xl md:text-4xl text-[#D97706]/70 pb-5 font-bold">:</span>
      <TimeSegment value={minutes} label="Minutes" />
      <span className="font-mono text-xl sm:text-3xl md:text-4xl text-[#D97706]/70 pb-5 font-bold">:</span>
      <TimeSegment value={seconds} label="Seconds" />
    </div>
  );
};
