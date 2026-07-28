import { cn } from "../../lib/utils.js";
import { __ } from "../../lib/i18n.js";
import { DAY_OPTIONS } from "./config.js";

export function AnalyticsHeader({ days, onDaysChange }) {
  return (
    <header className="cartlane-analytics-hero">
      <div>
        <h1 className="cartlane-analytics-title cartlane-type-heading-lg">{__("Analytics", "cartlane")}</h1>
        <p className="cartlane-analytics-subtitle cartlane-type-meta-md">
          {__("Revenue, conversion, bumps, and recovery trends.", "cartlane")}
        </p>
      </div>
      <div className="cartlane-analytics-actions">
        <div className="cartlane-analytics-period" role="group" aria-label={__("Analytics period", "cartlane")}>
          {DAY_OPTIONS.map((option) => (
            <button
              key={option.v}
              type="button"
              onClick={() => onDaysChange(option.v)}
              className={cn('cartlane-type-label', days === option.v && 'is-active')}
            >
              {option.l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
