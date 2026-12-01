import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PARTNERS = [
  { name: 'Amazon', img: '/img/p-amazon.png' },
  { name: 'Microsoft', img: '/img/p-microsoft.png' },
  { name: 'Accenture', img: '/img/p-accenture.png' },
  { name: 'Capgemini', img: '/img/p-capgemini.svg' },
  { name: 'Eaton', img: '/img/p-eaton.png' },
  { name: 'S&P Global', img: '/img/p-sp-global.png' },
  { name: 'Tiger Analytics', img: '/img/p-tiger-analytics.png' },
  { name: 'Macquarie', img: '/img/p-macquarie.png' },
  { name: 'DXC Technology', img: '/img/p-dxc.png' },
  { name: 'Apexon', img: '/img/p-apexon.png' },
  { name: 'Avid Learning', img: '/img/p-avid.png' },
  { name: 'Fossil', img: '/img/p-fossil.svg' },
  { name: 'SG Analytics', img: '/img/p-sga.svg' },
];

export default function EditorialFooter() {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [modalView, setModalView] = useState('prompt'); // 'prompt' | 'learner_info'

  useEffect(() => {
    const handleMailtoClick = (e) => {
      const link = e.target.closest('a[href*="mailto:partnerships@thesama.in"]');
      if (link) {
        e.preventDefault();
        setModalView('prompt');
        setIsEmailModalOpen(true);
      }
    };

    document.addEventListener('click', handleMailtoClick);
    return () => document.removeEventListener('click', handleMailtoClick);
  }, []);

  const handleProceedToEmail = () => {
    window.location.href = "mailto:partnerships@thesama.in?subject=Partnership%20/%20CSR%20Inquiry%20-%20Sama";
    setIsEmailModalOpen(false);
  };
  return (
    <footer className="site-footer">
      <div className="foot-partners">
        <div className="wrap">
          <span className="eyebrow">Our corporate partners</span>
          <div className="marquee" aria-label="Our corporate partners (footer)">
            <ul className="marquee__track">
              {PARTNERS.map((p, idx) => (
                <li key={idx}>
                  <img src={p.img} alt={p.name} loading="lazy" />
                </li>
              ))}
              {/* Duplicated for infinite marquee loop */}
              {PARTNERS.map((p, idx) => (
                <li key={`dup-${idx}`} aria-hidden="true">
                  <img src={p.img} alt="" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap foot-main">
        <h2>
          Not Charity. <em>Capability</em>.
        </h2>

        <div className="foot-row">
          <Link className="logo foot-logo" to="/" aria-label="Sama home">
            <img className="logo-img" src="/img/logo.png" alt="Sama" width="149" height="44" />
          </Link>
          <nav className="foot-nav" aria-label="Footer">
            <Link to="/">Who We Are</Link>
            <Link to="/sama-saathi">Sama Saathi</Link>
            <Link to="/labs">Digital Inclusion &amp; AI Literacy</Link>
            <Link to="/giving">Giving Back</Link>
            <Link to="/bfg">Build for Good</Link>
            <Link to="/ourteam">Team</Link>
            <Link to="/communications">Communications</Link>
            <Link to="/donate">Donate</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/ngo-information">NGO Information</Link>
          </nav>
        </div>

        <div className="foot-legal">
          <div className="foot-legal-row" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px 12px', fontSize: '13.5px' }}>
            <span>© 2026 S.A.M.A. Digital Foundation</span>
            <span>·</span>
            <span>CIN U85500PN2024NPL233531</span>
            <span>·</span>
            <span style={{ whiteSpace: 'nowrap' }}>CSR-1 Reg. with Ministry of Corporate Affairs</span>
            <span style={{ color: 'var(--sage)' }}>•</span>
            <a className="foot-mail" href="mailto:partnerships@thesama.in">partnerships@thesama.in</a>
            <span>·</span>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>·</span>
            <a href="https://www.linkedin.com/company/thesama/posts/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>LinkedIn</a>
            <span>·</span>
            <a href="https://www.instagram.com/samadigitalfoundation/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>Instagram</a>
          </div>
          <div className="foot-compliance mt-xs" style={{ marginTop: '8px', fontSize: '12px', opacity: 0.75 }}>
            <span>Designated Grievance &amp; NGO Support Officer: Sama Support (<a href="mailto:support@thesama.in" style={{ textDecoration: 'underline' }}>support@thesama.in</a>) · Registered Office: Pune, Maharashtra, India.</span>
          </div>
        </div>
      </div>
      {/* Dynamic Institutional Notice Modal for partnerships@thesama.in */}
      {isEmailModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999999,
            backgroundColor: 'rgba(15, 23, 42, 0.68)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'fadeIn 0.2s ease-out',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsEmailModalOpen(false);
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              maxWidth: '490px',
              width: '100%',
              padding: '28px 28px 24px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              position: 'relative',
              textAlign: 'left',
              fontFamily: 'inherit',
              color: '#1E293B',
            }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsEmailModalOpen(false)}
              aria-label="Close dialog"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: '#F1F5F9',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                color: '#64748B',
                fontSize: '14px',
                lineHeight: 1,
              }}
            >
              ✕
            </button>

            {modalView === 'prompt' ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <span
                    style={{
                      background: '#EFF6FF',
                      color: '#2563EB',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Partnerships &amp; CSR Enquiries
                  </span>
                </div>

                <h3
                  id="email-modal-title"
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#0F172A',
                    margin: '0 0 10px 0',
                    lineHeight: 1.3,
                  }}
                >
                  partnerships@thesama.in
                </h3>

                <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.55, margin: '0 0 16px 0' }}>
                  This direct channel is reserved for <strong>new corporate CSR partnerships, institutional hardware offboarding, and donor collaborations</strong>. Registered NGOs and schools may reach us at <a href="mailto:support@thesama.in" style={{ color: '#2563EB', textDecoration: 'underline' }}>support@thesama.in</a>.
                </p>

                <div
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderLeft: '4px solid #3B6EA5',
                    borderRadius: '8px',
                    padding: '12px 14px',
                    fontSize: '13.5px',
                    color: '#334155',
                    lineHeight: 1.5,
                    marginBottom: '22px',
                  }}
                >
                  <strong>Notice for Students &amp; Learners:</strong><br />
                  Sama operates on an institutional community model. Direct individual learner applications are <em>upcoming and have not started yet</em>. We respectfully request that personal device requests are not sent to this desk as they cannot be answered via email.
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={handleProceedToEmail}
                    className="bracket bracket--solid"
                    style={{
                      background: '#2F3E2E',
                      color: '#FFFFFF',
                      width: '100%',
                      justifyContent: 'center',
                      padding: '12px 18px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      border: 'none',
                      borderRadius: '8px',
                    }}
                  >
                    Continue to Email (Partnerships &amp; CSR) →
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalView('learner_info')}
                    style={{
                      background: 'transparent',
                      border: '1px solid #CBD5E1',
                      borderRadius: '8px',
                      padding: '10px 16px',
                      fontSize: '13.5px',
                      color: '#475569',
                      cursor: 'pointer',
                      fontWeight: 500,
                    }}
                  >
                    I am a Student / Individual Learner
                  </button>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <span
                    style={{
                      background: '#FEF3C7',
                      color: '#92400E',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '12px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Learner Guidance
                  </span>
                </div>

                <h3
                  id="email-modal-title"
                  style={{
                    fontSize: '19px',
                    fontWeight: 700,
                    color: '#0F172A',
                    margin: '0 0 10px 0',
                  }}
                >
                  Individual Program: Upcoming
                </h3>

                <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.6, margin: '0 0 14px 0' }}>
                  Direct individual applications have not started yet. Our operations team cannot process or fulfill personal laptop requests via email at this time.
                </p>

                <p style={{ fontSize: '13.5px', color: '#64748B', lineHeight: 1.55, margin: '0 0 22px 0' }}>
                  When the individual learner program opens, announcements and official application links will be shared directly on our website. Thank you for your understanding!
                </p>

                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(false)}
                  className="bracket bracket--solid"
                  style={{
                    background: '#2F3E2E',
                    color: '#FFFFFF',
                    width: '100%',
                    justifyContent: 'center',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    border: 'none',
                    borderRadius: '8px',
                  }}
                >
                  Understood &amp; Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
