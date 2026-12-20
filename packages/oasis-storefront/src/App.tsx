import {
  Flame,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CartDrawer } from "./components/CartDrawer";
import { ProductModal } from "./components/ProductModal";
import {
  CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductOption,
  STORE_INFO,
} from "./data/catalog";
import { type CartItem, computeCartTotals, formatBRL } from "./utils/format";

const CART_STORAGE_KEY = "oasis_lounge_cart_v1";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const totalFlavors = useMemo(
    () => PRODUCTS.reduce((acc, p) => acc + p.options.length, 0),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.categoryId !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      if (p.title.toLowerCase().includes(q)) return true;
      if (p.description.toLowerCase().includes(q)) return true;
      if (p.categoryName.toLowerCase().includes(q)) return true;
      return p.options.some((o) => o.label.toLowerCase().includes(q));
    });
  }, [selectedCategory, search]);

  const groupedSections = useMemo(() => {
    if (selectedCategory !== "all") {
      const cat = CATEGORIES.find((c) => c.id === selectedCategory);
      return [
        {
          id: selectedCategory,
          label: cat?.label ?? "Produtos",
          products: filteredProducts,
        },
      ].filter((s) => s.products.length > 0);
    }
    return CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      products: filteredProducts.filter((p) => p.categoryId === cat.id),
    })).filter((s) => s.products.length > 0);
  }, [selectedCategory, filteredProducts]);

  const handleAddToCart = (
    product: Product,
    option: ProductOption | undefined,
    quantity: number
  ) => {
    const key = option ? `${product.id}__${option.id}` : product.id;
    const unitPrice = option?.price ?? product.price;
    const imageUrl = product.images[0]?.thumbUrl;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          optionLabel: option?.label,
          unitPrice,
          quantity,
          imageUrl,
        },
      ];
    });

    setToast(`${product.title} adicionado ao pedido`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClear = () => setCart([]);

  const { total, totalItems } = computeCartTotals(cart);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#top"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              setSelectedCategory("all");
              setSearch("");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img
              src={STORE_INFO.logoUrl}
              alt={STORE_INFO.name}
              className="brand-logo"
            />
            <div className="brand-text">
              <span className="brand-name">{STORE_INFO.name}</span>
              <span className="brand-sub">Catálogo Online</span>
            </div>
          </a>

          <div className="header-actions">
            <a
              href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="header-wa"
              aria-label="Falar no WhatsApp"
            >
              <MessageCircle size={18} />
              <span className="hide-mobile">{STORE_INFO.whatsappDisplay}</span>
            </a>

            <button
              type="button"
              className="cart-trigger"
              onClick={() => setCartOpen(true)}
              aria-label="Abrir carrinho"
            >
              <ShoppingBag size={19} />
              <span className="hide-mobile">Pedido</span>
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="hero-pill">
                <Flame size={14} /> Pedido rápido pelo WhatsApp
              </span>
              <h1>
                Tudo para a sua sessão no <span>{STORE_INFO.name}</span>
              </h1>
              <p>{STORE_INFO.tagline}</p>

              <div className="hero-stats">
                <div className="stat">
                  <strong>{PRODUCTS.length}</strong>
                  <span>Produtos</span>
                </div>
                <div className="stat-divider" />
                <div className="stat">
                  <strong>{CATEGORIES.length}</strong>
                  <span>Categorias</span>
                </div>
                <div className="stat-divider" />
                <div className="stat">
                  <strong>+{totalFlavors}</strong>
                  <span>Sabores & Opções</span>
                </div>
              </div>
            </div>

            <div className="hero-logo-card" aria-hidden="true">
              <img src={STORE_INFO.logoUrl} alt="" />
            </div>
          </div>
        </section>

        <div className="sticky-controls">
          <div className="container controls-inner">
            <div className="search-box">
              <Search size={18} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar produto ou sabor (ex: Ziggy, menta, Alfarid, carvão...)"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Limpar busca"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <nav className="category-tabs" aria-label="Categorias">
              <button
                type="button"
                className={`cat-tab ${selectedCategory === "all" ? "active" : ""}`}
                onClick={() => setSelectedCategory("all")}
              >
                Todos
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  className={`cat-tab ${selectedCategory === cat.id ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <section className="container catalog-section">
          {groupedSections.length === 0 ? (
            <div className="empty-results">
              <Search size={34} />
              <h2>Nenhum produto encontrado</h2>
              <p>Tente buscar por outro termo ou limpar os filtros.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("all");
                }}
              >
                Ver todos os produtos
              </button>
            </div>
          ) : (
            groupedSections.map((section) => (
              <div key={section.id} className="category-group">
                <div className="section-head">
                  <h2>{section.label}</h2>
                  <span className="section-count">
                    {section.products.length}{" "}
                    {section.products.length === 1 ? "item" : "itens"}
                  </span>
                </div>

                <div className="product-grid">
                  {section.products.map((product) => {
                    const thumb = product.images[0]?.thumbUrl || product.images[0]?.url;
                    return (
                      <article
                        key={product.id}
                        className="product-card"
                        onClick={() => setActiveProduct(product)}
                      >
                        <div className="product-image">
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={product.title}
                              loading="lazy"
                            />
                          ) : (
                            <div className="image-placeholder">Sem foto</div>
                          )}
                          {product.promoTag && (
                            <span className="card-badge promo">
                              <Sparkles size={11} /> {product.promoTag}
                            </span>
                          )}
                          {product.images.length > 1 && (
                            <span className="card-badge photos">
                              {product.images.length} fotos
                            </span>
                          )}
                        </div>

                        <div className="product-body">
                          <h3 className="product-title">{product.title}</h3>
                          {product.options.length > 0 && (
                            <p className="product-meta">
                              {product.options.length}{" "}
                              {product.options.length === 1
                                ? "opção disponível"
                                : "opções disponíveis"}
                            </p>
                          )}
                          {product.description && (
                            <p className="product-desc">{product.description}</p>
                          )}

                          <div className="product-footer">
                            <div className="price-stack">
                              {product.hasVariablePrice && (
                                <span className="price-prefix">a partir de</span>
                              )}
                              <span className="product-price">
                                {formatBRL(product.price)}
                              </span>
                            </div>
                            <button
                              type="button"
                              className="add-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveProduct(product);
                              }}
                              aria-label={`Escolher ${product.title}`}
                            >
                              Escolher
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img
              src={STORE_INFO.logoUrl}
              alt={STORE_INFO.name}
              className="footer-logo"
            />
            <div>
              <strong>{STORE_INFO.name}</strong>
              <p>Pedidos e dúvidas direto pelo WhatsApp.</p>
            </div>
          </div>

          <a
            href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp footer-wa"
          >
            <MessageCircle size={18} />
            <span>{STORE_INFO.whatsappDisplay}</span>
          </a>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {STORE_INFO.name}</span>
          <span className="age-warning">
            18+ Venda proibida para menores de 18 anos.
          </span>
        </div>
      </footer>

      {totalItems > 0 && !cartOpen && (
        <button
          type="button"
          className="floating-cart"
          onClick={() => setCartOpen(true)}
        >
          <span className="floating-cart-left">
            <span className="floating-badge">{totalItems}</span>
            <span>Ver pedido</span>
          </span>
          <strong>{formatBRL(total)}</strong>
        </button>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={handleClear}
      />
    </div>
  );
}

export default App;
