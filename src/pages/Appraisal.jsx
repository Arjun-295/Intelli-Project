import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ChevronRight, 
  Download, 
  ExternalLink,
  Info,
  History,
  Lock,
  MessageSquare
} from 'lucide-react';

const Appraisal = () => {
  const [override, setOverride] = useState(false);
  
  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--s-xl)' }}>
        <div>
          <h1 style={{ fontSize: '32px', marginBottom: 'var(--s-xs)' }}>Appraisal & Recommendation</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Zodiac Infra Projects Ltd  ·  ID: #4810  ·  Assigned to Rajesh Kumar</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--s-sm)' }}>
          <button className="btn btn-secondary"><History size={16} /> History</button>
          <button className="btn btn-primary"><Download size={16} /> Export CAM</button>
        </div>
      </div>

      <div className="grid-layout">
        {/* Left Panel: Score and Decision */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
          <div className="card" style={{ textAlign: 'center', padding: 'var(--s-2xl) var(--s-lg)' }}>
            <h3 style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: 'var(--s-lg)' }}>COMPOSITE RISK SCORE</h3>
            
            {/* Score Dial Wrapper */}
            <div style={{ position: 'relative', width: '240px', height: '140px', margin: '0 auto var(--s-lg)' }}>
              <svg width="240" height="140" viewBox="0 0 240 140">
                <path d="M 20 120 A 100 100 0 0 1 220 120" fill="none" stroke="#f1f5f9" strokeWidth="20" strokeLinecap="round" />
                <path d="M 20 120 A 100 100 0 0 1 180 40" fill="none" stroke="var(--brand-blue)" strokeWidth="20" strokeLinecap="round" strokeDasharray="251" strokeDashoffset="60" />
              </svg>
              <div style={{ position: 'absolute', top: '70px', left: '50%', transform: 'translateX(-50%)' }}>
                <div style={{ fontSize: '48px', fontWeight: 700, color: 'var(--primary-navy)' }}>72</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#eab308' }}>BB+ EQUIVALENT</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--s-md)', marginBottom: 'var(--s-xl)' }}>
              <span className="badge badge-success">Acceptable Risk</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Percentile: 78th</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-md)', textAlign: 'left' }}>
               {['Character: 85', 'Capacity: 68', 'Capital: 74', 'Collateral: 62', 'Conditions: 71'].map(stat => (
                 <div key={stat} style={{ fontSize: '12px', padding: '8px 12px', background: '#f8fafc', borderRadius: '4px', borderLeft: '3px solid var(--brand-blue)' }}>
                   {stat}
                 </div>
               ))}
            </div>
          </div>

          <div className="card" style={{ background: 'var(--primary-navy)', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', marginBottom: 'var(--s-md)' }}>
              <ShieldCheck color="var(--brand-blue)" />
              <h3 style={{ fontSize: '16px' }}>AI Recommendation</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>Approve with Covenants</div>
              <p style={{ fontSize: '13px', opacity: 0.8, lineHeight: 1.6 }}>
                Recommended loan of <strong>₹42.0 Cr</strong> (requested ₹45.6 Cr) at <strong>10.25% ROI</strong>. Rationale: Strong promoter track record and cash flows, but 9.4% variance in GST vs Bank receipt requires monthly stock statement audit and debt-service reserve account (DSRA).
              </p>
              
              <div style={{ marginTop: 'var(--s-md)', padding: 'var(--s-md)', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }}>
                 <div style={{ fontSize: '11px', textTransform: 'uppercase', opacity: 0.6 }}>Suggested Terms</div>
                 <div style={{ fontSize: '13px', marginTop: '4px' }}>• 1.5x Collateral Coverage<br/>• Quarterly management meeting<br/>• No further term debt without NOC</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s-md)' }}>
              <h3 style={{ fontSize: '16px' }}>Manual Override</h3>
              <div 
                style={{ 
                  width: '40px', height: '20px', background: override ? 'var(--brand-blue)' : '#cbd5e1', 
                  borderRadius: '10px', position: 'relative', cursor: 'pointer' 
                }}
                onClick={() => setOverride(!override)}
              >
                <div style={{ 
                  width: '16px', height: '16px', background: 'white', borderRadius: '50%', 
                  position: 'absolute', top: '2px', left: override ? '22px' : '2px', transition: 'left 0.2s'
                }}></div>
              </div>
            </div>
            
            {override && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-md)' }}>
                <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                  <option>Strategic Exception</option>
                  <option>Relationship Value</option>
                  <option>Collateral Quality Offset</option>
                </select>
                <textarea 
                  placeholder="Provide detailed rationale for override..."
                  style={{ width: '100%', minHeight: '100px', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0', fontFamily: 'inherit' }}
                />
                <button className="btn btn-primary" style={{ width: '100%' }}><Lock size={16} /> Confirm Decision</button>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Evidence Explorer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
          <div className="card" style={{ flex: 1 }}>
            <div style={{ display: 'flex', borderBottom: '1px solid #f1f5f9', marginBottom: 'var(--s-lg)' }}>
               {['Five Cs', 'Flags', 'Source Docs', 'Notes'].map((tab, idx) => (
                 <div key={tab} style={{ padding: '12px 20px', fontSize: '14px', fontWeight: 600, borderBottom: idx === 0 ? '2px solid var(--brand-blue)' : 'none', color: idx === 0 ? 'var(--brand-blue)' : 'var(--text-muted)' }}>
                   {tab}
                 </div>
               ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
              <SectionHeader title="Capacity: Revenue & Cashflow" score="68/100" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
                 <MetricRow label="EBITDA Margin" value="18.2%" source="AR FY24" />
                 <MetricRow label="DSCR" value="1.85x" source="Computed" />
                 <MetricRow label="Avg Bank Balance" value="₹1.2 Cr" source="HDFC stmnt" />
              </div>

              <div style={{ padding: 'var(--s-md)', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-sm)', marginBottom: '8px' }}>
                    <MessageSquare size={14} color="var(--brand-blue)" />
                    <span style={{ fontSize: '12px', fontWeight: 700 }}>AI NARRATIVE</span>
                 </div>
                 <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                   The company exhibits strong operating margins compared to peers (avg 15%). However, working capital cycle has stretched from 45 to 62 days in Q4. High dependence on a single infrastructure contract (60% of volume).
                 </p>
              </div>

              <SectionHeader title="Capital: Leverage & Structure" score="74/100" />
              <SectionHeader title="Collateral: Security & Value" score="62/100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({ title, score }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--s-md)' }}>
    <h4 style={{ fontSize: '14px', fontWeight: 700 }}>{title}</h4>
    <div style={{ fontSize: '12px', fontWeight: 600, padding: '2px 8px', background: '#f1f5f9', borderRadius: '4px' }}>{score}</div>
  </div>
);

const MetricRow = ({ label, value, source }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #f8fafc' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-md)' }}>
      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontSize: '10px', color: 'var(--text-muted)', background: '#f1f5f9', padding: '2px 6px', borderRadius: '99px' }}>{source}</span>
    </div>
    <div style={{ fontWeight: 600, fontSize: '14px' }}>{value}</div>
  </div>
);

export default Appraisal;
