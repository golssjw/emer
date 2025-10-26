import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Lock, DollarSign } from 'lucide-react';
import { mockStats, mockTestimonials } from '../mock';
import Spline from '@splinetool/react-spline';

const Home = () => {
  return (
    <div className="dark-container">
      {/* Hero Section with Spline */}
      <section style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 7.6923%',
        position: 'relative',
        overflow: 'visible'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto'
        }} className="hero-grid">
          {/* Left Content */}
          <div>
            <h1 className="display-huge" style={{ marginBottom: '24px' }}>
              Rise to Financial Freedom
            </h1>
            <p className="body-large" style={{ marginBottom: '40px', color: 'var(--text-secondary)' }}>
              Trade, stake, and earn with the most transparent and secure DeFi platform powered by $LZRS.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/claim" className="btn-primary">
                Connect Wallet
                <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Spline 3D */}
          <div style={{ 
            width: '100%', 
            height: '700px', 
            overflow: 'visible', 
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }} className="spline-container">
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <TrendingUp size={40} style={{ color: 'var(--brand-primary)', marginBottom: '16px' }} />
            <h3 className="display-medium" style={{ marginBottom: '8px' }}>{mockStats.tvl}</h3>
            <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Total Value Locked</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <DollarSign size={40} style={{ color: 'var(--brand-primary)', marginBottom: '16px' }} />
            <h3 className="display-medium" style={{ marginBottom: '8px' }}>{mockStats.volume24h}</h3>
            <p className="body-medium" style={{ color: 'var(--text-muted)' }}>24h Volume</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Users size={40} style={{ color: 'var(--brand-primary)', marginBottom: '16px' }} />
            <h3 className="display-medium" style={{ marginBottom: '8px' }}>{mockStats.totalUsers}</h3>
            <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Total Users</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Lock size={40} style={{ color: 'var(--brand-primary)', marginBottom: '16px' }} />
            <h3 className="display-medium" style={{ marginBottom: '8px' }}>{mockStats.totalStaked}</h3>
            <p className="body-medium" style={{ color: 'var(--text-muted)' }}>Total Staked</p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 className="display-large" style={{ marginBottom: '24px' }}>
            Building an Inclusive Financial Ecosystem
          </h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Lazarus Exchange is a DeFi platform empowering users with decentralized trading, 
            yield farming, and staking that is secure and efficient. With $LZRS, we are building 
            an inclusive and transparent financial ecosystem where everyone has equal opportunity 
            to achieve financial freedom.
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <h2 className="display-large" style={{ marginBottom: '60px', textAlign: 'center' }}>
            What Our Community Says
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '40px'
          }}>
            {mockTestimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  padding: '32px',
                  transition: 'all 0.4s ease-in-out'
                }}
                className="dark-hover"
              >
                <p className="body-medium" style={{ marginBottom: '24px', lineHeight: 1.6 }}>
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="heading-3" style={{ marginBottom: '4px' }}>{testimonial.name}</p>
                  <p className="body-small" style={{ color: 'var(--text-muted)' }}>{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 className="display-large" style={{ marginBottom: '24px' }}>
            Ready to Get Started?
          </h2>
          <p className="body-large" style={{ marginBottom: '40px', color: 'var(--text-secondary)' }}>
            Join thousands of users already earning on Lazarus Exchange
          </p>
          <Link to="/claim" className="btn-primary">
            Claim Your $LZRS Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .spline-container {
            height: 500px !important;
          }
        }
        @media (max-width: 767px) {
          .spline-container {
            height: 400px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;