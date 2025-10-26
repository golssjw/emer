import React from 'react';
import { FileText, Book, Github, ExternalLink } from 'lucide-react';

const Docs = () => {
  const resources = [
    {
      title: 'Whitepaper',
      description: 'Comprehensive overview of Lazarus Exchange vision, technology, and tokenomics',
      icon: <FileText size={48} />,
      link: '#whitepaper',
      type: 'PDF Download'
    },
    {
      title: 'Gitbook Documentation',
      description: 'Complete technical documentation, guides, and API references for developers',
      icon: <Book size={48} />,
      link: '#gitbook',
      type: 'Online Documentation'
    },
    {
      title: 'Smart Contract Repository',
      description: 'Open-source smart contracts with audit reports and deployment addresses',
      icon: <Github size={48} />,
      link: '#github',
      type: 'GitHub Repository'
    }
  ];

  const guides = [
    {
      title: 'Getting Started',
      topics: [
        'How to connect your wallet',
        'Understanding the Lazarus interface',
        'Security best practices',
        'Gas optimization tips'
      ]
    },
    {
      title: 'Trading Guide',
      topics: [
        'How to swap tokens',
        'Understanding slippage',
        'Setting transaction deadlines',
        'Viewing transaction history'
      ]
    },
    {
      title: 'Liquidity & Farming',
      topics: [
        'Adding liquidity to pools',
        'Calculating impermanent loss',
        'Yield farming strategies',
        'Claiming farming rewards'
      ]
    },
    {
      title: 'Staking Guide',
      topics: [
        'How to stake $LZRS',
        'Understanding staking periods',
        'Calculating staking rewards',
        'Unstaking process'
      ]
    },
    {
      title: 'Governance',
      topics: [
        'Creating proposals',
        'Voting on proposals',
        'Delegation mechanics',
        'Governance best practices'
      ]
    },
    {
      title: 'Developer Resources',
      topics: [
        'Smart contract addresses',
        'API documentation',
        'SDK integration',
        'Testing on testnets'
      ]
    }
  ];

  return (
    <div className="dark-container">
      {/* Hero Section */}
      <section style={{
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          Documentation & Resources
        </h1>
        <p className="body-large" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          Everything you need to understand and use Lazarus Exchange.
        </p>
      </section>

      {/* Main Resources */}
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
          {resources.map((resource, index) => (
            <a
              key={index}
              href={resource.link}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                padding: '40px',
                textDecoration: 'none',
                display: 'block',
                transition: 'all 0.4s ease-in-out'
              }}
              className="dark-hover"
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '24px'
              }}>
                <div style={{ color: 'var(--brand-primary)' }}>
                  {resource.icon}
                </div>
                <ExternalLink size={24} style={{ color: 'var(--text-muted)' }} />
              </div>
              <h3 className="heading-1" style={{ marginBottom: '12px' }}>
                {resource.title}
              </h3>
              <p className="body-medium" style={{ marginBottom: '16px', lineHeight: 1.7 }}>
                {resource.description}
              </p>
              <span className="body-small" style={{ color: 'var(--brand-primary)' }}>
                {resource.type}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* User Guides */}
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
            User Guides
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '40px'
          }}>
            {guides.map((guide, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  padding: '32px'
                }}
              >
                <h3 className="heading-2" style={{ marginBottom: '24px', color: 'var(--brand-primary)' }}>
                  {guide.title}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {guide.topics.map((topic, topicIndex) => (
                    <li
                      key={topicIndex}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                      }}
                    >
                      <div style={{
                        width: '6px',
                        height: '6px',
                        background: 'var(--brand-primary)',
                        flexShrink: 0
                      }} />
                      <span className="body-medium">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section style={{
        padding: '100px 7.6923%',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <h2 className="display-large" style={{ marginBottom: '60px', textAlign: 'center' }}>
            Technical Specifications
          </h2>
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            padding: '40px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h3 className="heading-2" style={{ marginBottom: '12px' }}>Blockchain</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>Ethereum (with multi-chain expansion planned)</p>
              </div>
              <div style={{ height: '1px', background: 'var(--border-subtle)' }} />
              <div>
                <h3 className="heading-2" style={{ marginBottom: '12px' }}>Token Standard</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>ERC-20</p>
              </div>
              <div style={{ height: '1px', background: 'var(--border-subtle)' }} />
              <div>
                <h3 className="heading-2" style={{ marginBottom: '12px' }}>Smart Contract Audits</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>Audited by leading security firms (reports available on GitHub)</p>
              </div>
              <div style={{ height: '1px', background: 'var(--border-subtle)' }} />
              <div>
                <h3 className="heading-2" style={{ marginBottom: '12px' }}>Launch Platform</h3>
                <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>four.meme (Fair Launch)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Support */}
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
            Need Help?
          </h2>
          <p className="body-large" style={{ marginBottom: '40px', color: 'var(--text-secondary)' }}>
            Join our community on Telegram or reach out via email for support
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://t.me/lazarusexchangeEN" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Join Telegram
            </a>
            <a href="mailto:support@lazarusexchange.com" className="btn-secondary">
              Email Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Docs;