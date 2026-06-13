import React from 'react';
import { Download, ShieldCheck, Share2 } from 'lucide-react';
import { CANDIDATE_DATA } from '../store/MockData';
import './Certificate.css';

const Certificate = () => {
  const certDetails = {
    id: "ISN-8472-9182-4431",
    name: "ISN Certified Cloud Architect",
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 3)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  };

  const handleDownload = () => {
    alert("Downloading PDF Certificate...");
  };

  return (
    <div className="certificate-container fade-in">
      <div className="certificate-actions">
        <button className="btn btn-primary" onClick={handleDownload}>
          <Download size={18} /> Download PDF
        </button>
        <button className="btn btn-secondary">
          <Share2 size={18} /> Share Credential
        </button>
      </div>

      <div className="certificate-wrapper">
        <div className="certificate-paper">
          <div className="cert-border">
            <div className="cert-inner">
              <div className="cert-header">
                <div className="cert-logo">
                  <img src="/logo.png" alt="I-SUCCESSNODE Logo" style={{ height: '50px', objectFit: 'contain' }} />
                </div>
                <div className="cert-number">
                  Credential ID: {certDetails.id}
                </div>
              </div>

              <div className="cert-body">
                <p className="cert-subtitle">This is to certify that</p>
                <h1 className="cert-candidate-name">{CANDIDATE_DATA.name}</h1>
                <p className="cert-subtitle">has successfully completed the requirements and is recognized as</p>
                <h2 className="cert-title">{certDetails.name}</h2>
              </div>

              <div className="cert-footer">
                <div className="cert-signature">
                  <div className="signature-line"></div>
                  <p>Chief Certification Officer</p>
                </div>
                <div className="cert-seal">
                  <div className="seal-inner">
                    <span>SEAL OF</span>
                    <strong>EXCELLENCE</strong>
                  </div>
                </div>
                <div className="cert-dates">
                  <p><span>Issued:</span> {certDetails.date}</p>
                  <p><span>Valid Until:</span> {certDetails.expiry}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="verification-info card mt-4">
        <h3>Verification Details</h3>
        <p>This certificate can be verified at any time on the I-SUCCESSNODE portal.</p>
        <div className="verification-link">
          <code>https://isuccessnode.com/verify/{certDetails.id}</code>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
