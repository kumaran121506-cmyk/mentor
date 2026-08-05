import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export const MiniCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 5)); // Aug 2026

  const daysInMonth = 31;
  const startDayOffset = 6; // Saturday start for August 2026
  const activeDay = 5; // 5th Aug

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const cells = [];
  for (let i = 0; i < startDayOffset; i++) {
    cells.push(<div key={`empty-${i}`} className="calendar-day-cell" style={{ opacity: 0.2 }}></div>);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const isActive = day === activeDay;
    const hasEvent = [5, 12, 18, 25].includes(day);
    cells.push(
      <div 
        key={day} 
        className={`calendar-day-cell ${isActive ? 'active' : ''} ${hasEvent ? 'has-event' : ''}`}
      >
        {day}
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <div className="card-header" style={{ padding: '0 0 0.75rem 0', borderBottom: '1px solid var(--glass-border)' }}>
        <h3 className="card-title" style={{ fontSize: '0.95rem' }}>
          <CalendarIcon size={18} color="#06b6d4" /> August 2026
        </h3>
        <div style={{ display: 'flex', gap: '0.2rem' }}>
          <button className="btn-glass btn-icon" style={{ width: '26px', height: '26px', padding: 0 }}><ChevronLeft size={14} /></button>
          <button className="btn-glass btn-icon" style={{ width: '26px', height: '26px', padding: 0 }}><ChevronRight size={14} /></button>
        </div>
      </div>

      <div className="calendar-grid">
        {daysOfWeek.map((d, idx) => (
          <div key={idx} className="calendar-day-header">{d}</div>
        ))}
        {cells}
      </div>
    </div>
  );
};
