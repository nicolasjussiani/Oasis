import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Product, ProductOption } from "../data/catalog";
import { formatBRL } from "../utils/format";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    option: ProductOption | undefined,
    quantity: number
  ) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string>("");
  const [optionSearch, setOptionSearch] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    if (!product) return;
    setSelectedOptionId(product.options[0]?.id ?? "");
    setOptionSearch("");
    setQuantity(1);
    setImageIndex(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  const filteredOptions = useMemo(() => {
    if (!product) return [];
    const q = optionSearch.trim().toLowerCase();
    if (!q) return product.options;
    return product.options.filter((o) => o.label.toLowerCase().includes(q));
  }, [product, optionSearch]);

  if (!product) return null;

  const selectedOption = product.options.find(
    (o) => o.id === selectedOptionId
  );
  const unitPrice = selectedOption?.price ?? product.price;
  const images = product.images;
  const currentImg = images[imageIndex]?.url;
  const hasManyOptions = product.options.length > 8;

  const handleConfirm = () => {
    onAddToCart(product, selectedOption, quantity);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Fechar"
        >
          <X size={20} />
        </button>

        <div className="modal-body">
          <div className="modal-gallery">
            <div className="modal-image-frame">
              {currentImg ? (
                <img src={currentImg} alt={product.title} />
              ) : (
                <div className="image-placeholder">Sem imagem</div>
              )}

              {product.promoTag && (
                <span className="promo-badge">{product.promoTag}</span>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-nav gallery-prev"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setImageIndex((i) => (i - 1 + images.length) % images.length)
                    }
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav gallery-next"
                    aria-label="Próxima foto"
                    onClick={() => setImageIndex((i) => (i + 1) % images.length)}
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="gallery-thumbs">
                {images.map((img, idx) => (
                  <button
                    type="button"
                    key={img.url}
                    className={`gallery-thumb ${idx === imageIndex ? "active" : ""}`}
                    onClick={() => setImageIndex(idx)}
                    aria-label={`Ver foto ${idx + 1}`}
                  >
                    <img src={img.thumbUrl} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modal-info">
            <span className="modal-category">{product.categoryName}</span>
            <h2 className="modal-title">{product.title}</h2>
            <p className="modal-price">{formatBRL(unitPrice)}</p>

            {product.description && (
              <p className="modal-description">{product.description}</p>
            )}

            {product.options.length > 0 && (
              <div className="option-section">
                <div className="option-header">
                  <span>{product.variationName || "Selecione uma opção"}</span>
                  <span className="option-count">
                    {product.options.length} opções
                  </span>
                </div>

                {hasManyOptions && (
                  <div className="option-search">
                    <Search size={15} />
                    <input
                      type="text"
                      value={optionSearch}
                      onChange={(e) => setOptionSearch(e.target.value)}
                      placeholder="Buscar sabor ou opção..."
                    />
                    {optionSearch && (
                      <button
                        type="button"
                        onClick={() => setOptionSearch("")}
                        aria-label="Limpar busca"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                )}

                <div className="option-list">
                  {filteredOptions.length === 0 ? (
                    <p className="option-empty">
                      Nenhuma opção encontrada para "{optionSearch}".
                    </p>
                  ) : (
                    filteredOptions.map((opt) => {
                      const active = opt.id === selectedOptionId;
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          className={`option-chip ${active ? "active" : ""}`}
                          onClick={() => setSelectedOptionId(opt.id)}
                        >
                          <span className="option-label">{opt.label}</span>
                          {product.hasVariablePrice && opt.price !== undefined && (
                            <span className="option-price">
                              {formatBRL(opt.price)}
                            </span>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <div className="qty-control">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
            >
              <Minus size={16} />
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar quantidade"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            className="btn-primary modal-add-btn"
            onClick={handleConfirm}
            disabled={product.options.length > 0 && !selectedOption}
          >
            <ShoppingBag size={18} />
            <span>Adicionar</span>
            <strong>{formatBRL(unitPrice * quantity)}</strong>
          </button>
        </div>
      </div>
    </div>
  );
}
