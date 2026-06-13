import React, { useState } from 'react';
import { Search, ShieldCheck, CheckCircle, XCircle } from 'lucide-react';
import './VerifyCertificate.css';

const VerifyCertificate = () => {
  const [certId, setCertId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setResult(null);

    // Simulate backend verification
    setTimeout(() => {
      setIsVerifying(false);
      
      if (certId.trim().toUpperCase() === 'ISN-8472-9182-4431') {
        setResult({
          valid: true,
          candidateName: "Alex Johnson",
          candidateId: "CAND-9847291",
          certName: "ISN Certified Cloud Architect",
          issueDate: "June 10, 2026",
          expiryDate: "June 10, 2029"
        });
      } else {
        setResult({
          valid: false,
          message: "No certificate found matching the provided credential ID."
        });
      }
    }, 1500);
  };

  return (
    <div className="verify-container fade-in">
      <div className="verify-header text-center">
        <img src="/logo.png" alt="I-SUCCESSNODE Logo" style={{ height: '60px', objectFit: 'contain' }} className="mx-auto mb-4" />
        <h2>Global Certificate Verification</h2>
        <p className="subtitle">Verify the authenticity of any I-SUCCESSNODE certification.</p>
      </div>

      <div className="verify-card card">
        <form onSubmit={handleVerify} className="verify-form">
          <div className="input-group">
            <label className="label">Credential ID</label>
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                className="input-field verify-input" 
                placeholder="e.g. ISN-8472-9182-4431"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary" disabled={isVerifying || !certId.trim()}>
                {isVerifying ? 'Verifying...' : 'Verify'}
              </button>
            </div>
            <p className="input-hint">Enter the 16-character credential ID found on the certificate.</p>
          </div>
        </form>
      </div>

      {result && (
        <div className={`result-card card slide-up ${result.valid ? 'valid-result' : 'invalid-result'}`}>
          {result.valid ? (
            <>
              <div className="result-header">
                <div className="status-icon success">
                  <CheckCircle size={48} />
                </div>
                <h3>Valid Certificate</h3>
                <p>This credential has been verified as authentic.</p>
              </div>
              
              <div className="result-details">
                <div className="detail-row">
                  <span className="detail-label">Candidate Name:</span>
                  <span className="detail-value">{result.candidateName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Candidate ID:</span>
                  <span className="detail-value">{result.candidateId}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Certification:</span>
                  <span className="detail-value highlight">{result.certName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Issue Date:</span>
                  <span className="detail-value">{result.issueDate}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Valid Until:</span>
                  <span className="detail-value">{result.expiryDate}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="result-header">
              <div className="status-icon danger">
                <XCircle size={48} />
              </div>
              <h3>Invalid Certificate</h3>
              <p>{result.message}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VerifyCertificate;
