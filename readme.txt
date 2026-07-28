=== CartLane – Abandoned Cart Recovery, Side Cart & Order Bumps for WooCommerce ===
Contributors: tophive
Tags: woocommerce, side cart, order bump, abandoned cart, checkout
Requires at least: 6.3
Tested up to: 7.0
Requires PHP: 8.0
WC requires at least: 7.0
WC tested up to: 10.9
Stable tag: 1.1.4
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Recover abandoned carts, add a fast AJAX side cart, offer checkout order bumps, and understand WooCommerce conversion performance.

== Description ==

= Recover More WooCommerce Sales Without Stacking Multiple Plugins =

[CartLane](https://cartlane.tophivetheme.com/) is a performance-focused WooCommerce conversion toolkit for store owners who want to recover abandoned carts, increase average order value, and create a smoother shopping experience.

Instead of installing separate plugins for a side cart, checkout enhancements, order bumps, abandoned cart recovery, and conversion reporting, CartLane brings these workflows together inside one unified admin experience.

CartLane Free includes:

* AJAX side cart with quantity controls, coupon support, and live totals
* Free-shipping progress messaging
* Checkout trust signals and urgency controls
* One active checkout order bump
* Automated abandoned-cart recovery workflows
* Restore-cart links for recovery emails
* WooCommerce revenue and conversion analytics
* Event Intelligence for deeper journey investigation
* HPOS compatibility
* Conditional frontend asset loading

No coding is required. Enable the modules you need, configure them from the CartLane dashboard, and keep the rest switched off.

For setup guides and feature documentation, visit the [CartLane documentation](https://cartlane.tophivetheme.com/docs/).

= Why Store Owners Use CartLane =

Every unfinished checkout represents potential revenue left behind. CartLane helps you address the most common conversion leaks around the cart and checkout journey:

* Recover shoppers who leave after entering their email address
* Encourage larger carts with relevant checkout offers
* Let customers update their cart without disruptive page reloads
* Reinforce trust and urgency at checkout
* Understand revenue, offer acceptance, recovery activity, and customer journeys

= AJAX Side Cart for WooCommerce =

Give customers a faster way to review and update their cart without leaving the page they are browsing.

* Slide-out AJAX cart drawer
* Increase, decrease, or remove cart items without a full page reload
* Apply and remove coupon codes inside the drawer
* Live subtotal, discount, shipping, and total updates
* Free-shipping goal and progress messaging
* Responsive layout for desktop, tablet, and mobile
* Accessible controls, labels, and keyboard behavior
* Store-page visibility controls

= Checkout Optimization =

Reduce friction and add confidence-building elements around the WooCommerce checkout.

* Checkout behavior and presentation controls
* Trust badge rows
* Countdown and urgency messaging
* Configurable accent presets
* Cleaner customer-facing checkout presentation
* Compatibility with supported classic and block-based WooCommerce flows

= WooCommerce Order Bumps =

Present a complementary offer during checkout and let customers add it to their order with one click.

* One active order bump in CartLane Free
* AJAX add-to-order interaction
* Product, category, and cart-condition targeting
* Classic, Highlight, and Minimal templates
* Configurable content order, colors, labels, and timer behavior
* Offer impression, acceptance, paid-conversion, and revenue reporting

= Abandoned Cart Recovery =

Automatically follow up with shoppers who begin checkout but do not complete their purchase.

* Capture eligible guest and registered-customer cart sessions
* Configurable recovery email sequence
* Secure restore-cart links
* Email preview and test-email workflow
* Manual resend controls
* Cart status, customer, product, date, and recovery information
* Recovered-order and recovered-revenue attribution
* Unsubscribe handling and scheduled cleanup

Recovery email delivery depends on your WordPress email configuration. For reliable production delivery, use a properly configured transactional email or SMTP provider.

= Analytics and Event Intelligence =

Use the built-in reporting tools to understand what is happening across your store.

* Store revenue and order summaries
* Average order value and conversion signals
* Order-bump performance
* Abandoned-cart and recovered-revenue reporting
* Recent events and system-status context
* Visit-scoped analytics sessions
* Event Intelligence journey and related-object investigation
* Bounded analytics queries and versioned report caching

CartLane stores its operational and analytics records in your WordPress database. The free plugin does not require an external analytics SaaS account.

= Built for Performance =

CartLane is designed to load only what each experience needs.

* Vanilla JavaScript storefront runtime with no CartLane jQuery dependency
* Conditional CSS and JavaScript loading
* Route-based admin bundles
* Modern React-powered WordPress admin application
* Enforced production bundle budgets
* Dedicated database tables for CartLane workflows
* High-Performance Order Storage compatibility

Actual performance depends on your theme, hosting, WooCommerce configuration, product catalog, and other active plugins.

= CartLane Pro =

CartLane Pro extends the free plugin inside the same CartLane interface. Depending on the installed Pro version and active entitlement, Pro modules include:

* Visual funnel workflows
* Post-purchase upsells
* A/B testing
* Dynamic pricing and BOGO campaigns
* Role-based and quantity-based pricing
* Unlimited active order bumps
* Extended reporting ranges
* Advanced recommendations and revenue workflows

CartLane Pro requires the free CartLane plugin. Free features continue to work without a Pro license.

= Compatibility =

CartLane is built for WooCommerce and follows standard WordPress integration patterns.

* WordPress 6.3 or newer
* PHP 8.0 or newer
* WooCommerce 7.0 or newer
* Tested with WooCommerce up to the version declared above
* WooCommerce High-Performance Order Storage
* Common WordPress themes and page builders that preserve standard WooCommerce hooks
* Standard WooCommerce payment flows

Because themes, checkout customizations, and payment extensions can alter WooCommerce markup and behavior, test conversion features on a staging site before enabling them on a live store.

= Privacy and Store Data =

CartLane Free processes cart, checkout, order, recovery, and analytics data on your WordPress site to provide its features. Depending on the modules you enable, this may include customer contact details entered during checkout, cart contents, order references, campaign activity, visit/session identifiers, and recovery events.

Store owners are responsible for configuring appropriate privacy disclosures, consent flows, retention settings, and email practices for their jurisdiction and business.

= Developer Information =

CartLane includes a namespaced REST API and WordPress hooks used by its admin and storefront modules. Human-readable source archives and build instructions for released Free versions are available from the public source page linked near the end of this readme.

== Installation ==

= Install from WordPress Admin =

1. In WordPress, go to Plugins > Add New.
2. Search for "CartLane".
3. Click Install Now.
4. Click Activate.
5. Open CartLane from the WordPress admin menu.
6. Enable and configure the modules you want to use.

= Manual Installation =

1. Download the CartLane ZIP file.
2. Go to Plugins > Add New > Upload Plugin.
3. Select the ZIP file and click Install Now.
4. Activate CartLane.
5. Open CartLane from the WordPress admin menu.

= Recommended First Setup =

1. Open CartLane > Dashboard and review the system status.
2. Configure the Side Cart and test it on desktop and mobile.
3. Configure Checkout controls and verify your checkout page.
4. Create one Order Bump and test its targeting rules.
5. Configure Abandoned Cart recovery timing and email content.
6. Send a test recovery email.
7. Place test orders using each payment method you support.
8. Clear all page, object, CDN, and browser caches before final testing.

Always test cart restoration, coupons, taxes, shipping, checkout fields, and payment completion on a staging site before enabling conversion workflows in production.

== Frequently Asked Questions ==

= 1. What exactly is CartLane? =

CartLane combines an AJAX side cart, checkout optimization controls, one free order bump, abandoned-cart recovery, and conversion analytics for WooCommerce.

= Can CartLane recover abandoned carts automatically? =

Yes. When an eligible shopper enters an email address and leaves without completing checkout, CartLane can retain the cart session and process your configured recovery sequence. Recovery emails include a secure link that restores the saved cart.

= Does abandoned-cart recovery work for guest customers? =

CartLane can capture eligible guest checkout sessions after the shopper provides the information required by the recovery workflow. Your theme, checkout implementation, consent requirements, caching, and security configuration can affect capture behavior, so test it on your store.

= Can I send a test recovery email? =

Yes. The Abandoned Cart interface includes email preview and test-email controls. Successful delivery still depends on your WordPress mail configuration.

= Does CartLane include an AJAX side cart? =

Yes. Customers can review items, update quantities, remove products, apply coupons, and see recalculated totals in a slide-out cart without a standard full-page cart refresh.

= Does CartLane replace the WooCommerce cart page? =

The Side Cart can reduce the need to visit the traditional cart page, but CartLane does not remove WooCommerce core pages. Your store can continue to use its normal cart and checkout URLs.

= How many order bumps are included for free? =

CartLane Free supports one active order bump. CartLane Pro unlocks additional order-bump capacity and advanced conversion modules.

= What is a WooCommerce order bump? =

An order bump is a relevant product offer presented during checkout. The customer can add the offered product to the current order without leaving checkout.

= Can I target an order bump? =

Yes. Available conditions include product, category, and cart-based targeting. Review the editor in your installed version for the complete set of available conditions.

= Is CartLane compatible with WooCommerce HPOS? =

Yes. CartLane declares and implements compatibility with WooCommerce High-Performance Order Storage.

= Does CartLane support WooCommerce Checkout Blocks? =

CartLane contains compatibility paths for supported WooCommerce checkout experiences. Exact placement and behavior can differ between classic checkout, Checkout Blocks, themes, and third-party checkout extensions. Test every enabled feature on your actual checkout.

= Will CartLane slow down my store? =

CartLane uses conditional asset loading and a lightweight storefront runtime, but no plugin can guarantee identical performance on every site. Measure your store before and after activation using the same pages, cache state, device profile, and hosting environment.

= Does CartLane require jQuery on the storefront? =

CartLane's own storefront runtime uses Vanilla JavaScript and does not add a CartLane jQuery dependency. WooCommerce, your theme, or other extensions may still load jQuery independently.

= Where is CartLane analytics data stored? =

CartLane Free stores its workflow and analytics records in your WordPress database. It does not require a separate external analytics account for its built-in reports.

= Does CartLane send store analytics to an external service? =

The free plugin's built-in analytics are processed locally. External services may still receive data when you use email delivery, payment, hosting, security, CDN, or other integrations configured on your site.

= What happens when I deactivate or uninstall CartLane? =

Deactivation stops CartLane runtime features but does not perform the same cleanup as uninstalling. Uninstall behavior follows the plugin's data-retention configuration and cleanup routines. Create a database backup before removing production data.

= Can I translate CartLane? =

Yes. CartLane is localization-ready and uses the `cartlane` text domain. You can contribute translations through WordPress.org or use a compatible translation workflow.

= Does CartLane work with every theme and checkout plugin? =

CartLane follows WooCommerce hooks and APIs, but heavily customized themes, checkout replacements, optimization plugins, and payment extensions can change expected markup or request flow. Test compatibility on staging and report reproducible conflicts through the support forum.

= Do I need CartLane Pro to use the free features? =

No. CartLane Free works independently. CartLane Pro is an optional add-on that requires the free plugin and unlocks additional modules.

= Where can I get support and documentation? =

Use the WordPress.org support forum for the free plugin. Setup guides and documentation are available on the [CartLane documentation site](https://cartlane.tophivetheme.com/docs/).

== Screenshots ==

1. CartLane dashboard with WooCommerce revenue, conversion signals, recent activity, and system status.
2. AJAX Side Cart with product controls, coupon entry, live totals, and free-shipping progress.
3. Checkout Order Bump editor with targeting, content, design, timer, and live-preview controls.
4. Abandoned Cart workspace with cart records, recovery status, email workflow, and recovered-revenue context.
5. Checkout optimization controls for trust signals, urgency messaging, and customer-facing presentation.
6. Analytics and Event Intelligence views for investigating revenue, journeys, sessions, and conversion activity.
== Changelog ==

= 1.1.4 =

**Event Intelligence and analytics accuracy**
- Add the Event Intelligence panel with bounded journey, session, similar-session, related-object, investigation, and revenue context.
- Record checkout-created orders as placed and reserve completed revenue for authoritative payment, processing, or completed states.
- Add visit-level CartLane analytics session IDs that remain stable through guest-to-login checkout while separating later WooCommerce visits.
- Route abandoned-cart recovery clicks and recovered-order revenue through the shared analytics recorder and canonical event registry.
- Attribute each paid order to one most-relevant recovery cart to prevent duplicated recovered revenue.
- Prevent pending, failed, cancelled, and on-hold orders from being counted as completed revenue.

**Performance and scale**
- Replace analytics transient deletion scans with a request-coalesced, versioned cache namespace.
- Deduplicate repeated Smart Offer impressions by visit, campaign, product, placement, and recommendation type.
- Add 100,000-row production-shape journey, similar-session, and analytics write-path benchmarks.
- Split the Event Intelligence table and drawer into focused, reusable components while preserving keyboard and focus behavior.

**Release quality**
- Expand PHP and JavaScript regression coverage for lifecycle, revenue, session identity, cache invalidation, and recovery contracts.
- Keep production bundles within the enforced gzip budgets and strengthen deterministic release and public-source audits.
- Replace raw PHP translation helpers with strict source-review sanitized data helpers while preserving final HTML and attribute escaping.
- Add release and reviewer-source gates that fail when raw PHP translation helpers remain.

= 1.1.3 =

**Security and stability**
- Require valid CartLane Pro access for every Funnel REST action.
- Prevent Funnel storefront runtime from booting without an active Pro entitlement.
- Replace native PHP funnel sessions with the WooCommerce session layer.
- Harden Side Cart coupon input sanitization.
- Guard unavailable WooCommerce gateway services to prevent runtime errors.
- Fix the Abandoned Cart “Send a test” loading and mutation state.
- Add the Smart Offers campaign table to uninstall cleanup when data retention is disabled.

**Free and Pro architecture**
- Move Funnel backend and runtime ownership from CartLane Free to CartLane Pro.
- Move Upsell, Pricing, and Recommendations backend ownership to CartLane Pro.
- Load Pro admin routes through the extension runtime instead of shipping Pro route ownership in Free.
- Retain a read-only integrations compatibility bridge in CartLane Free.
- Align the public source archive with the distributed Free plugin package.

**Admin and storefront**
- Rebuild the Upgrade to Pro experience with a modern responsive layout.
- Reorder the Upgrade navigation item for a clearer sidebar hierarchy.
- Refresh shared admin components and Dashboard chart presentation.
- Improve the Free Integrations status UI and connection terminology.
- Add a Browse products action to the empty Side Cart state.
- Add a dedicated SVG illustration to the empty Side Cart state.

**Compatibility and release quality**
- Certify compatibility with WooCommerce 10.9.
- Align PHP code quality checks with WordPress Coding Standards.
- Add SonarQube coverage reporting and an enforced passing Quality Gate.
- Harden WordPress.org marketplace compliance and deterministic release validation.
- Improve the versioned public source archive index and integrity metadata.

= 1.1.2 =

**Changed**
- License system : Pro/Free License Foundation*
- Derive sidebar Pro access from live license query state.
- Update license query cache after activate, deactivate, and recheck actions.
- Sync runtime Pro entitlement state without forcing a browser reload.
- Enable direct URL access and page refreshes for `/order-bumps/:id`.
- Update route state dynamically when navigating between list and editor.
- Add 260ms debounce and stale response guard to product search to prevent race conditions.
- Enrich single bump REST API responses with product details (name, price, image) via `enrich_bump_response()`.
- Add missing i18n wrappers to order bump default strings.
- Fix dashboard i18n translator-comment warnings.
- Repair scheduled recovery cron during upgrades.
- Rename revenue metric to store revenue.
- Split bump accepted and paid conversion metrics.
- Add bump revenue and recovery performance signals.
- Add dashboard system status and recent events.
- Mini footer stats : Peak day , Average/day , Total orders.
- Global cartlane-type-number utility.
- hartHighlight component- added primary tone support.
- Conversion health card- tooltip.
- Dynamic/prefix-aware slug resolution.
- Explicit hash present - bootstrap and parent route overwrite.
- sidebar nav- `Integrations` align.
- `Upgrade` WordPress submenu slug register.
- Shared route writer helper use `Checkout`, `Order Bumps`, `ErrorBoundary` recovery and more.

New: Shared-primitives UI foundation.
- Tokenize shared admin UI primitive colors.
- Remove hardcoded slate, gray, white, and forced override styles.
- Normalize buttons, inputs, cards, badges, tabs, tables, dialogs, and empty states.
- Preserve legacy primitive exports for backward compatibility.
- Convert badge CSS to CartLane design tokens.

New: Dynamic shipping row to side cart summary.
New: New app style - full UI map.

Update: Free Order Bump core.
Update: Edit layout root change- container scroll.
Update: Improve side cart accessibility and refine free shipping UI.
Tweak: Webpack emits separate route CSS chunks for all major admin routes.
Tweak: Conditionally hide gateway diagnostics card on zero failures.

Fix: Global numeric value nodes.
Fix: Normalize side cart product metadata.
Fix: Improve dashboard analytics accuracy.
Fix: Resolve dynamic SQL warnings in Cart and Upsell Modules.
Fix: Global color route.
Fix: ProUpsells edit page scroll.
Fix: Clean global leftover hint/warning.

= 1.1.1 =

Added: Getting Started, Core Modules, Advanced, Developers, and Resources documentation groups.
Added: docs for AJAX Side Cart, Optimized Checkout, Order Bumps, Abandoned Cart, and Pro conversion modules.
Added: REST API, Hooks & Filters, HPOS Integration, FAQ, Troubleshooting, License & Updates, and Support pages.
Added: Side Cart visibility controls for store pages only or all public pages, while keeping cart, checkout, and account pages excluded.

Tweak: Modernized the CartLane admin sidebar collapse behavior, mobile drawer layout, and Pro roadmap iconography.
Tweak: Improved Side Cart control cards with clearer SVG icons, aligned alert messaging, and restored self-colored accent button choices.
Tweak: Refined checkout Order Bump templates so Minimal, Classic, and Highlight now have distinct visual treatments.
Tweak: Updated checkout trust badges to render as lightweight colored pills without a surrounding box.
Tweak: Polished Order Bump CTA, badge, spacing, and responsive behavior to reduce checkout clutter.
Tweak: Matched the admin Order Bump live preview to the frontend checkout template styles.
Tweak: Enabled the Order Bump Display Order control to reorder headline, product summary, description, and CTA content.
Tweak: Polished the admin Order Bump editor controls so select carets stay inside fields and the active-toggle row avoids double borders.
Tweak: Added per-bump offer timer controls with independent duration and expiry behavior.
Tweak: Added an Order Bump timer source option for no timer, Checkout Manager timer, or custom bump timer.
Tweak: Added a checkout color preset setting for customer-facing checkout accents.
Tweak: Added Free/Pro gating for checkout color presets so Sky and Emerald remain free while premium presets route to the upgrade flow.
Tweak: Added Free/Pro gating for Order Bump templates so Classic and Minimal remain free while Highlight is shown as a Pro upgrade.
Tweak: Locked per-bump Order Bump timer source controls and Display Order customization behind Pro, with Free fallback enforcement.
Tweak: Updated the Checkout Manager live preview to reflect the selected checkout color preset.
Tweak: Polished the Checkout Manager mobile preview to match the Side Cart device mockup style.
Tweak: Standardized Checkout and Side Cart mobile previews as standalone mockups without card wrappers or heavy shadows.
Tweak: Aligned Checkout and Side Cart settings pages to use the same two-column preview grid.
Tweak: Made Checkout and Side Cart live previews sticky and removed the redundant Checkout Enabled Modules panel.
Tweak: Removed extra helper copy below Checkout and Side Cart mockups for a cleaner live preview.
Tweak: Added subtle device-base details to Checkout and Side Cart live previews for a more premium mockup finish.

Fix: Improved Order Bump add-to-order handling for variation-backed products.
Fix: Made Order Bump CTA text, headline, and product image clicks toggle the bump checkbox consistently.
Fix: Stopped the global checkout countdown from hiding only the first visible Order Bump.
Fix: Kept per-bump timer expiry labels hidden until the individual bump timer actually expires.
Fix: Expired Order Bumps that are configured to follow the Checkout Manager timer when the global checkout timer ends.
Fix: Replaced hardcoded checkout Order Bump accent colors with checkout preset tokens.
Fix: Prevented Pro-only checkout color presets from applying on the free frontend or through settings saves.

= 1.1.0 =

Feature: Added release asset hygiene and performance budget checks.
Feature: Added "Keep Data on Uninstall" setting for safer migrations.

Tweak: Improved admin visual presets and Tailwind UI components.
Tweak: Improved conditional frontend asset loading for faster page speeds.

Fix: Hardened uninstall cleanup coverage.
Fix: Improved Free vs Pro gating accuracy in the REST API.

= 1.0.9 =

Security: Hardened cart REST API permissions specifically for guest cart ownership validation.
Security: Hardening applied for Side Cart redirect handling and nonce validation.

Fix: Removed auth-related session token usage from analytics session tracking.
Fix: Improved product search stability and sorting within the Order Bump editor component.
Fix: Resolved an issue with recovery link nonce verification on mobile devices.

Tweak: Slimmed down the release package by excluding vendor and Composer lock artifacts.
Tweak: Applied several Admin UX and accessibility updates.
Tweak: WordPress repository review compliance updates.
Tweak: Review compliance updates for script enqueues and review tooling alignment.

= 1.0.0 =

Initial Release!


== Upgrade Notice ==

= 1.1.4 =
This update corrects paid-order and recovered-revenue attribution, introduces visit-level analytics sessions, and removes high-cost analytics cache deletion scans. CartLane Pro must be updated to a version that requires CartLane 1.1.4 or newer.

= 1.1.3 =
This update completes the CartLane Free and Pro ownership split, strengthens Funnel and Side Cart security, improves the admin and empty-cart experience, and certifies compatibility with WooCommerce 10.9.

= 1.1.2 =
This is a highly recommended update. It includes improved frontend performance through stricter asset loading, updated uninstall controls to protect your data, and stronger REST API security gating. Please update to ensure optimal store speed.

== Development / Source Code ==

CartLane distributes compiled production assets in the installable plugin package.

The matching human-readable source code and build instructions for each release are published at:

[**View CartLane source code and build instructions**](https://cartlane.tophivetheme.com/source/)

For every CartLane release, the source page publishes a versioned source archive, its SHA-256 checksum, matching build instructions, and historical source versions.

The public source archive includes the React, JavaScript, CSS, PHP, dependency lockfiles, and build configuration used to generate the distributed production assets. Rebuild the production assets from an extracted archive with:

`npm ci`

`npm run build:assets`

CartLane Pro source, licensing-server source, private planning, credentials, and deployment configuration are not included in the public Free-source archive.
