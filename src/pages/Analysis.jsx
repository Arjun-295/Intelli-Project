import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Loader2, 
  AlertTriangle,
  FileText,
  Search,
  ChevronRight,
  Plus
} from 'lucide-react';

const Analysis = () => {
  const [activeTab, setActiveTab] = useState('Financials');
  
  const pipelineSteps = [
    { name: 'Data Ingestion', status: 'complete', time: '12s' },
    { name: 'OCR & Parsing', status: 'complete', time: '45s' },
    { name: 'GST Reconciliation', status: 'complete', time: '1m 20s' },
    { name: 'Research Agent (Web)', status: 'processing', time: 'Running...' },
    { name: 'MCA/e-Courts Lookup', status: 'pending', time: '-' },
    { name: 'Score Computation', status: 'pending', time: '-' },
  ];

  const tabs = ['Financials', 'GST Analysis', 'Bank Analysis', 'Research', 'Legal'];

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--s-xl)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', marginBottom: 'var(--s-xs)' }}>
            <h1 style={{ fontSize: '32px' }}>Analysis Hub</h1>
            <span className="badge badge-info animate-pulse-subtle">Processing</span>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>Case #4810: <strong>Zodiac Infra Projects Ltd</strong></p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--s-sm)' }}>
           <button className="btn btn-secondary"><Plus size={16} /> Add Primary Insight</button>
           <button className="btn btn-primary">Refresh Data</button>
        </div>
      </div>

      <div className="grid-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
          <div className="card">
             <div style={{ display: 'flex', borderBottom: '1px solid #f1f5f9', marginBottom: 'var(--s-lg)' }}>
               {tabs.map(tab => (
                 <div 
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   style={{ 
                     padding: '12px 24px', 
                     fontSize: '14px', 
                     fontWeight: 600, 
                     cursor: 'pointer',
                     borderBottom: activeTab === tab ? '2px solid var(--brand-blue)' : '2px solid transparent',
                     color: activeTab === tab ? 'var(--brand-blue)' : 'var(--text-muted)',
                     transition: 'all 0.2s'
                   }}
                 >
                   {tab}
                 </div>
               ))}
             </div>
             
             {activeTab === 'Financials' && <FinancialsTab />}
             {activeTab !== 'Financials' && (
               <div style={{ padding: 'var(--s-2xl)', textAlign: 'center', color: 'var(--text-muted)' }}>
                 <Search size={48} strokeWidth={1} style={{ marginBottom: 'var(--s-md)', opacity: 0.5 }} />
                 <p>Processing {activeTab} information...</p>
                 <p style={{ fontSize: '12px' }}>AI is currently extracting data points from uploaded documents.</p>
               </div>
             )}
          </div>
          
          <div className="card" style={{ borderLeft: '4px solid var(--warning-amber)' }}>
            <div style={{ display: 'flex', gap: 'var(--s-md)' }}>
              <AlertTriangle color="var(--warning-amber)" />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Potential Revenue Inflation Flag</span>
                  <span className="badge badge-warning">Medium Severity</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  GSTR-3B filings show ₹124.5 Cr turnover, while operating bank statement credits show ₹112.8 Cr. Variance of 9.4% exceeds tolerance.
                </p>
                <div style={{ marginTop: 'var(--s-md)', display: 'flex', gap: 'var(--s-md)' }}>
                   <span style={{ fontSize: '11px', color: 'var(--brand-blue)', fontWeight: 600, cursor: 'pointer' }}>Examine Reconciliation</span>
                   <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, cursor: 'pointer' }}>Dismiss Flag</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
          <div className="card">
             <h3 style={{ fontSize: '16px', marginBottom: 'var(--s-lg)' }}>Processing Pipeline</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
               {pipelineSteps.map((step, idx) => (
                 <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-md)' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                     {step.status === 'complete' ? <CheckCircle2 size={20} color="var(--success-green)" /> : 
                      step.status === 'processing' ? <Loader2 size={20} color="var(--brand-blue)" className="animate-spin" /> : 
                      <Circle size={20} color="#e2e8f0" />}
                     {idx < pipelineSteps.length - 1 && <div style={{ width: '2px', height: '20px', background: '#f1f5f9', margin: '4px 0' }}></div>}
                   </div>
                   <div style={{ flex: 1 }}>
                     <div style={{ fontSize: '13px', fontWeight: 600, color: step.status === 'pending' ? 'var(--text-muted)' : 'inherit' }}>{step.name}</div>
                     <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{step.time}</div>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className="card">
             <h3 style={{ fontSize: '16px', marginBottom: 'var(--s-lg)' }}>Document Sources</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
               {['Annual Report FY24.pdf', 'GSTR_3B_2023_24.zip', 'HDFC_Statement_Mar24.pdf'].map(doc => (
                 <div key={doc} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: '#f8fafc', borderRadius: '6px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)' }}>
                     <FileText size={14} color="var(--text-secondary)" />
                     <span style={{ fontSize: '12px' }}>{doc}</span>
                   </div>
                   <ChevronRight size={14} color="var(--text-muted)" />
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FinancialsTab = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Extracted metrics from Annual Reports and ITR filings.</p>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--s-md)' }}>
      {[
        { label: 'Revenue (FY24)', value: '₹124.5 Cr', trend: '+14%' },
        { label: 'EBITDA Margin', value: '18.2%', trend: '-2.1%' },
        { label: 'Debt / Equity', value: '1.4x', trend: 'Stable' },
        { label: 'Current Ratio', value: '1.25x', trend: '+0.1x' },
        { label: 'Interest Coverage', value: '3.8x', trend: '+0.4x' },
        { label: 'Net Worth', value: '₹42.2 Cr', trend: '+8%' },
      ].map((m, idx) => (
        <div key={idx} style={{ padding: 'var(--s-md)', background: '#f8fafc', borderRadius: '8px' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>{m.label.toUpperCase()}</div>
          <div style={{ fontSize: '16px', fontWeight: 700 }}>{m.value}</div>
          <div style={{ fontSize: '11px', color: m.trend.includes('+') ? 'var(--success-green)' : m.trend.includes('-') ? 'var(--reject-red)' : 'var(--text-muted)', marginTop: '4px' }}>
            {m.trend} vs LY
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Analysis;
