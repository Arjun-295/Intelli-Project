import React, { useState } from 'react';
import { 
  Building2, 
  UploadCloud, 
  FileCheck, 
  Send,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search
} from 'lucide-react';

const NewApplication = () => {
  const [step, setStep] = useState(1);
  const steps = [
    { id: 1, name: 'Company Info', icon: <Building2 size={20} /> },
    { id: 2, name: 'Document Upload', icon: <UploadCloud size={20} /> },
    { id: 3, name: 'Facility Details', icon: <FileCheck size={20} /> },
    { id: 4, name: 'Review & Submit', icon: <Send size={20} /> }
  ];

  const renderStep = () => {
    switch (step) {
      case 1: return <CompanyInfoStep />;
      case 2: return <DocUploadStep />;
      case 3: return <FacilityStep />;
      case 4: return <ReviewStep />;
      default: return null;
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '1000px' }}>
      <div style={{ marginBottom: 'var(--s-xl)' }}>
        <h1 style={{ fontSize: '32px', marginBottom: 'var(--s-xs)' }}>New Application</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Create a new corporate credit appraisal by providing the following details.</p>
      </div>

      <div className="card" style={{ marginBottom: 'var(--s-xl)', padding: 'var(--s-md) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', position: 'relative' }}>
          {/* Progress Line */}
          <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '2px', background: '#f1f5f9', zIndex: 1 }}>
             <div style={{ width: `${((step-1)/3)*100}%`, height: '100%', background: 'var(--brand-blue)', transition: 'width 0.3s' }}></div>
          </div>
          
          {steps.map((s) => (
            <div key={s.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--s-sm)', zIndex: 2, width: '120px' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                backgroundColor: step >= s.id ? 'var(--brand-blue)' : 'white', 
                border: step >= s.id ? 'none' : '2px solid #f1f5f9',
                color: step >= s.id ? 'white' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s'
              }}>
                {step > s.id ? <CheckCircle2 size={24} /> : s.icon}
              </div>
              <span style={{ fontSize: '11px', fontWeight: 600, color: step >= s.id ? 'var(--primary-navy)' : 'var(--text-muted)', textAlign: 'center' }}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ minHeight: '400px' }}>
        {renderStep()}
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--s-2xl)', borderTop: '1px solid #f1f5f9', paddingTop: 'var(--s-lg)' }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
            style={{ opacity: step === 1 ? 0.5 : 1 }}
          >
            Previous
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => setStep(s => Math.min(4, s + 1))}
          >
            {step === 4 ? 'Submit for Analysis' : 'Save & Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

const CompanyInfoStep = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
    <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: 'var(--s-sm)' }}>
      <h3 style={{ fontSize: '16px' }}>Company Information</h3>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Enter CIN for automatic data retrieval from MCA.</p>
    </div>
    
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-lg)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <label style={{ fontSize: '12px', fontWeight: 600 }}>Company CIN *</label>
        <div style={{ position: 'relative' }}>
          <input type="text" placeholder="L70101MH2008PLC177726" 
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0', paddingRight: '40px' }} />
          <Search size={16} style={{ position: 'absolute', right: '12px', top: '12px', color: 'var(--brand-blue)' }} />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <label style={{ fontSize: '12px', fontWeight: 600 }}>Company Name</label>
        <input type="text" placeholder="Fetched automatically..." disabled 
          style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <label style={{ fontSize: '12px', fontWeight: 600 }}>Sector</label>
        <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
          <option>Infrastructure</option>
          <option>Pharmaceuticals</option>
          <option>Manufacturing</option>
          <option>Logistics</option>
        </select>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <label style={{ fontSize: '12px', fontWeight: 600 }}>Date of Incorporation</label>
        <input type="date" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} />
      </div>
    </div>
  </div>
);

const DocUploadStep = () => {
  const uploadZones = [
    { title: 'Annual Reports', description: 'Past 3 Financial Years (PDF)', count: 0 },
    { title: 'GST Returns', description: 'GSTR-1, 2A, 3B for last 24 months (JSON/PDF)', count: 0 },
    { title: 'Bank Statements', description: 'Past 12 months for all operating accounts', count: 0 },
    { title: 'Other Docs', description: 'Sanction letters, Legal notices, PII', count: 0 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: 'var(--s-sm)' }}>
        <h3 style={{ fontSize: '16px' }}>Document Upload Hub</h3>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>AI will automatically parse data points from these documents.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-lg)' }}>
        {uploadZones.map((zone, idx) => (
          <div key={idx} style={{ 
            border: '2px dashed #cbd5e1', 
            borderRadius: '8px', 
            padding: 'var(--s-lg)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            gap: 'var(--s-sm)',
            backgroundColor: '#f8fafc',
            cursor: 'pointer'
          }}>
            <UploadCloud size={32} color="var(--brand-blue)" />
            <div style={{ fontWeight: 600, fontSize: '14px' }}>{zone.title}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center' }}>{zone.description}</div>
            <button className="btn btn-secondary" style={{ padding: '4px 12px', fontSize: '11px', marginTop: 'var(--s-sm)' }}>Browse Files</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const FacilityStep = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
    <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: 'var(--s-sm)' }}>
      <h3 style={{ fontSize: '16px' }}>Proposed Facility Details</h3>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Proposed loan structure and requirements.</p>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-lg)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <label style={{ fontSize: '12px', fontWeight: 600 }}>Proposed Loan Amount (₹Cr) *</label>
        <input type="number" placeholder="0.00" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
        <label style={{ fontSize: '12px', fontWeight: 600 }}>Facility Type</label>
        <select style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
          <option>Term Loan</option>
          <option>Working Capital</option>
          <option>Letter of Credit</option>
          <option>Bank Guarantee</option>
        </select>
      </div>
    </div>
  </div>
);

const ReviewStep = () => (
   <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-lg)' }}>
    <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: 'var(--s-sm)' }}>
      <h3 style={{ fontSize: '16px' }}>Final Review</h3>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Verify information before sending it to the AI appraisal engine.</p>
    </div>
    
    <div style={{ padding: 'var(--s-lg)', backgroundColor: '#EBF2FF', borderRadius: '8px', border: '1px solid #1A56DB', display: 'flex', gap: 'var(--s-md)' }}>
      <AlertCircle color="var(--brand-blue)" />
      <div>
        <div style={{ fontSize: '14px', fontWeight: 600, color: '#1E40AF' }}>Ready for Analysis</div>
        <div style={{ fontSize: '12px', color: '#1E40AF', opacity: 0.8 }}>All required fields and documents are provided. The AI processing will take approximately 12-15 minutes.</div>
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-sm)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dotted #e2e8f0' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Company</span>
        <span style={{ fontSize: '13px', fontWeight: 600 }}>Zodiac Infra Projects Ltd</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dotted #e2e8f0' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Proposed Amount</span>
        <span style={{ fontSize: '13px', fontWeight: 600 }}>₹45.60 Cr</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dotted #e2e8f0' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Documents Attached</span>
        <span style={{ fontSize: '13px', fontWeight: 600 }}>12 Files</span>
      </div>
    </div>
  </div>
);

export default NewApplication;
