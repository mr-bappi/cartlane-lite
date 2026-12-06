import { useEffect, useState } from 'react';
import { ToastStack, TOAST_AUTO_DISMISS_MS } from './UI/index.jsx';
import {
  CartDetailsDrawer,
  EmailPreviewModal,
  MessageEditorModal,
  RecoverySettingsDrawer,
  DeleteCartConfirmDialog
} from './abandoned-cart/AbandonedCartModals.jsx';
import AbandonedCartStatusBadge from './abandoned-cart/AbandonedCartStatusBadge.jsx';
import { AbandonedCartPageSkeleton } from './abandoned-cart/AbandonedCartLoadingSkeleton.jsx';
import RecentCartsSection from './abandoned-cart/RecentCartsSection.jsx';
import RecoveryOverview from './abandoned-cart/RecoveryOverview.jsx';
import RecoverySettingsSequence from './abandoned-cart/RecoverySettingsSequence.jsx';
import RecoveryWorkspace from './abandoned-cart/RecoveryWorkspace.jsx';
import { useProAdminComponent } from '../app/proExtensions.jsx';
import { __ } from '../lib/i18n.js';
import useAbandonedCartController from './abandoned-cart/useAbandonedCartController.js';
import {
  cartlaneAdminConfig,
  formatDate,
  formatMoney,
  formatNumber,
  formatPercent,
  formatSendLabel,
  normalizeHexColor,
  toDelay
} from './abandoned-cart/abandonedCartUtils.js';
import '../../css/routes/abandoned-cart.css';

export default function AbandonedCartEditor() {
  const ProRecoveryCampaigns = useProAdminComponent('extensions', 'abandonedCartCampaigns');
  const state = useAbandonedCartController();
  const { setTestError, setTestSent, testError, testSent } = state;
  const [cartPendingDelete, setCartPendingDelete] = useState(null);

  const requestCartDelete = (cart) => {
    setCartPendingDelete(cart);
  };

  const confirmCartDelete = () => {
    if (!cartPendingDelete?.id) return;
    state.deleteCart(cartPendingDelete.id);
    setCartPendingDelete(null);
  };

  useEffect(() => {
    if (!testSent && !testError) return undefined;

    const timerId = window.setTimeout(() => {
      setTestSent(false);
      setTestError('');
    }, TOAST_AUTO_DISMISS_MS);

    return () => window.clearTimeout(timerId);
  }, [setTestError, setTestSent, testError, testSent]);

  if (state.loadingSettings || !state.settings) {
    return <AbandonedCartPageSkeleton hasCampaignWorkspace={Boolean(ProRecoveryCampaigns)} />;
  }

  return (
    <div className="cartlane-page-frame cartlane-ac-token-scope cartlane-abandoned-page">
      <ToastStack
        toasts={[
          {
            id: 'abandoned-test-email-success',
            type: 'success',
            message: testSent ? __("Test email sent successfully.", "cartlane") : '',
            onDismiss: () => setTestSent(false)
          },
          {
            id: 'abandoned-test-email-error',
            type: 'error',
            message: testError,
            onDismiss: () => setTestError('')
          }
        ]}
      />

      <div className="cartlane-abandoned-page__inner">
        <RecoveryOverview
          avgCartValue={state.avgCartValue}
          bestSendTimeLabel={state.bestSendTimeLabel}
          currencyCode={state.abandonedCurrency.code}
          currencySymbol={state.abandonedCurrencySymbol}
          emailsSentTotal={state.emailsSentTotal}
          formatMoney={formatMoney}
          formatNumber={formatNumber}
          formatPercent={formatPercent}
          hasRecoveryEmailStats={state.hasRecoveryEmailStats}
          idleRevenue={state.idleRevenue}
          onConfigure={() => state.setSettingsDrawerOpen(true)}
          onRangeChange={(range) => {
            state.setViewRange(range);
            state.setPage(1);
          }}
          recoveryEnabled={state.recoveryEnabled}
          recoveryRate={state.recoveryRate}
          scheduler={state.scheduler}
          revenuePerSend={state.revenuePerSend}
          revenueRecovered={state.revenueRecovered}
          totalAbandoned={state.totalAbandoned}
          totalRecovered={state.totalRecovered}
          viewRange={state.viewRange}
          viewRanges={state.viewRanges}
        />

        <div className="cartlane-ac-column cartlane-ac-column--single">
          <RecoverySettingsSequence
            capturePhoneEnabled={state.capturePhoneEnabled}
            currencyCode={state.abandonedCurrency.code}
            currencySymbol={state.abandonedCurrencySymbol}
            formatMoney={formatMoney}
            formatSendLabel={formatSendLabel}
            marketingConsentRequired={state.marketingConsentRequired}
            minCartValue={state.minCartValue}
            onConfigure={() => state.setSettingsDrawerOpen(true)}
            onSendTest={state.sendTest}
            onTestEmailChange={state.setTestEmail}
            onTestNumChange={state.setTestNum}
            recoveryEnabled={state.recoveryEnabled}
            sendingTest={state.sendingTest}
            sequenceRows={state.sequenceRows}
            settings={state.settings}
            senderName={state.senderName}
            testEmail={state.testEmail}
            testNum={state.testNum}
            toDelay={toDelay}
          />

          <RecoveryWorkspace
            campaignWorkspace={ProRecoveryCampaigns ? <ProRecoveryCampaigns embedded view="campaigns" /> : null}
            performanceWorkspace={ProRecoveryCampaigns ? <ProRecoveryCampaigns embedded view="performance" /> : null}
            recentCarts={(
              <RecentCartsSection
                embedded={Boolean(ProRecoveryCampaigns)}
                carts={state.carts}
                currencyCode={state.abandonedCurrency.code}
                currencySymbol={state.abandonedCurrencySymbol}
                deletingCart={state.deletingCart}
                formatMoney={formatMoney}
                isLoading={state.loadingAbandoned}
                onDelete={requestCartDelete}
                onPageChange={state.setPage}
                onSearchChange={(value) => {
                  state.setSearchTerm(value);
                  state.setPage(1);
                }}
                onStatusFilterChange={(value) => {
                  state.setStatusFilter(value);
                  state.setPage(1);
                }}
                onView={(cart) => state.setSelectedCartId(cart.id)}
                page={state.page}
                pagination={state.pagination}
                searchTerm={state.searchTerm}
                selectedCartId={state.selectedCartId}
                statusFilter={state.statusFilter}
                StatusBadge={AbandonedCartStatusBadge}
              />
            )}
          />
        </div>
      </div>

      <RecoverySettingsDrawer
        capturePhoneEnabled={state.capturePhoneEnabled}
        currencyCode={state.abandonedCurrency.code || cartlaneAdminConfig.currency?.code || 'USD'}
        hasChanges={state.hasChanges}
        marketingConsentRequired={state.marketingConsentRequired}
        normalizeHexColor={normalizeHexColor}
        onOpenChange={state.setSettingsDrawerOpen}
        onSave={state.saveCurrentPage}
        open={state.settingsDrawerOpen}
        recoveryEnabled={state.recoveryEnabled}
        scheduler={state.scheduler}
        senderEmail={state.senderEmail}
        settings={state.settings}
        setSetting={state.set}
      />

      <MessageEditorModal
        appendEmailBodyToken={state.appendEmailBodyToken}
        editingEmail={state.editingEmail}
        getEmailMessageValue={state.getEmailMessageValue}
        loadingPreview={state.loadingPreview}
        onClose={() => state.setEditingEmailNumber(null)}
        onPreview={state.previewEmail}
        onSendTest={state.sendTest}
        saveCurrentPage={state.saveCurrentPage}
        sendingTest={state.sendingTest}
        setEmailMessageValue={state.setEmailMessageValue}
        testEmail={state.testEmail}
      />

      <EmailPreviewModal
        emailPreview={state.emailPreview}
        onClose={() => state.setEmailPreview(null)}
      />



      <DeleteCartConfirmDialog
        cart={cartPendingDelete}
        deleting={state.deletingCart}
        onCancel={() => setCartPendingDelete(null)}
        onConfirm={confirmCartDelete}
        open={Boolean(cartPendingDelete)}
      />

      <CartDetailsDrawer
        currencyCode={state.abandonedCurrency.code}
        currencySymbol={state.abandonedCurrencySymbol}
        deletingCart={state.deletingCart}
        formatDate={formatDate}
        formatMoney={formatMoney}
        loadingSelectedCart={state.loadingSelectedCart}
        onClose={() => state.setSelectedCartId(null)}
        onDelete={requestCartDelete}
        onOpenChange={(open) => !open && state.setSelectedCartId(null)}
        onResend={state.resendEmail}
        open={Boolean(state.selectedCartId)}
        resendingEmail={state.resendingEmail}
        selectedCart={state.selectedCart}
        StatusBadge={AbandonedCartStatusBadge}
      />
    </div>
  );
}
