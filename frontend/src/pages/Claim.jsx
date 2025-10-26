import React, { useState } from 'react';
import { Wallet, CheckCircle2, AlertCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { mockFAQs } from '../mock';
import WalletModal from '../components/WalletModal';

const Claim = () => {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [claimedAmount, setClaimedAmount] = useState(0);
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimSuccess, setClaimSuccess] = useState(false);
  const [eligibleAmount] = useState(1000); // Mock eligible amount

  const handleWalletConnect = (address) => {
    setIsWalletConnected(true);
    setWalletAddress(address);
    setIsWalletModalOpen(false);
  };

  const handleClaim = () => {
    setIsClaiming(true);
    // Simulate claiming process
    setTimeout(() => {
      setClaimedAmount(eligibleAmount);
      setIsClaiming(false);
      setClaimSuccess(true);
    }, 2000);
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  return (
    <div className="dark-container">
      {/* Hero Section */}
      <section style={{
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          Claim Your $LZRS
        </h1>
        <p className="body-large" style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          Connect your wallet to check eligibility and claim your $LZRS tokens.
        </p>
      </section>

      {/* Claim Section */}
      <section style={{
        padding: '60px 7.6923%',
        background: 'var(--bg-primary)'
      }}>
        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--border-subtle)',
          padding: '60px'
        }}>
          {/* Claimed Counter */}
          <div style={{
            textAlign: 'center',
            marginBottom: '40px',
            padding: '40px',
            background: 'rgba(0, 255, 209, 0.05)',
            border: '1px solid var(--brand-primary)'
          }}>
            <p className="body-medium" style={{ marginBottom: '16px', color: 'var(--text-muted)' }}>
              Total $LZRS Claimed
            </p>
            <p className="display-huge" style={{ color: 'var(--brand-primary)' }}>
              {claimedAmount.toLocaleString()}
            </p>
            <p className="body-small" style={{ marginTop: '8px', color: 'var(--text-muted)' }}>$LZRS Tokens</p>
          </div>

          {/* Wallet Status */}
          {!isWalletConnected ? (
            <div style={{ textAlign: 'center' }}>
              <Wallet size={64} style={{ color: 'var(--text-muted)', marginBottom: '24px', margin: '0 auto' }} />
              <h3 className="heading-1" style={{ marginBottom: '16px' }}>Connect Your Wallet</h3>
              <p className="body-medium" style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>
                Connect your wallet to check eligibility and claim your $LZRS tokens
              </p>
              <button
                onClick={() => setIsWalletModalOpen(true)}
                className="btn-primary"
                style={{ width: '100%', maxWidth: '300px' }}
              >
                <Wallet size={20} />
                Connect Wallet
              </button>
            </div>
          ) : (
            <div>
              {/* Connected Wallet Info */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '32px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CheckCircle2 size={24} style={{ color: 'var(--brand-primary)' }} />
                  <div>
                    <p className="body-small" style={{ color: 'var(--text-muted)' }}>Connected Wallet</p>
                    <p className="body-medium">{formatAddress(walletAddress)}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsWalletConnected(false);
                    setWalletAddress(null);
                    setClaimSuccess(false);
                  }}
                  className="btn-secondary"
                  style={{ padding: '8px 16px', minHeight: 'auto' }}
                >
                  Disconnect
                </button>
              </div>

              {/* Eligibility Status */}
              {!claimSuccess ? (
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '20px',
                    background: 'rgba(0, 255, 209, 0.1)',
                    border: '1px solid var(--brand-primary)',
                    marginBottom: '24px'
                  }}>
                    <CheckCircle2 size={24} style={{ color: 'var(--brand-primary)' }} />
                    <div>
                      <p className="body-medium" style={{ marginBottom: '4px' }}>You are eligible!</p>
                      <p className="body-small" style={{ color: 'var(--text-muted)' }}>
                        Claimable: {eligibleAmount.toLocaleString()} $LZRS
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleClaim}
                    disabled={isClaiming}
                    className="btn-primary"
                    style={{ width: '100%' }}
                  >
                    {isClaiming ? 'Claiming...' : 'Claim $LZRS'}
                  </button>
                </div>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '40px 20px',
                  background: 'rgba(0, 255, 209, 0.1)',
                  border: '1px solid var(--brand-primary)'
                }}>
                  <CheckCircle2 size={64} style={{ color: 'var(--brand-primary)', margin: '0 auto 24px' }} />
                  <h3 className="heading-1" style={{ marginBottom: '12px', color: 'var(--brand-primary)' }}>
                    Successfully Claimed!
                  </h3>
                  <p className="body-medium">
                    {claimedAmount.toLocaleString()} $LZRS has been transferred to your wallet
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Security Notice */}
          <div style={{
            display: 'flex',
            gap: '12px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            marginTop: '32px'
          }}>
            <AlertCircle size={24} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
            <div>
              <p className="body-medium" style={{ marginBottom: '8px' }}>Security Notice</p>
              <p className="body-small" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                All smart contracts have been audited by leading security firms. 
                Never share your private keys or seed phrase with anyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible style={{ width: '100%' }}>
            {mockFAQs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '16px',
                padding: '0 24px'
              }}>
                <AccordionTrigger className="body-medium" style={{ padding: '24px 0' }}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="body-medium" style={{ paddingBottom: '24px', color: 'var(--text-secondary)' }}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={handleWalletConnect}
      />
    </div>
  );
};

export default Claim;