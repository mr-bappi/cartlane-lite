import { Skeleton } from '../UI/index.jsx';
import { __ } from '../../lib/i18n.js';

const motionSafeSkeleton = 'motion-reduce:animate-none';
const sk = (className) => `${className} ${motionSafeSkeleton}`;

export function AbandonedCartPageSkeleton({ hasCampaignWorkspace = false }) {
  return (
    <div
      className="cartlane-page-frame cartlane-ac-token-scope cartlane-abandoned-page"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">{__("Loading abandoned cart recovery", "cartlane")}</span>

      <div className="cartlane-abandoned-page__inner">
        <header className="cartlane-page-header cartlane-ac-page-header" aria-hidden="true">
          <div className="min-w-0">
            <Skeleton className={sk('cartlane-ac-loading-heading-skeleton h-7 w-80 max-w-[62vw] rounded-md')} />
          </div>
          <div className="flex items-center gap-1 rounded-full border border-(--cartlane-ac-border) bg-(--cartlane-ac-surface) p-1 max-[720px]:w-full">
            {[64, 52, 64, 64].map((width, index) => (
              <Skeleton
                key={index}
                className={sk(`h-7 rounded-full max-[720px]:flex-1 ${width === 52 ? 'w-13' : width === 64 ? 'w-16' : 'w-14'}`)}
              />
            ))}
          </div>
        </header>

        <section className="cartlane-ac-card cartlane-ac-overview-card" aria-hidden="true">
          <div className="cartlane-ac-overview-layout">
            <div className="cartlane-ac-overview-main">
              <div className="cartlane-ac-overview-flow">
                {[0, 1, 2].map((item, index) => (
                  <div key={item} className="cartlane-ac-overview-flow__metric">
                    <Skeleton className={sk(`h-9 ${index === 1 ? 'w-10' : 'w-12'}`)} />
                    <Skeleton className={sk('mt-1.5 h-2.5 w-20')} />
                    <Skeleton className={sk('mt-2.5 h-3 w-24')} />
                  </div>
                ))}
              </div>

              <div className="cartlane-ac-overview-meta">
                {[0, 1].map((item) => (
                  <div key={item} className="cartlane-ac-overview-meta__item">
                    <Skeleton className={sk('h-2.5 w-16')} />
                    <Skeleton className={sk('h-3 w-20')} />
                  </div>
                ))}
                <div className="cartlane-ac-overview-health">
                  <Skeleton className={sk('h-5 w-5 shrink-0 rounded-full')} />
                  <Skeleton className={sk('h-3 w-24')} />
                  <Skeleton className={sk('h-2.5 w-14')} />
                  <Skeleton className={sk('h-2.5 w-14')} />
                  <Skeleton className={sk('h-2.5 w-32')} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="cartlane-ac-column cartlane-ac-column--single">
          <section className="cartlane-ac-card cartlane-ac-setup-card" aria-hidden="true">
            <div className="cartlane-ac-setup-card__top">
              <div className="cartlane-ac-setup-card__heading">
                <Skeleton className={sk('h-3.5 w-28')} />
                <Skeleton className={sk('h-3 w-12 rounded-full')} />
              </div>
              <div className="cartlane-ac-setup-card__actions">
                <Skeleton className={sk('h-8 w-20')} />
                <Skeleton className={sk('h-8 w-24')} />
              </div>
            </div>

            <div className="cartlane-ac-settings-summary">
              {[0, 1, 2].map((item) => (
                <div key={item} className="cartlane-ac-settings-summary__item">
                  <Skeleton className={sk('h-2.5 w-20')} />
                  <Skeleton className={sk('mt-2 h-3 w-16')} />
                </div>
              ))}
            </div>

            <div className="cartlane-ac-sequence-block">
              <div className="cartlane-ac-sequence-block__head">
                <Skeleton className={sk('h-3.5 w-24')} />
              </div>
              <div className="cartlane-ac-sequence-list cartlane-ac-sequence-list--timeline">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="cartlane-ac-sequence flex min-h-16 items-center gap-3 px-3 py-2">
                    <Skeleton className={sk('h-7 w-7 shrink-0 rounded-md')} />
                    <div className="min-w-0 flex-1">
                      <Skeleton className={sk('h-3.5 w-36 max-w-[70%]')} />
                      <Skeleton className={sk('mt-2 h-2.5 w-52 max-w-[86%]')} />
                    </div>
                    <Skeleton className={sk('h-5 w-8 rounded-full max-[720px]:hidden')} />
                    <Skeleton className={sk('h-8 w-24 max-[720px]:hidden')} />
                    <Skeleton className={sk('h-8 w-8 shrink-0')} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {hasCampaignWorkspace ? (
            <section className="cartlane-ac-workspace" aria-hidden="true">
              <div className="cartlane-ac-workspace__nav">
                <div className="cartlane-ac-workspace__tab-list">
                  {[72, 84, 88].map((width) => (
                    <Skeleton key={width} className={sk(`h-8 ${width === 72 ? 'w-18' : width === 84 ? 'w-21' : 'w-22'}`)} />
                  ))}
                </div>
              </div>
              <div className="cartlane-ac-workspace__content">
                <div className="cartlane-ac-card__header">
                  <div className="flex items-center gap-2">
                    <Skeleton className={sk('h-3.5 w-20')} />
                    <Skeleton className={sk('h-5 w-12 rounded-full')} />
                  </div>
                  <Skeleton className={sk('h-8 w-28')} />
                </div>
                <CampaignRowsSkeleton rows={4} />
              </div>
            </section>
          ) : (
            <RecentCartsTableSkeleton />
          )}
        </div>
      </div>
    </div>
  );
}

export function RecentCartsTableSkeleton() {
  return (
    <section className="cartlane-ac-card" aria-busy="true" aria-live="polite">
      <span className="sr-only">{__("Loading recent carts", "cartlane")}</span>
      <div className="cartlane-ac-card__header" aria-hidden="true">
        <Skeleton className={sk('h-3.5 w-24')} />
        <div className="flex items-center gap-2 max-[720px]:w-full">
          <Skeleton className={sk('h-8 w-44 max-[720px]:flex-1')} />
          <Skeleton className={sk('h-8 w-20')} />
        </div>
      </div>
      <CartRowsSkeleton rows={7} />
    </section>
  );
}

function CampaignRowsSkeleton({ rows }) {
  return (
    <div aria-hidden="true">
      <div className="grid min-h-10 grid-cols-[minmax(0,2fr)_minmax(80px,.65fr)_minmax(72px,.5fr)_minmax(110px,.8fr)] items-center gap-4 border-b border-(--cartlane-ac-border-light) bg-(--cartlane-ac-surface-muted) px-5 max-[720px]:hidden">
        {[0, 1, 2, 3].map((item) => (
          <Skeleton key={item} className={sk('h-2 w-14')} />
        ))}
      </div>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div key={rowIndex} className="grid min-h-16 grid-cols-[minmax(0,2fr)_minmax(80px,.65fr)_minmax(72px,.5fr)_minmax(110px,.8fr)] items-center gap-4 border-b border-(--cartlane-ac-border-light) px-5 last:border-b-0 max-[720px]:grid-cols-[minmax(0,1fr)_auto] max-[720px]:gap-y-3 max-[720px]:px-4 max-[720px]:py-3.5">
          <div className="min-w-0">
            <Skeleton className={sk('h-3.5 w-40 max-w-[80%]')} />
            <Skeleton className={sk('mt-2 h-2.5 w-44 max-w-[72%]')} />
          </div>
          <Skeleton className={sk('h-3 w-14 max-[720px]:hidden')} />
          <Skeleton className={sk('h-3 w-10 max-[720px]:hidden')} />
          <Skeleton className={sk('h-3 w-24 max-[720px]:hidden')} />
          <Skeleton className={sk('hidden h-8 w-8 justify-self-end max-[720px]:block')} />
          <div className="hidden max-[720px]:col-span-2 max-[720px]:grid max-[720px]:grid-cols-2 max-[720px]:gap-4">
            <div className="grid gap-1.5">
              <Skeleton className={sk('h-2 w-14')} />
              <Skeleton className={sk('h-3 w-16')} />
            </div>
            <div className="grid justify-items-end gap-1.5">
              <Skeleton className={sk('h-2 w-14')} />
              <Skeleton className={sk('h-3 w-24')} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function CartRowsSkeleton({ rows }) {
  return (
    <div aria-hidden="true">
      <div className="grid min-h-10 grid-cols-[minmax(0,2fr)_minmax(90px,.75fr)_minmax(72px,.6fr)_minmax(88px,.75fr)_52px] items-center gap-4 border-b border-(--cartlane-ac-border-light) bg-(--cartlane-ac-surface-muted) px-5 max-[720px]:hidden">
        {[0, 1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className={sk('h-2 w-14')} />
        ))}
      </div>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div key={rowIndex} className="grid min-h-14 grid-cols-[minmax(0,2fr)_minmax(90px,.75fr)_minmax(72px,.6fr)_minmax(88px,.75fr)_52px] items-center gap-4 border-b border-(--cartlane-ac-border-light) px-5 last:border-b-0 max-[720px]:grid-cols-[minmax(0,1fr)_auto_auto] max-[720px]:gap-x-2 max-[720px]:gap-y-3 max-[720px]:px-3 max-[720px]:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Skeleton className={sk('h-7 w-7 shrink-0 rounded-md')} />
            <Skeleton className={sk('h-3.5 w-40 max-w-[75%]')} />
          </div>
          <Skeleton className={sk('h-3 w-16 max-[720px]:hidden')} />
          <Skeleton className={sk('h-3 w-8 max-[720px]:hidden')} />
          <Skeleton className={sk('h-5 w-20 rounded-full')} />
          <Skeleton className={sk('h-8 w-8 justify-self-end')} />
          <div className="hidden max-[720px]:col-span-3 max-[720px]:grid max-[720px]:grid-cols-2 max-[720px]:gap-4">
            <div className="grid gap-1.5">
              <Skeleton className={sk('h-2 w-14')} />
              <Skeleton className={sk('h-3 w-20')} />
            </div>
            <div className="grid justify-items-end gap-1.5">
              <Skeleton className={sk('h-2 w-12')} />
              <Skeleton className={sk('h-3 w-8')} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
