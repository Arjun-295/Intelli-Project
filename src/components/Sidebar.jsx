import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusSquare, 
  BarChart2, 
  FileText, 
  Settings, 
  ChevronRight,
  Database
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'New Application', path: '/new-application', icon: <PlusSquare size={20} /> },
    { name: 'Analysis Hub', path: '/analysis', icon: <Database size={20} /> },
    { name: 'Appraisal', path: '/appraisal', icon: <BarChart2 size={20} /> },
    { name: 'Reports', path: '/reports', icon: <FileText size={20} /> },
    { name: 'Admin', path: '/admin', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo mb-l" style={{ padding: '0 0 var(--s-lg) 0' }}>
        <div style={{ backgroundColor: 'white', color: 'var(--primary-navy)', padding: '4px', borderRadius: '4px' }}>IC</div>
      </div>
      <nav style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              padding: '12px 22px',
              textDecoration: 'none',
              color: isActive ? 'var(--brand-blue)' : 'rgba(255,255,255,0.7)',
              borderLeft: isActive ? '3px solid var(--brand-blue)' : '3px solid transparent',
              backgroundColor: isActive ? 'rgba(26, 86, 219, 0.1)' : 'transparent',
              transition: 'var(--t-fast)',
              gap: 'var(--s-md)',
              width: '100%'
            })}
          >
            {item.icon}
            <span className="sidebar-expanded-only">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div style={{ marginTop: 'auto', padding: 'var(--s-lg) 22px', width: '100%', display: 'flex', justifyContent: 'center' }}>
        <ChevronRight size={20} style={{ opacity: 0.5 }} className="sidebar-expanded-only" />
      </div>
    </aside>
  );
};

export default Sidebar;
