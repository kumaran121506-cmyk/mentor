import React from 'react';
import { MENTOR_PROFILE } from '../../data/initialStudents';
import { UserCheck, Mail, Phone, Building2, IdCard, GraduationCap, Users, Award } from 'lucide-react';

export const MentorProfileCard = () => {
  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header Profile Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ position: 'relative' }}>
          <img 
            src={MENTOR_PROFILE.avatar} 
            alt={MENTOR_PROFILE.name} 
            style={{ 
              width: '72px', 
              height: '72px', 
              borderRadius: '50%', 
              objectFit: 'cover',
              border: '3px solid var(--color-primary)',
              boxShadow: '0 0 18px var(--color-primary-glow)'
            }} 
          />
          <span style={{
            position: 'absolute',
            bottom: '2px',
            right: '2px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: '#10b981',
            border: '2px solid var(--bg-app)'
          }} title="Active Status" />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {MENTOR_PROFILE.name}
            </h2>
            <span className="badge badge-completed" style={{ fontSize: '0.72rem' }}>
              {MENTOR_PROFILE.role}
            </span>
          </div>

          <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-primary)', marginTop: '0.15rem' }}>
            {MENTOR_PROFILE.department}
          </p>

          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
            <Building2 size={14} color="var(--text-muted)" /> {MENTOR_PROFILE.college}
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '0.85rem',
        background: 'rgba(255,255,255,0.03)',
        padding: '1rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <IdCard size={18} color="#3b82f6" />
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Employee ID</span>
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{MENTOR_PROFILE.employeeId}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Mail size={18} color="#3b82f6" />
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Email Address</span>
            <a href={`mailto:${MENTOR_PROFILE.email}`} style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>
              {MENTOR_PROFILE.email}
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Phone size={18} color="#10b981" />
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Phone Contact</span>
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{MENTOR_PROFILE.phone}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Users size={18} color="#8b5cf6" />
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Mentees Assigned</span>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#8b5cf6' }}>
              {MENTOR_PROFILE.studentsAssigned} Students
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
