import React from 'react';
import { 
  Users, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp,
  MoreVertical
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {
  const kpiData = [
    { title: 'Total Active Cases', value: '142', delta: '+12%', type: 'up' },
    { title: 'Avg. Processing Time', value: '14.2 min', delta: '-8%', type: 'down' },
    { title: 'Flagged Cases', value: '28', delta: '+5', type: 'up', color: 'var(--warning-amber)' },
    { title: 'Decisions (This Month)', value: '312', delta: '+18%', type: 'up' },
  ];

  const caseQueue = [
    { id: '1', name: 'Zodiac Infra Projects Ltd', cin: 'L70101MH2008PLC177726', sector: 'Infrastructure', amountValue: 45.6, status: 'Processing', score: 72, updated: '2h ago' },
    { id: '2', name: 'Global Pharma Solutions', cin: 'L24230KA1995PLC018903', sector: 'Pharmaceuticals', amountValue: 12.8, status: 'Approved', score: 88, updated: '5h ago' },
    { id: '3', name: 'Hind Steels & Alloys', cin: 'L27100GJ1972PLC002143', sector: 'Manufacturing', amountValue: 32.4, status: 'Under Review', score: 58, updated: '1d ago' },
    { id: '4', name: 'Evergreen Logistics', cin: 'L60200DL2010PLC204481', sector: 'Logistics', amountValue: 8.2, status: 'Awaiting Input', score: 65, updated: '2d ago' },
    { id: '5', name: 'Mudra Microfinance', cin: 'L65921TG2003PLC041485', sector: 'Financial Services', amountValue: 24.5, status: 'Rejected', score: 42, updated: '3d ago' },
  ];

  const sectorData = [
    { name: 'Infra', value: 35 },
    { name: 'Pharma', value: 25 },
    { name: 'Mfg', value: 20 },
    { name: 'Logistics', value: 15 },
    { name: 'FinServ', value: 5 },
  ];

  const COLORS = ['#1A56DB', '#0F2B5B', '#059669', '#D97706', '#DC2626'];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved': return <span className="badge badge-success">Approved</span>;
      case 'Rejected': return <span className="badge badge-danger">Rejected</span>;
      case 'Processing': return <span className="badge badge-info animate-pulse-subtle">Processing</span>;
      case 'Under Review': return <span className="badge badge-warning">Under Review</span>;
      case 'Awaiting Input': return <span className="badge">Awaiting Input</span>;
      default: return null;
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--success-green)';
    if (score >= 60) return '#eab308'; // yellow
    if (score >= 40) return 'var(--warning-amber)';
    return 'var(--reject-red)';
  };

  return (
    <div className="page-container">
      <div style={{ marginBottom: 'var(--s-xl)' }}>
        <h1 style={{ fontSize: '32px', marginBottom: 'var(--s-xs)' }}>Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Rajesh. You have 12 cases pending your review.</p>
      </div>

      <div className="grid-cols-4" style={{ marginBottom: 'var(--s-2xl)' }}>
        {kpiData.map((kpi, idx) => (
          <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>{kpi.title}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-sm)' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: kpi.color || 'inherit' }}>{kpi.value}</div>
              <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', color: kpi.type === 'up' ? 'var(--success-green)' : 'var(--reject-red)' }}>
                {kpi.type === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {kpi.delta}
              </div>
            </div>
            <div style={{ marginTop: 'auto', borderTop: '1px solid #f1f5f9', paddingTop: 'var(--s-sm)', fontSize: '11px', color: 'var(--text-muted)' }}>
              vs. last 30 days
            </div>
          </div>
        ))}
      </div>

      <div className="grid-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: 'var(--s-lg)', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '16px' }}>My Case Queue</h3>
              <div style={{ display: 'flex', gap: 'var(--s-sm)' }}>
                <div style={{ padding: '6px 12px', background: '#f1f5f9', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>All Status</div>
                <div style={{ padding: '6px 12px', background: '#f1f5f9', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}>Recent</div>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                    <th style={{ padding: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>COMPANY NAME</th>
                    <th style={{ padding: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>SECTOR</th>
                    <th style={{ padding: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>AMOUNT (₹CR)</th>
                    <th style={{ padding: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>SCORE</th>
                    <th style={{ padding: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>STATUS</th>
                    <th style={{ padding: '16px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {caseQueue.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }}>
                      <td style={{ padding: '16px' }}>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{item.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.cin}</div>
                      </td>
                      <td style={{ padding: '16px', fontSize: '13px' }}>{item.sector}</td>
                      <td style={{ padding: '16px', fontWeight: 500 }} className="mono">₹{item.amountValue.toFixed(1)} Cr</td>
                      <td style={{ padding: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)' }}>
                          <div style={{ width: '40px', height: '4px', background: '#e5e7eb', borderRadius: '2px' }}>
                            <div style={{ width: `${item.score}%`, height: '100%', background: getScoreColor(item.score), borderRadius: '2px' }}></div>
                          </div>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: getScoreColor(item.score) }}>{item.score}</span>
                        </div>
                      </td>
                      <td style={{ padding: '16px' }}>{getStatusBadge(item.status)}</td>
                      <td style={{ padding: '16px' }}><MoreVertical size={16} color="var(--text-muted)" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: 'var(--s-md)', textAlign: 'center', borderTop: '1px solid #f1f5f9' }}>
               <span style={{ fontSize: '12px', color: 'var(--brand-blue)', fontWeight: 600, cursor: 'pointer' }}>View All Cases</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: 'var(--s-lg)' }}>Sector Exposure</h3>
            <div style={{ height: '240px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sectorData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={70} style={{ fontSize: '12px' }} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="value" fill="var(--brand-blue)" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '16px', marginBottom: 'var(--s-lg)' }}>Risk Distribution</h3>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-sm)', justifyContent: 'center', marginTop: 'var(--s-md)' }}>
              {['Low', 'Medium', 'High'].map((label, idx) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: COLORS[idx] }}></div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
