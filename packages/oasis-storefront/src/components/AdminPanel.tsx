import {
  ArrowLeft,
  Check,
  Download,
  Edit3,
  Lock,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { type ChangeEvent, type FormEvent, useMemo, useState } from "react";
import { CATEGORIES, type Product, type ProductOption } from "../data/catalog";
import { formatBRL } from "../utils/format";
import {
  getCategoryLabel,
  isAdminAuthenticated,
  resetProducts,
  setAdminAuthenticated,
  type StoreSettings,
} from "../utils/storeStorage";

interface AdminPanelProps {
  products: Product[];
  settings: StoreSettings;
  onUpdateProducts: (next: Product[]) => void;
  onUpdateSettings: (next: StoreSettings) => void;
  onBackToStore: () => void;
}

type AdminTab = "products" | "settings" | "backup";

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

function emptyProduct(): Product {
  return {
    id: makeId("prod"),
    title: "",
    description: "",
    price: 0,
    hasVariablePrice: false,
    available: true,
    categoryId: CATEGORIES[0].id,
    categoryName: CATEGORIES[0].label,
    images: [],
    variationName: "Opções",
    options: [],
  };
}

export function AdminPanel({
  products,
  settings,
  onUpdateProducts,
  onUpdateSettings,
  onBackToStore,
}: AdminPanelProps) {
  const [authed, setAuthed] = useState(isAdminAuthenticated);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<AdminTab>("products");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [newOptLabel, setNewOptLabel] = useState("");
  const [newOptPrice, setNewOptPrice] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");

  const [draftSettings, setDraftSettings] = useState<StoreSettings>(settings);
  const [feedback, setFeedback] = useState<string | null>(null);

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passwordInput === settings.adminPassword) {
      setAdminAuthenticated(true);
      setAuthed(true);
      setLoginError("");
      setPasswordInput("");
    } else {
      setLoginError("Senha incorreta. Tente novamente.");
    }
  };

  const handleLogout = () => {
    setAdminAuthenticated(false);
    setAuthed(false);
  };

  const stats = useMemo(() => {
    const availableCount = products.filter((p) => p.available).length;
    const totalOptions = products.reduce((a, p) => a + p.options.length, 0);
    return {
      total: products.length,
      available: availableCount,
      unavailable: products.length - availableCount,
      totalOptions,
    };
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== "all" && p.categoryId !== catFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.options.some((o) => o.label.toLowerCase().includes(q))
      );
    });
  }, [products, search, catFilter]);

  const openNewProduct = () => {
    setEditing(emptyProduct());
    setIsNew(true);
    setNewOptLabel("");
    setNewOptPrice("");
    setNewImageUrl("");
  };

  const openEditProduct = (p: Product) => {
    setEditing(JSON.parse(JSON.stringify(p)));
    setIsNew(false);
    setNewOptLabel("");
    setNewOptPrice("");
    setNewImageUrl("");
  };

  const handleToggleAvailable = (product: Product) => {
    const next = products.map((p) =>
      p.id === product.id ? { ...p, available: !p.available } : p
    );
    onUpdateProducts(next);
    notify(
      `${product.title} marcado como ${
        !product.available ? "disponível" : "esgotado"
      }`
    );
  };

  const handleDeleteProduct = (product: Product) => {
    if (!window.confirm(`Excluir "${product.title}" do catálogo?`)) return;
    onUpdateProducts(products.filter((p) => p.id !== product.id));
    notify(`"${product.title}" removido.`);
  };

  const handleSaveEditing = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim()) return;

    const normalized: Product = {
      ...editing,
      title: editing.title.trim(),
      description: editing.description.trim(),
      categoryName: getCategoryLabel(editing.categoryId),
      price: Number(editing.price) || 0,
      promoTag: editing.promoTag?.trim() || undefined,
      variationName:
        editing.options.length > 0
          ? editing.variationName?.trim() || "Opções"
          : null,
    };

    const next = isNew
      ? [normalized, ...products]
      : products.map((p) => (p.id === normalized.id ? normalized : p));

    onUpdateProducts(next);
    setEditing(null);
    notify(isNew ? "Produto adicionado!" : "Produto atualizado!");
  };

  const handleAddOption = () => {
    if (!editing || !newOptLabel.trim()) return;
    const parsedPrice = newOptPrice.trim()
      ? Number(newOptPrice.replace(",", "."))
      : undefined;
    const opt: ProductOption = {
      id: makeId("opt"),
      label: newOptLabel.trim(),
      price:
        parsedPrice !== undefined && !Number.isNaN(parsedPrice)
          ? parsedPrice
          : undefined,
    };
    setEditing({
      ...editing,
      options: [...editing.options, opt],
    });
    setNewOptLabel("");
    setNewOptPrice("");
  };

  const handleRemoveOption = (optId: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      options: editing.options.filter((o) => o.id !== optId),
    });
  };

  const handleAddImageUrl = () => {
    if (!editing || !newImageUrl.trim()) return;
    const url = newImageUrl.trim();
    setEditing({
      ...editing,
      images: [...editing.images, { url, thumbUrl: url }],
    });
    setNewImageUrl("");
  };

  const handleUploadImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!editing) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (!dataUrl) return;
      setEditing((prev) =>
        prev
          ? {
              ...prev,
              images: [...prev.images, { url: dataUrl, thumbUrl: dataUrl }],
            }
          : prev
      );
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      ...draftSettings,
      name: draftSettings.name.trim() || settings.name,
      whatsappNumber: draftSettings.whatsappNumber.replace(/\D/g, ""),
    });
    notify("Configurações salvas neste navegador!");
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ settings, products }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `oasis-catalogo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Backup JSON baixado!");
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(parsed)) {
          onUpdateProducts(parsed);
          notify(`${parsed.length} produtos importados!`);
        } else if (Array.isArray(parsed.products)) {
          onUpdateProducts(parsed.products);
          if (parsed.settings) {
            onUpdateSettings({ ...settings, ...parsed.settings });
            setDraftSettings({ ...settings, ...parsed.settings });
          }
          notify(`${parsed.products.length} produtos importados!`);
        } else {
          notify("Arquivo JSON inválido.");
        }
      } catch {
        notify("Erro ao ler o arquivo JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    if (
      !window.confirm(
        "Restaurar o catálogo original com os 28 produtos do Oásis Lounge?"
      )
    )
      return;
    const restored = resetProducts();
    onUpdateProducts(restored);
    notify("Catálogo original restaurado!");
  };

  if (!authed) {
    return (
      <div className="admin-login-shell">
        <div className="admin-login-card">
          <img src={settings.logoUrl} alt={settings.name} className="admin-login-logo" />
          <div className="admin-login-badge">
            <Lock size={13} /> Painel Administrativo
          </div>
          <h1>{settings.name}</h1>
          <p>
            Modo estático local (salvo no navegador). Sem banco de dados por enquanto.
          </p>

          <form onSubmit={handleLogin} className="admin-login-form">
            <label className="field">
              <span>Senha de acesso</span>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Digite a senha do admin"
                autoFocus
              />
            </label>
            {loginError && <p className="admin-error">{loginError}</p>}
            <button type="submit" className="btn-primary">
              Entrar no Painel
            </button>
          </form>

          <p className="admin-login-hint">
            Senha padrão inicial: <code>oasis123</code> (altere em Configurações)
          </p>

          <button
            type="button"
            className="btn-text-muted admin-back-link"
            onClick={onBackToStore}
          >
            <ArrowLeft size={15} /> Voltar para a loja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <div className="brand">
            <img src={settings.logoUrl} alt={settings.name} className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">{settings.name} Admin</span>
              <span className="brand-sub">Gerenciamento estático (localStorage)</span>
            </div>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="btn-secondary admin-nav-btn"
              onClick={onBackToStore}
            >
              <ArrowLeft size={16} />
              <span className="hide-mobile">Ver Loja</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={handleLogout}
              title="Sair"
              aria-label="Sair"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        <div className="admin-notice">
          <strong>Modo estático ativo:</strong> as alterações são salvas no
          navegador (<code>localStorage</code>). Use a aba{" "}
          <strong>Backup / Exportar</strong> para baixar o JSON e guardar suas
          edições.
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <span>Total de produtos</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Disponíveis</span>
            <strong className="text-green">{stats.available}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Esgotados</span>
            <strong className="text-orange">{stats.unavailable}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Sabores & Opções</span>
            <strong>{stats.totalOptions}</strong>
          </div>
        </div>

        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${tab === "products" ? "active" : ""}`}
            onClick={() => setTab("products")}
          >
            <Package size={16} /> Produtos
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === "settings" ? "active" : ""}`}
            onClick={() => setTab("settings")}
          >
            <Settings size={16} /> Configurações
          </button>
          <button
            type="button"
            className={`admin-tab ${tab === "backup" ? "active" : ""}`}
            onClick={() => setTab("backup")}
          >
            <Download size={16} /> Backup / Exportar
          </button>
        </div>

        {tab === "products" && (
          <section className="admin-section">
            <div className="admin-toolbar">
              <div className="search-box admin-search">
                <Search size={17} />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filtrar produto ou sabor..."
                />
              </div>

              <select
                className="admin-select"
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
              >
                <option value="all">Todas as categorias</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="btn-primary admin-add-product-btn"
                onClick={openNewProduct}
              >
                <Plus size={18} /> Novo Produto
              </button>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th>Categoria</th>
                    <th>Preço</th>
                    <th>Opções</th>
                    <th>Status</th>
                    <th className="text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="admin-prod-cell">
                          {p.images[0]?.thumbUrl ? (
                            <img src={p.images[0].thumbUrl} alt="" />
                          ) : (
                            <div className="admin-thumb-empty">
                              <Package size={16} />
                            </div>
                          )}
                          <div>
                            <strong>{p.title}</strong>
                            {p.promoTag && (
                              <span className="admin-promo-pill">{p.promoTag}</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>{p.categoryName}</td>
                      <td>
                        {p.hasVariablePrice ? "a partir de " : ""}
                        <strong>{formatBRL(p.price)}</strong>
                      </td>
                      <td>{p.options.length}</td>
                      <td>
                        <button
                          type="button"
                          className={`status-pill ${
                            p.available ? "online" : "offline"
                          }`}
                          onClick={() => handleToggleAvailable(p)}
                        >
                          {p.available ? "Disponível" : "Esgotado"}
                        </button>
                      </td>
                      <td className="text-right">
                        <div className="admin-row-actions">
                          <button
                            type="button"
                            className="icon-btn"
                            title="Editar"
                            onClick={() => openEditProduct(p)}
                          >
                            <Edit3 size={15} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn danger"
                            title="Excluir"
                            onClick={() => handleDeleteProduct(p)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={6} className="admin-empty-row">
                        Nenhum produto encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {tab === "settings" && (
          <section className="admin-section">
            <form onSubmit={handleSaveSettings} className="admin-settings-card">
              <h2>Dados da Loja</h2>
              <div className="admin-form-grid">
                <label className="field">
                  <span>Nome da loja</span>
                  <input
                    type="text"
                    value={draftSettings.name}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, name: e.target.value })
                    }
                  />
                </label>

                <label className="field">
                  <span>WhatsApp (somente números com DDI)</span>
                  <input
                    type="text"
                    value={draftSettings.whatsappNumber}
                    onChange={(e) =>
                      setDraftSettings({
                        ...draftSettings,
                        whatsappNumber: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="field">
                  <span>Telefone exibido</span>
                  <input
                    type="text"
                    value={draftSettings.whatsappDisplay}
                    onChange={(e) =>
                      setDraftSettings({
                        ...draftSettings,
                        whatsappDisplay: e.target.value,
                      })
                    }
                  />
                </label>

                <label className="field">
                  <span>Senha do painel admin</span>
                  <input
                    type="text"
                    value={draftSettings.adminPassword}
                    onChange={(e) =>
                      setDraftSettings({
                        ...draftSettings,
                        adminPassword: e.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <label className="field">
                <span>Descrição / subtítulo da loja</span>
                <textarea
                  rows={2}
                  value={draftSettings.tagline}
                  onChange={(e) =>
                    setDraftSettings({
                      ...draftSettings,
                      tagline: e.target.value,
                    })
                  }
                />
              </label>

              <button type="submit" className="btn-primary">
                <Save size={17} /> Salvar Configurações
              </button>
            </form>
          </section>
        )}

        {tab === "backup" && (
          <section className="admin-section admin-backup-grid">
            <div className="admin-backup-card">
              <Download size={26} />
              <h3>Exportar Catálogo (JSON)</h3>
              <p>
                Baixe todos os produtos e configurações editados para guardar um
                backup ou enviar para o repositório.
              </p>
              <button type="button" className="btn-primary" onClick={handleExportJson}>
                <Download size={16} /> Baixar Backup JSON
              </button>
            </div>

            <div className="admin-backup-card">
              <Upload size={26} />
              <h3>Importar Catálogo (JSON)</h3>
              <p>Carregue um arquivo JSON exportado anteriormente.</p>
              <label className="btn-secondary admin-file-btn">
                <Upload size={16} /> Selecionar arquivo
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImportJson}
                  hidden
                />
              </label>
            </div>

            <div className="admin-backup-card danger">
              <RotateCcw size={26} />
              <h3>Restaurar Padrão Original</h3>
              <p>
                Desfaz as edições locais e volta para os 28 produtos originais do
                Oásis Lounge.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleReset}
              >
                <RotateCcw size={16} /> Restaurar Original
              </button>
            </div>
          </section>
        )}
      </main>

      {editing && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <form className="modal-card admin-editor-card" onSubmit={handleSaveEditing}>
            <div className="drawer-header">
              <h2>{isNew ? "Novo Produto" : "Editar Produto"}</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setEditing(null)}
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
            </div>

            <div className="admin-editor-body">
              <div className="admin-form-grid">
                <label className="field">
                  <span>Nome do produto *</span>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    placeholder="Ex: Essência Ziggy 50g"
                  />
                </label>

                <label className="field">
                  <span>Categoria</span>
                  <select
                    value={editing.categoryId}
                    onChange={(e) =>
                      setEditing({ ...editing, categoryId: e.target.value })
                    }
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>Preço base (R$)</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editing.price}
                    onChange={(e) =>
                      setEditing({ ...editing, price: Number(e.target.value) })
                    }
                  />
                </label>

                <label className="field">
                  <span>Selo / Promoção (opcional)</span>
                  <input
                    type="text"
                    value={editing.promoTag ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, promoTag: e.target.value })
                    }
                    placeholder="Ex: 5 por R$ 80,00"
                  />
                </label>
              </div>

              <label className="field">
                <span>Descrição</span>
                <textarea
                  rows={2}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                />
              </label>

              <div className="admin-toggles">
                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={editing.available}
                    onChange={(e) =>
                      setEditing({ ...editing, available: e.target.checked })
                    }
                  />
                  <span>Produto disponível para pedido</span>
                </label>

                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={editing.hasVariablePrice}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        hasVariablePrice: e.target.checked,
                      })
                    }
                  />
                  <span>Exibir "a partir de" (preço varia por opção)</span>
                </label>
              </div>

              <div className="admin-subbox">
                <div className="option-header">
                  <span>Fotos ({editing.images.length})</span>
                  <label className="admin-upload-inline">
                    <Upload size={14} /> Enviar imagem
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadImage}
                      hidden
                    />
                  </label>
                </div>

                <div className="admin-inline-add">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Ou cole a URL da imagem..."
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleAddImageUrl}
                  >
                    Adicionar
                  </button>
                </div>

                {editing.images.length > 0 && (
                  <div className="admin-img-strip">
                    {editing.images.map((img, idx) => (
                      <div key={`${img.url}-${idx}`} className="admin-img-item">
                        <img src={img.thumbUrl || img.url} alt="" />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              images: editing.images.filter((_, i) => i !== idx),
                            })
                          }
                          aria-label="Remover foto"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="admin-subbox">
                <div className="option-header">
                  <span>Sabores / Opções ({editing.options.length})</span>
                </div>

                <div className="admin-inline-add">
                  <input
                    type="text"
                    value={newOptLabel}
                    onChange={(e) => setNewOptLabel(e.target.value)}
                    placeholder="Nome da opção (ex: Banana Tropical)"
                  />
                  <input
                    type="text"
                    className="admin-price-input"
                    value={newOptPrice}
                    onChange={(e) => setNewOptPrice(e.target.value)}
                    placeholder="Preço R$"
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleAddOption}
                  >
                    <Plus size={15} />
                  </button>
                </div>

                {editing.options.length > 0 && (
                  <div className="admin-opt-list">
                    {editing.options.map((opt) => (
                      <div key={opt.id} className="admin-opt-chip">
                        <span>
                          {opt.label}
                          {opt.price !== undefined
                            ? ` — ${formatBRL(opt.price)}`
                            : ""}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveOption(opt.id)}
                          aria-label={`Remover ${opt.label}`}
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setEditing(null)}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-primary modal-add-btn">
                <Check size={17} /> Salvar Produto
              </button>
            </div>
          </form>
        </div>
      )}

      {feedback && (
        <div className="toast" role="status">
          {feedback}
        </div>
      )}
    </div>
  );
}
