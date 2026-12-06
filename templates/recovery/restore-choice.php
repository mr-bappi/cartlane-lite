<?php
/**
 * Recovery cart restore policy choice.
 *
 * @var array<string,mixed> $cartlane_restore_context
 */

defined( 'ABSPATH' ) || exit;

$cartlane_context = isset( $cartlane_restore_context ) && is_array( $cartlane_restore_context )
    ? $cartlane_restore_context
    : [];
$cartlane_token            = sanitize_text_field( (string) ( $cartlane_context['token'] ?? '' ) );
$cartlane_email_step       = absint( $cartlane_context['email_step'] ?? 0 );
$cartlane_step_signature   = sanitize_text_field( (string) ( $cartlane_context['step_signature'] ?? '' ) );
$cartlane_coupon_code      = sanitize_text_field( (string) ( $cartlane_context['coupon_code'] ?? '' ) );
$cartlane_coupon_signature = sanitize_text_field( (string) ( $cartlane_context['coupon_signature'] ?? '' ) );
$cartlane_nonce            = sanitize_text_field( (string) ( $cartlane_context['nonce'] ?? '' ) );
$cartlane_saved_count      = absint( $cartlane_context['saved_count'] ?? 0 );
$cartlane_current_count    = absint( $cartlane_context['current_count'] ?? 0 );
$cartlane_error            = sanitize_text_field( (string) ( $cartlane_context['error'] ?? '' ) );
$cartlane_cart_url         = esc_url( (string) ( $cartlane_context['cart_url'] ?? wc_get_cart_url() ) );

get_header();
?>
<main class="cartlane-recovery-choice" aria-labelledby="cartlane-recovery-choice-title">
    <div class="cartlane-recovery-choice__shell">
        <div class="cartlane-recovery-choice__eyebrow">
            <?php echo esc_html__( 'Saved cart', 'cartlane' ); ?>
        </div>
        <h1 id="cartlane-recovery-choice-title" class="cartlane-recovery-choice__title">
            <?php echo esc_html__( 'How would you like to continue?', 'cartlane' ); ?>
        </h1>
        <p class="cartlane-recovery-choice__description">
            <?php
            $cartlane_count_message = 1 === $cartlane_saved_count
                ? cartlane_i18n_text( 'Your saved cart has %1$d item and your current cart has %2$d items.', 'cartlane' )
                : cartlane_i18n_text( 'Your saved cart has %1$d items and your current cart has %2$d items.', 'cartlane' );
            echo esc_html(
                sprintf(
                    /* translators: 1: saved cart item count, 2: current cart item count. */
                    $cartlane_count_message,
                    $cartlane_saved_count,
                    $cartlane_current_count
                )
            );
            ?>
        </p>

        <?php if ( '' !== $cartlane_error ) : ?>
            <div class="cartlane-recovery-choice__alert" role="alert" tabindex="-1">
                <?php echo esc_html( $cartlane_error ); ?>
            </div>
        <?php endif; ?>

        <div class="cartlane-recovery-choice__options" aria-label="<?php echo esc_attr__( 'Restore options', 'cartlane' ); ?>">
            <form method="post" class="cartlane-recovery-choice__option">
                <input type="hidden" name="cartlane_recover" value="<?php echo esc_attr( $cartlane_token ); ?>">
                <input type="hidden" name="cartlane_recovery_step" value="<?php echo esc_attr( (string) $cartlane_email_step ); ?>">
                <input type="hidden" name="cartlane_recovery_step_sig" value="<?php echo esc_attr( $cartlane_step_signature ); ?>">
                <input type="hidden" name="cartlane_recovery_coupon" value="<?php echo esc_attr( $cartlane_coupon_code ); ?>">
                <input type="hidden" name="cartlane_recovery_coupon_sig" value="<?php echo esc_attr( $cartlane_coupon_signature ); ?>">
                <input type="hidden" name="cartlane_restore_nonce" value="<?php echo esc_attr( $cartlane_nonce ); ?>">
                <input type="hidden" name="cartlane_restore_choice" value="merge">
                <div>
                    <h2><?php echo esc_html__( 'Merge saved items', 'cartlane' ); ?></h2>
                    <p><?php echo esc_html__( 'Keep your current cart and add available saved items without duplicating matching products unnecessarily.', 'cartlane' ); ?></p>
                </div>
                <button type="submit" class="cartlane-recovery-choice__button cartlane-recovery-choice__button--primary">
                    <?php echo esc_html__( 'Merge and continue', 'cartlane' ); ?>
                </button>
            </form>

            <form method="post" class="cartlane-recovery-choice__option">
                <input type="hidden" name="cartlane_recover" value="<?php echo esc_attr( $cartlane_token ); ?>">
                <input type="hidden" name="cartlane_recovery_step" value="<?php echo esc_attr( (string) $cartlane_email_step ); ?>">
                <input type="hidden" name="cartlane_recovery_step_sig" value="<?php echo esc_attr( $cartlane_step_signature ); ?>">
                <input type="hidden" name="cartlane_recovery_coupon" value="<?php echo esc_attr( $cartlane_coupon_code ); ?>">
                <input type="hidden" name="cartlane_recovery_coupon_sig" value="<?php echo esc_attr( $cartlane_coupon_signature ); ?>">
                <input type="hidden" name="cartlane_restore_nonce" value="<?php echo esc_attr( $cartlane_nonce ); ?>">
                <input type="hidden" name="cartlane_restore_choice" value="replace">
                <div>
                    <h2><?php echo esc_html__( 'Replace current cart', 'cartlane' ); ?></h2>
                    <p><?php echo esc_html__( 'Remove your current items first, then restore every available item from the saved cart.', 'cartlane' ); ?></p>
                </div>
                <button type="submit" class="cartlane-recovery-choice__button">
                    <?php echo esc_html__( 'Replace and continue', 'cartlane' ); ?>
                </button>
            </form>

            <form method="post" class="cartlane-recovery-choice__option cartlane-recovery-choice__option--quiet">
                <input type="hidden" name="cartlane_recover" value="<?php echo esc_attr( $cartlane_token ); ?>">
                <input type="hidden" name="cartlane_recovery_step" value="<?php echo esc_attr( (string) $cartlane_email_step ); ?>">
                <input type="hidden" name="cartlane_recovery_step_sig" value="<?php echo esc_attr( $cartlane_step_signature ); ?>">
                <input type="hidden" name="cartlane_recovery_coupon" value="<?php echo esc_attr( $cartlane_coupon_code ); ?>">
                <input type="hidden" name="cartlane_recovery_coupon_sig" value="<?php echo esc_attr( $cartlane_coupon_signature ); ?>">
                <input type="hidden" name="cartlane_restore_nonce" value="<?php echo esc_attr( $cartlane_nonce ); ?>">
                <input type="hidden" name="cartlane_restore_choice" value="current">
                <div>
                    <h2><?php echo esc_html__( 'Keep current cart only', 'cartlane' ); ?></h2>
                    <p><?php echo esc_html__( 'Continue without restoring the saved items. Your current cart will remain unchanged.', 'cartlane' ); ?></p>
                </div>
                <button type="submit" class="cartlane-recovery-choice__button cartlane-recovery-choice__button--ghost">
                    <?php echo esc_html__( 'Keep current cart', 'cartlane' ); ?>
                </button>
            </form>
        </div>

        <a class="cartlane-recovery-choice__back" href="<?php echo esc_url( $cartlane_cart_url ); ?>">
            <?php echo esc_html__( 'Return to cart', 'cartlane' ); ?>
        </a>
    </div>
</main>
<?php
get_footer();
