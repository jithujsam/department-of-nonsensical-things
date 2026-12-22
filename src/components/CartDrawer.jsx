import { Link } from 'react-router-dom';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRICING_PLANS, formatINR } from '../data/departmentData';

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="drawer-backdrop"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your Mail Club Cart">
        <div className="cart-drawer-header">
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Your Mailbag</h2>
            <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>
              Free domestic shipping in India
            </span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 12px' }}>
              <p style={{ fontWeight: 600, marginBottom: 8 }}>Your mailbag is empty.</p>
              <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 20 }}>
                Pick a subscription plan to get the January envelope heading to your door.
              </p>
              <a
                href="/#subscribe"
                className="btn btn-primary"
                onClick={() => setIsOpen(false)}
              >
                Choose a Plan
              </a>
            </div>
          ) : (
            items.map((item) => {
              const plan = PRICING_PLANS.find((p) => p.id === item.planId);
              if (!plan) return null;
              return (
                <div key={item.planId} className="cart-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <span className="tag" style={{ marginBottom: 6 }}>{plan.code}</span>
                      <p style={{ fontWeight: 700, fontSize: 16 }}>
                        Monthly Mail Club — {plan.name}
                      </p>
                      <p className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>
                        {formatINR(plan.price)} each
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.planId)}
                      aria-label={`Remove ${plan.name}`}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--muted)',
                        height: 28,
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(item.planId, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="mono" style={{ fontWeight: 600 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(item.planId, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <strong>{formatINR(plan.price * item.quantity)}</strong>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="mono" style={{ fontSize: 12, textTransform: 'uppercase' }}>
                Subtotal
              </span>
              <strong style={{ fontSize: '1.4rem' }}>{formatINR(subtotal)}</strong>
            </div>
            <Link
              to="/apply"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => setIsOpen(false)}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <p className="mono" style={{ fontSize: 10.5, color: 'var(--muted)', textAlign: 'center' }}>
              Demo checkout — connect Razorpay/Stripe for live payments.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
