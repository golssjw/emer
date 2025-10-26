import React from 'react';
import { X } from 'lucide-react';

const WalletModal = ({ isOpen, onClose, onConnect }) => {
  if (!isOpen) return null;

  const wallets = [
    { name: 'MetaMask', icon: '🦊' },
    { name: 'WalletConnect', icon: '🔗' },
    { name: 'Coinbase Wallet', icon: '💼' }
  ];

  const handleConnect = (walletName) => {
    // Mock wallet connection
    const mockAddress = `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`;
    setTimeout(() => {
      onConnect(mockAddress);
    }, 500);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }} onClick={onClose}>
      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        padding: '40px',
        maxWidth: '480px',
        width: '100%',
        position: 'relative'
      }} onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--brand-primary)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
        >
          <X size={24} />
        </button>

        <h2 className="heading-1" style={{ marginBottom: '12px' }}>Connect Wallet</h2>
        <p className="body-medium" style={{ marginBottom: '32px', color: 'var(--text-secondary)' }}>
          Choose your preferred wallet to connect to Lazarus Exchange
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {wallets.map((wallet) => (
            <button
              key={wallet.name}
              onClick={() => handleConnect(wallet.name)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-subtle)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: 'var(--text-primary)',
                fontSize: '18px',
                fontWeight: 500
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                e.target.style.borderColor = 'var(--brand-primary)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                e.target.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <span style={{ fontSize: '32px' }}>{wallet.icon}</span>
              {wallet.name}
            </button>
          ))}
        </div>

        <p className="body-small" style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
          By connecting a wallet, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};

export default WalletModal;