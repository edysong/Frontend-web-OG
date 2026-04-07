import { useState } from "react";
import ProductCard from "../../components/Shop/ProductCard";
import { PRODUCTS, CATEGORIES } from "../../data/products";

function Shop() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = filter === "all" || p.category === filter;
    const matchSearch =
      search === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.description || "").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main>
      {/* Page Hero */}
      <section className="oc-page-hero">
        <div className="oc-container">
          <div className="oc-page-hero__icon">🏪</div>
          <h1 className="oc-page-hero__title">Tienda ÓpticosCare</h1>
          <p className="oc-page-hero__sub">
            Monturas y lentes de alta calidad con envío nacional
          </p>
        </div>
      </section>

      <div className="oc-container" style={{ paddingBottom: "4rem" }}>

        {/* Search + Filters bar */}
        <div className="oc-shop-toolbar">
          {/* Search */}
          <input
            className="oc-form-input oc-shop-toolbar__search"
            type="search"
            placeholder="🔍  Buscar productos…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Filters */}
          <div className="oc-filters oc-shop-toolbar__filters">
            {CATEGORIES.map(({ id, label }) => (
              <button
                key={id}
                className={`oc-filter-btn${filter === id ? " active" : ""}`}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Count */}
          <span className="oc-shop-toolbar__count">
            {filteredProducts.length} producto{filteredProducts.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Products grid */}
        {filteredProducts.length > 0 ? (
          <div className="oc-products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 2rem",
              color: "var(--mid)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
            <h3 style={{ color: "var(--dark)", marginBottom: "0.5rem" }}>
              Sin resultados
            </h3>
            <p>Prueba con otra categoría o término de búsqueda.</p>
            <button
              className="oc-btn oc-btn--outline"
              onClick={() => { setFilter("all"); setSearch(""); }}
              style={{ marginTop: "1rem" }}
            >
              Ver todos los productos
            </button>
          </div>
        )}

      </div>
    </main>
  );
}

export default Shop;
