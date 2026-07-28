import { cn } from "../../lib/utils.js";
import { __ } from "../../lib/i18n.js";
import { DAY_OPTIONS } from "./config.jsx";
import { DashboardSystemStatus } from "./DashboardSystemStatus.jsx";
import { formatPeriodRange, subtitleCopy } from "./utils.js";

export function DashboardHeader({ days, onDaysChange, overview = null, updating = false, loading = false }) {
  return (
    <header className="cartlane-dashboard-hero">
      <div>
        <h1 className="cartlane-dashboard-title cartlane-type-heading-lg">{__("Store performance", "cartlane")}</h1>
        <p className="cartlane-dashboard-subtitle cartlane-type-meta-md">
          {subtitleCopy(days)}
        </p>
        <p className="cartlane-dashboard-period cartlane-type-meta-xs">
          {formatPeriodRange(overview?.period)}
          {updating ? ` · ${__("Updating", "cartlane")}` : ''}
        </p>
      </div>

      <div className="cartlane-dashboard-hero__controls">
        <DashboardSystemStatus health={overview?.system_health} loading={loading} />
        <div className="cartlane-dashboard-window" role="group" aria-label={__("Dashboard period", "cartlane")}>
          {DAY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onDaysChange(option.value)}
              className={cn('cartlane-dashboard-window__button cartlane-type-label', days === option.value && 'is-active')}
              aria-pressed={days === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
