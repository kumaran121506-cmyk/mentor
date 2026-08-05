import React from 'react';
import { MENTOR_DATA } from '../data/studentData';
import { UserCheck, Mail, Phone, Building2, IdCard, GraduationCap, Users } from 'lucide-react';

export const MentorCard = () => {
  return (
    <div className="card mentor-card">
      <div className="mentor-header">
        <div className="mentor-title-wrapper">
          <h1 className="mentor-name">{MENTOR_DATA.name}</h1>
          <span className="mentor-role-badge">{MENTOR_DATA.role}</span>
        </div>
        <p className="mentor-dept">{MENTOR_DATA.department}</p>
        <p className="mentor-college">
          <Building2 size={16} /> {MENTOR_DATA.college}
        </p>
      </div>

      <div className="mentor-details-grid">
        <div className="info-item">
          <span className="info-icon"><IdCard size={18} /></span>
          <div>
            <span className="info-label">Employee ID</span>
            <span className="info-value">{MENTOR_DATA.employeeId}</span>
          </div>
        </div>

        <div className="info-item">
          <span className="info-icon"><Mail size={18} /></span>
          <div>
            <span className="info-label">Email Address</span>
            <a href={`mailto:${MENTOR_DATA.email}`} className="info-value link-blue">
              {MENTOR_DATA.email}
            </a>
          </div>
        </div>

        <div className="info-item">
          <span className="info-icon"><Phone size={18} /></span>
          <div>
            <span className="info-label">Phone Contact</span>
            <span className="info-value">{MENTOR_DATA.phone}</span>
          </div>
        </div>

        <div className="info-item">
          <span className="info-icon"><Users size={18} /></span>
          <div>
            <span className="info-label">Students Assigned</span>
            <span className="info-value highlight-blue">
              {MENTOR_DATA.studentsAssigned} Students
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
