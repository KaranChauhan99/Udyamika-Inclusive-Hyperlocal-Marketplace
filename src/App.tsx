import React, {useState} from 'react';
import {AppProvider, useApp} from './context/AppContext';
import {FailureRecoveryProvider} from './context/FailureRecoveryContext';
import {CartDrawer} from './components/CartDrawer';
import {CursorAnimation} from './components/CursorAnimation';
import {DeliveryPortalPage} from './components/DeliveryPortalPage';
import {DevFailurePanel} from './components/DevFailurePanel';
import {FrontPage} from './components/FrontPage';
import {Header} from './components/Header';
import {LoginScreen} from './components/LoginScreen';
import {MarketplacePage} from './components/MarketplacePage';
import {SellerDashboardPage} from './components/SellerDashboardPage';
import {StatusBanner} from './components/StatusBanner';
import {AuthRole} from './types';

const PortalShell: React.FC = () => {
  const {session, portal, t, setPortal} = useApp();
  const [entryView, setEntryView] = useState<'front' | 'login'>('front');
  const [authRole, setAuthRole] = useState<AuthRole>('buyer');
  const [authMode, setAuthMode] = useState<'signin' | 'create'>('signin');

  if (!session) {
    if (entryView === 'front') {
      return (
        <FrontPage
          onOpenAuth={(role = 'buyer', mode = 'signin') => {
            setAuthRole(role);
            setAuthMode(mode);
            setEntryView('login');
          }}
        />
      );
    }

    return (
      <LoginScreen
        initialRole={authRole}
        initialMode={authMode}
        onBackToHome={() => setEntryView('front')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Header />
      <StatusBanner />

      <div className="flex-1">
        {session.role === 'buyer' && <MarketplacePage />}
        {session.role === 'seller' && <SellerDashboardPage />}
        {session.role === 'delivery' && <DeliveryPortalPage />}
      </div>

      {session.role === 'buyer' && <CartDrawer />}

      <footer className="mt-16 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <div className="font-semibold text-[var(--text-primary)]">
            {t.brandName} · {t.heroKicker}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {session.role === 'buyer' && (
              <button
                type="button"
                onClick={() => setPortal('marketplace')}
                className="hover:text-[var(--text-primary)] font-medium cursor-pointer"
              >
                {t.navMarketplace}
              </button>
            )}

            {session.role === 'seller' && (
              <>
                <button
                  type="button"
                  onClick={() => setPortal('seller-stats')}
                  className={`hover:text-[var(--text-primary)] font-medium cursor-pointer ${
                    portal === 'seller-stats' ? 'text-[var(--text-primary)] font-bold' : ''
                  }`}
                >
                  {t.navSellerStats}
                </button>
                <button
                  type="button"
                  onClick={() => setPortal('seller-orders')}
                  className={`hover:text-[var(--text-primary)] font-medium cursor-pointer ${
                    portal === 'seller-orders' ? 'text-[var(--text-primary)] font-bold' : ''
                  }`}
                >
                  {t.navSellerOrders}
                </button>
                <button
                  type="button"
                  onClick={() => setPortal('seller-products')}
                  className={`hover:text-[var(--text-primary)] font-medium cursor-pointer ${
                    portal === 'seller-products' ? 'text-[var(--text-primary)] font-bold' : ''
                  }`}
                >
                  {t.navSellerProducts}
                </button>
                <button
                  type="button"
                  onClick={() => setPortal('seller-schemes')}
                  className={`hover:text-[var(--text-primary)] font-medium cursor-pointer ${
                    portal === 'seller-schemes' ? 'text-[var(--text-primary)] font-bold' : ''
                  }`}
                >
                  {t.navSellerSchemes}
                </button>
              </>
            )}

            {session.role === 'delivery' && (
              <button
                type="button"
                onClick={() => setPortal('delivery')}
                className="hover:text-[var(--text-primary)] font-medium cursor-pointer"
              >
                {t.navDelivery}
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <FailureRecoveryProvider>
      <AppProvider>
        <CursorAnimation />
        <PortalShell />
        <DevFailurePanel />
      </AppProvider>
    </FailureRecoveryProvider>
  );
}
