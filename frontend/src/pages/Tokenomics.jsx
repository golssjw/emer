import React from 'react';
import { PieChart, Coins, TrendingUp } from 'lucide-react';
import { mockTokenomics } from '../mock';

const Tokenomics = () => {
  return (
    <div className="dark-container">
      {/* Hero Section */}
      <section style={{
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          $LZRS Token: The Heart of Lazarus Exchange
        </h1>
        <p className="body-large" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          A fair launch token built on transparency and community ownership.
        </p>
      </section>

      {/* Token Details */}
      <section style={{
        padding: '60px 7.6923%',
        background: 'var(--bg-primary)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          marginBottom: '100px'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            textAlign: 'center'
          }}>
            <Coins size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <h3 className="heading-2" style={{ marginBottom: '12px' }}>Total Supply</h3>
            <p className="display-medium" style={{ color: 'var(--brand-primary)' }}>
              {mockTokenomics.totalSupply}
            </p>
            <p className="body-small" style={{ marginTop: '8px', color: 'var(--text-muted)' }}>$LZRS Tokens</p>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            textAlign: 'center'
          }}>
            <TrendingUp size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <h3 className="heading-2" style={{ marginBottom: '12px' }}>Fair Launch</h3>
            <p className="body-medium" style={{ marginTop: '12px' }}>
              Launching on four.meme with no pre-sale or insider allocations
            </p>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px',
            textAlign: 'center'
          }}>
            <PieChart size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <h3 className="heading-2" style={{ marginBottom: '12px' }}>Transparent</h3>
            <p className="body-medium" style={{ marginTop: '12px' }}>
              All allocations publicly visible with vesting schedules
            </p>
          </div>
        </div>

        {/* Allocation Chart */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 className="display-large" style={{ marginBottom: '60px', textAlign: 'center' }}>
            Token Allocation
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            alignItems: 'center'
          }} className="allocation-grid">
            {/* Visual Pie Chart */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
              <svg viewBox="0 0 200 200" style={{ width: '100%', height: 'auto' }}>
                {/* Create pie chart slices */}
                {mockTokenomics.allocation.map((item, index) => {
                  const startAngle = mockTokenomics.allocation
                    .slice(0, index)
                    .reduce((sum, alloc) => sum + (alloc.percentage / 100) * 360, 0);
                  const endAngle = startAngle + (item.percentage / 100) * 360;
                  
                  const startRad = (startAngle - 90) * (Math.PI / 180);
                  const endRad = (endAngle - 90) * (Math.PI / 180);
                  
                  const x1 = 100 + 80 * Math.cos(startRad);
                  const y1 = 100 + 80 * Math.sin(startRad);
                  const x2 = 100 + 80 * Math.cos(endRad);
                  const y2 = 100 + 80 * Math.sin(endRad);
                  
                  const largeArc = item.percentage > 50 ? 1 : 0;
                  
                  return (
                    <path
                      key={index}
                      d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
                      fill={item.color}
                      stroke="var(--bg-primary)"
                      strokeWidth="2"
                    />
                  );
                })}
                <circle cx="100" cy="100" r="45" fill="var(--bg-primary)" />
              </svg>
            </div>

            {/* Allocation Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {mockTokenomics.allocation.map((item, index) => (
                <div
                  key={index}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    padding: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '16px',
                      height: '16px',
                      background: item.color,
                      flexShrink: 0
                    }} />
                    <span className="body-medium">{item.label}</span>
                  </div>
                  <span className="heading-2" style={{ color: 'var(--brand-primary)' }}>
                    {item.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Token Utility */}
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
            Token Utility
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              padding: '32px'
            }}>
              <h3 className="heading-2" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                Governance
              </h3>
              <p className="body-medium">
                Vote on protocol upgrades, parameter changes, and community proposals. 
                Your voice matters in shaping the future of Lazarus Exchange.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              padding: '32px'
            }}>
              <h3 className="heading-2" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                Staking Rewards
              </h3>
              <p className="body-medium">
                Stake $LZRS to earn passive income. Lock your tokens and receive rewards 
                from transaction fees and protocol revenue.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              padding: '32px'
            }}>
              <h3 className="heading-2" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                Transaction Fees
              </h3>
              <p className="body-medium">
                Reduced trading fees for $LZRS holders. Enjoy lower costs when trading 
                and providing liquidity on the platform.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              padding: '32px'
            }}>
              <h3 className="heading-2" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                Liquidity Mining
              </h3>
              <p className="body-medium">
                Provide liquidity to earn $LZRS rewards. Support the ecosystem while 
                earning competitive yields.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              padding: '32px'
            }}>
              <h3 className="heading-2" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                Exclusive Access
              </h3>
              <p className="body-medium">
                Early access to new features, token launches, and special events. 
                Holders get priority participation in ecosystem growth.
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              padding: '32px'
            }}>
              <h3 className="heading-2" style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>
                Revenue Share
              </h3>
              <p className="body-medium">
                Benefit from protocol success. Stakers receive a portion of platform 
                revenue, aligning incentives with long-term growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vesting Schedule */}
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
            Vesting Schedule
          </h2>
          <p className="body-large" style={{ marginBottom: '40px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Community allocations have no vesting period, ensuring immediate access for all participants. 
            Development and team tokens are vested over 2 years with a 6-month cliff, demonstrating our 
            long-term commitment to the project's success.
          </p>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '32px',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="body-medium">Community (40%)</span>
                <span className="body-medium" style={{ color: 'var(--brand-primary)' }}>No Vesting</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="body-medium">Liquidity Pool (20%)</span>
                <span className="body-medium" style={{ color: 'var(--brand-primary)' }}>Locked</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="body-medium">Development & Team (15%)</span>
                <span className="body-medium" style={{ color: 'var(--brand-primary)' }}>2 Year Vesting</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="body-medium">Marketing (15%)</span>
                <span className="body-medium" style={{ color: 'var(--brand-primary)' }}>1 Year Vesting</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="body-medium">Treasury (10%)</span>
                <span className="body-medium" style={{ color: 'var(--brand-primary)' }}>Locked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .allocation-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Tokenomics;