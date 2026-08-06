import React from 'react';
import { Sun, Moon, Download, Printer, GraduationCap } from 'lucide-react';
import { MENTOR_NAME } from '../data/studentData';

export function Header({ darkMode, setDarkMode, onExportCSV, onExportPDF }) {
  return (
    <header className="mentor-header">
      <div className="header-backdrop"></div>
      <div className="header-container">
        <div className="header-brand">
          <div className="header-icon-wrapper">
            <GraduationCap className="header-cap-icon" size={28} />
          </div>
          <div>
            <h1 className="header-title">Dashboard – {MENTOR_NAME}</h1>
            <p className="header-subtitle">Academic Mentorship & Student Performance Tracking</p>
          </div>
        </div>

        <div className="header-actions">
          <button 
            className="action-btn csv-btn" 
            onClick={onExportCSV} 
            title="Export Student List to CSV"
            aria-label="Export CSV"
          >
            <Download size={16} />
            <span>Export CSV</span>
          </button>
          
          <button 
            className="action-btn pdf-btn" 
            onClick={onExportPDF} 
            title="Print or Save as PDF"
            aria-label="Print or Export PDF"
          >
            <Printer size={16} />
            <span>Export PDF</span>
          </button>

          <button 
            className="theme-toggle-btn" 
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={20} className="sun-icon" /> : <Moon size={20} className="moon-icon" />}
            <span className="theme-toggle-text">{darkMode ? "Light" : "Dark"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
