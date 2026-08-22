import React from 'react';
import { useCountUp } from '../../hooks/useCountUp';

export function StatCounter({ label, value, suffix = '', isDecimal = false, color = 'cyan' }) {
  const { displayValue, elementRef } = useCountUp(value, isDecimal);

  return (
    <div className="stat-item" ref={elementRef}>
      <span className={`stat-value ${color}`}>
        {displayValue}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
