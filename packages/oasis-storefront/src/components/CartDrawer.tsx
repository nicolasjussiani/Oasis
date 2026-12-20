import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  buildWhatsAppUrl,
  type CartItem,
  computeCartTotals,
  formatBRL,
} from "../utils/format";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

const PAYMENT_OPTIONS = ["Pix", "Cartão na entrega", "Cartão na loja", "Dinheiro"];

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [fulfillment, setFulfillment] = useState<"retirada" | "entrega">(
    "retirada"
  );
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const { subtotal, discount, total, totalItems, roshBundles } =
    computeCartTotals(items);

  const handleCheckout = () => {
    const url = buildWhatsAppUrl(items, {
      customerName,
      fulfillment,
      address,
      paymentMethod,
      notes,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Seu pedido"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="drawer-panel">
        <div className="drawer-header">
          <div>
            <h2>Seu Pedido</h2>
            <span className="drawer-subtitle">
              {totalItems} {totalItems === 1 ? "item" : "itens"}
            </span>
          </div>
          <div className="drawer-header-actions">
            {items.length > 0 && (
              <button
                type="button"
                className="btn-text-muted"
                onClick={onClear}
              >
                Limpar
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Fechar carrinho"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="drawer-content">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <div className="drawer-empty-icon">
                <ShoppingBag size={30} />
              </div>
              <h3>Seu carrinho está vazio</h3>
              <p>Escolha suas essências, narguiles ou acessórios no catálogo.</p>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Explorar catálogo
              </button>
            </div>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((item) => (
                  <li key={item.key} className="cart-item">
                    <div className="cart-item-img">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.title} />
                      ) : (
                        <ShoppingBag size={18} />
                      )}
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <strong>{item.title}</strong>
                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => onRemove(item.key)}
                          aria-label={`Remover ${item.title}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      {item.optionLabel && (
                        <span className="cart-item-option">
                          {item.optionLabel}
                        </span>
                      )}
                      <div className="cart-item-bottom">
                        <div className="qty-control qty-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Diminuir"
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Aumentar"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="cart-item-price">
                          {formatBRL(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="checkout-form">
                <h3>Dados para finalizar no WhatsApp</h3>

                <label className="field">
                  <span>Seu nome</span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: João Silva"
                  />
                </label>

                <div className="field">
                  <span>Recebimento</span>
                  <div className="segmented">
                    <button
                      type="button"
                      className={fulfillment === "retirada" ? "active" : ""}
                      onClick={() => setFulfillment("retirada")}
                    >
                      Retirada na loja
                    </button>
                    <button
                      type="button"
                      className={fulfillment === "entrega" ? "active" : ""}
                      onClick={() => setFulfillment("entrega")}
                    >
                      Entrega
                    </button>
                  </div>
                </div>

                {fulfillment === "entrega" && (
                  <label className="field">
                    <span>Endereço de entrega</span>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número, bairro..."
                    />
                  </label>
                )}

                <label className="field">
                  <span>Forma de pagamento</span>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    {PAYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>Observações (opcional)</span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Troco, cor preferida, horário..."
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatBRL(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row promo">
                <span>
                  Promo Rosh Blend ({roshBundles * 5} unid.)
                </span>
                <span>-{formatBRL(discount)}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Total estimado</span>
              <span>{formatBRL(total)}</span>
            </div>
            <button
              type="button"
              className="btn-whatsapp"
              onClick={handleCheckout}
            >
              <MessageCircle size={19} />
              <span>Enviar Pedido no WhatsApp</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
