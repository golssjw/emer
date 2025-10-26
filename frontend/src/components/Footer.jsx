import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Send, FileText, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-primary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '60px 7.6923%',
      marginTop: '100px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '60px'
      }}>
        {/* Brand Section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'var(--brand-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontSize: '24px',
              color: '#000000'
            }}>
              L
            </div>
            <span style={{ color: 'var(--text-primary)', fontSize: '20px', fontWeight: 600 }}>LAZARUS</span>
          </div>
          <p className="body-small" style={{ marginBottom: '20px' }}>
            Rise to Financial Freedom
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a
              href="https://x.com/lazarusexchange"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--text-muted)',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              <Twitter size={24} />
            </a>
            <a
              href="https://t.me/lazarusexchangeEN"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--text-muted)',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              <Send size={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="heading-3" style={{ marginBottom: '20px' }}>Quick Links</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link to="/" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Home
            </Link>
            <Link to="/about" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              About
            </Link>
            <Link to="/tokenomics" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Tokenomics
            </Link>
            <Link to="/ecosystem" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Ecosystem
            </Link>
            <Link to="/claim" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Claim $LZRS
            </Link>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="heading-3" style={{ marginBottom: '20px' }}>Resources</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link to="/docs" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Documentation
            </Link>
            <a href="#whitepaper" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Whitepaper
            </a>
            <a href="#gitbook" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              Gitbook
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="heading-3" style={{ marginBottom: '20px' }}>Stay Updated</h3>
          <p className="body-small" style={{ marginBottom: '16px' }}>Subscribe to our newsletter for updates</p>
          <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid var(--border-subtle)',
                padding: '12px 16px',
                color: 'var(--text-primary)',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <button className="btn-secondary" style={{ width: '100%' }}>
              <Mail size={20} />
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        maxWidth: '1400px',
        margin: '60px auto 0',
        paddingTop: '40px',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <p className="body-small">
          © 2025 Lazarus Exchange. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="#privacy" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            Privacy Policy
          </a>
          <a href="#terms" className="body-small" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;