import React from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-md)' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 600 }}>INTELLI-CREDIT</h1>
        <div style={{ padding: '2px 8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '10px', opacity: 0.8 }}>PRE-ALPHA</div>
      </div>
      
      <div style={{ flex: 1, maxWidth: '400px', display: 'flex', alignItems: 'center' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: 'rgba(255,255,255,0.1)', 
          padding: '8px 16px', 
          borderRadius: '20px', 
          gap: 'var(--s-sm)', 
          width: '100%',
          opacity: 0.8
        }}>
          <Search size={16} />
          <input 
            type="text" 
            placeholder="Search CIN, company name..." 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'white', 
              outline: 'none', 
              width: '100%',
              fontSize: '13px'
            }} 
          />
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-lg)' }}>
        <Bell size={20} style={{ cursor: 'pointer', opacity: 0.8 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', cursor: 'pointer' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', fontWeight: 600 }}>Rajesh Kumar</div>
            <div style={{ fontSize: '10px', opacity: 0.6 }}>Senior Credit Manager</div>
          </div>
          <div style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--brand-blue)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <User size={18} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
