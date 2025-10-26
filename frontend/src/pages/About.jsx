import React from 'react';
import { CheckCircle2, Target, Heart, Shield } from 'lucide-react';
import { mockRoadmap } from '../mock';

const About = () => {
  return (
    <div className="dark-container">
      {/* Hero Section */}
      <section style={{
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          About Lazarus Exchange
        </h1>
        <p className="body-large" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          We're building the future of decentralized finance, one block at a time.
        </p>
      </section>

      {/* Vision, Mission, Values */}
      <section style={{
        padding: '60px 7.6923%',
        background: 'var(--bg-primary)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '60px'
        }}>
          {/* Vision */}
          <div>
            <Target size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h2 className="heading-1" style={{ marginBottom: '16px' }}>Our Vision</h2>
            <p className="body-medium" style={{ lineHeight: 1.7 }}>
              To be the leading DeFi platform that redefines financial freedom through blockchain 
              technology. We envision a world where anyone, anywhere can access secure, transparent, 
              and profitable financial tools without barriers.
            </p>
          </div>

          {/* Mission */}
          <div>
            <Heart size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h2 className="heading-1" style={{ marginBottom: '16px' }}>Our Mission</h2>
            <p className="body-medium" style={{ lineHeight: 1.7 }}>
              To provide accessible, secure, and profitable decentralized financial tools for all users. 
              We're committed to creating an ecosystem that empowers individuals to take control of 
              their financial future with confidence.
            </p>
          </div>

          {/* Values */}
          <div>
            <Shield size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h2 className="heading-1" style={{ marginBottom: '16px' }}>Our Values</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} style={{ color: 'var(--brand-primary)' }} />
                <span className="body-medium">Transparency</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} style={{ color: 'var(--brand-primary)' }} />
                <span className="body-medium">Security</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} style={{ color: 'var(--brand-primary)' }} />
                <span className="body-medium">Innovation</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} style={{ color: 'var(--brand-primary)' }} />
                <span className="body-medium">Community</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <h2 className="display-large" style={{ marginBottom: '60px', textAlign: 'center' }}>
            Our Roadmap
          </h2>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            position: 'relative'
          }}>
            {/* Timeline Line */}
            <div style={{
              position: 'absolute',
              left: '24px',
              top: '24px',
              bottom: '24px',
              width: '2px',
              background: 'var(--border-subtle)'
            }} className="timeline-line" />

            {mockRoadmap.map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  gap: '32px',
                  alignItems: 'flex-start',
                  position: 'relative'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: item.status === 'current' ? 'var(--brand-primary)' : 'rgba(255, 255, 255, 0.1)',
                  border: '2px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  zIndex: 1
                }}>
                  {item.status === 'current' && (
                    <CheckCircle2 size={24} style={{ color: '#000000' }} />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 className="heading-2" style={{ 
                    marginBottom: '8px',
                    color: item.status === 'current' ? 'var(--brand-primary)' : 'var(--text-primary)'
                  }}>
                    {item.quarter}
                  </h3>
                  <p className="body-medium">{item.milestone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Audits */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 className="display-large" style={{ marginBottom: '24px' }}>
            Security First Approach
          </h2>
          <p className="body-large" style={{ marginBottom: '40px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Your security is our top priority. All smart contracts undergo rigorous auditing by 
            leading blockchain security firms. We maintain an active bug bounty program and work 
            with top security researchers to ensure the highest level of protection for your assets.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '40px',
            flexWrap: 'wrap',
            marginTop: '40px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <Shield size={48} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
              <p className="body-medium">Audited Contracts</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Shield size={48} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
              <p className="body-medium">Bug Bounty Program</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Shield size={48} style={{ color: 'var(--brand-primary)', marginBottom: '12px' }} />
              <p className="body-medium">24/7 Monitoring</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 767px) {
          .timeline-line {
            left: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default About;