import React from 'react';
import { ArrowRight, Repeat, TrendingUp, Lock, Vote, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockEcosystemFeatures } from '../mock';

const Ecosystem = () => {
  const getIcon = (iconName) => {
    const icons = {
      exchange: <Repeat size={48} />,
      farming: <TrendingUp size={48} />,
      staking: <Lock size={48} />,
      governance: <Vote size={48} />,
      crosschain: <LinkIcon size={48} />,
      security: <Lock size={48} />
    };
    return icons[iconName] || <Repeat size={48} />;
  };

  return (
    <div className="dark-container">
      {/* Hero Section */}
      <section style={{
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          The Lazarus Exchange Ecosystem
        </h1>
        <p className="body-large" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          A comprehensive DeFi platform designed for traders, investors, and builders.
        </p>
      </section>

      {/* Ecosystem Features */}
      <section style={{
        padding: '60px 7.6923%',
        background: 'var(--bg-primary)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '40px'
        }}>
          {mockEcosystemFeatures.map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                padding: '40px',
                transition: 'all 0.4s ease-in-out'
              }}
              className="dark-hover"
            >
              <div style={{ color: 'var(--brand-primary)', marginBottom: '24px' }}>
                {getIcon(feature.icon)}
              </div>
              <h3 className="heading-1" style={{ marginBottom: '16px' }}>
                {feature.title}
              </h3>
              <p className="body-medium" style={{ lineHeight: 1.7 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DEX Details */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center'
        }} className="dex-grid">
          <div>
            <h2 className="display-large" style={{ marginBottom: '24px' }}>
              Decentralized Exchange
            </h2>
            <p className="body-large" style={{ marginBottom: '32px', lineHeight: 1.7 }}>
              Trade any token pair with our advanced AMM system. Experience lightning-fast 
              transactions, minimal slippage, and the lowest fees in DeFi.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', padding: 0 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Instant token swaps</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Minimal slippage optimization</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Multi-chain support</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Advanced charting tools</span>
              </li>
            </ul>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Repeat size={120} style={{ color: 'var(--brand-primary)', opacity: 0.5 }} />
          </div>
        </div>
      </section>

      {/* Yield Farming */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center'
        }} className="dex-grid">
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            order: 1
          }} className="farming-visual">
            <TrendingUp size={120} style={{ color: 'var(--brand-primary)', opacity: 0.5 }} />
          </div>
          <div style={{ order: 2 }} className="farming-content">
            <h2 className="display-large" style={{ marginBottom: '24px' }}>
              Yield Farming
            </h2>
            <p className="body-large" style={{ marginBottom: '32px', lineHeight: 1.7 }}>
              Maximize your returns by providing liquidity to our pools. Earn $LZRS rewards 
              while supporting the ecosystem's growth.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', padding: 0 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Competitive APY rates</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Multiple farming pools</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Auto-compounding options</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Flexible withdrawal terms</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Staking */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center'
        }} className="dex-grid">
          <div>
            <h2 className="display-large" style={{ marginBottom: '24px' }}>
              Staking
            </h2>
            <p className="body-large" style={{ marginBottom: '32px', lineHeight: 1.7 }}>
              Lock your $LZRS tokens to earn passive income and gain governance rights. 
              Choose from flexible or fixed-term staking options.
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', padding: 0 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Flexible staking periods</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Attractive reward rates</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Governance participation</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--brand-primary)' }} />
                <span className="body-medium">Revenue sharing benefits</span>
              </li>
            </ul>
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Lock size={120} style={{ color: 'var(--brand-primary)', opacity: 0.5 }} />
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
            Ready to Join the Ecosystem?
          </h2>
          <p className="body-large" style={{ marginBottom: '40px', color: 'var(--text-secondary)' }}>
            Start earning with Lazarus Exchange today
          </p>
          <Link to="/claim" className="btn-primary">
            Get Started
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .dex-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .farming-visual {
            order: 2 !important;
          }
          .farming-content {
            order: 1 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Ecosystem;