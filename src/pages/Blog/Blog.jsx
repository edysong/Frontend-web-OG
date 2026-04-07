import { useState } from "react";

const BLOG_POSTS = [
  {
    id: 1,
    title: "¿Cada cuánto tiempo debes hacerte un examen de vista?",
    excerpt:
      "La salud visual es una de las áreas más descuidadas por los colombianos. Te explicamos con qué frecuencia debes visitar al optómetra según tu edad y condición.",
    category: "Salud Visual",
    date: "2026-03-15",
    readTime: "4 min",
    author: "Dra. Camila Restrepo",
    authorRole: "Optómetra",
    emoji: "👁️",
    gradient: "linear-gradient(135deg, #e6f7f6 0%, #c8efed 100%)",
    featured: true,
  },
  {
    id: 2,
    title: "Lentes fotocromáticos vs lentes de sol: ¿cuál elegir?",
    excerpt:
      "Comparamos ambas opciones en términos de precio, comodidad, protección UV y uso en el día a día para ayudarte a tomar la mejor decisión.",
    category: "Productos",
    date: "2026-02-28",
    readTime: "5 min",
    author: "Dr. Alejandro Mora",
    authorRole: "Especialista",
    emoji: "🌞",
    gradient: "linear-gradient(135deg, #fefce8 0%, #fef9c3 100%)",
    featured: false,
  },
  {
    id: 3,
    title: "Síndrome de visión por computadora: síntomas y soluciones",
    excerpt:
      "Millones de personas sufren fatiga ocular digital sin saberlo. Descubre los síntomas, causas y cómo prevenirlo con buenos hábitos y los lentes correctos.",
    category: "Tecnología",
    date: "2026-02-10",
    readTime: "6 min",
    author: "Dra. Valentina Cruz",
    authorRole: "Investigadora",
    emoji: "💻",
    gradient: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
    featured: false,
  },
  {
    id: 4,
    title: "Cómo leer tu fórmula óptica correctamente",
    excerpt:
      "OD, OI, esfera, cilindro, eje, adición… Tu receta médica parece un idioma desconocido. Te explicamos cada valor de manera clara y sencilla.",
    category: "Educación",
    date: "2026-01-22",
    readTime: "7 min",
    author: "Dr. Alejandro Mora",
    authorRole: "Especialista",
    emoji: "📋",
    gradient: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
    featured: false,
  },
  {
    id: 5,
    title: "Guía de monturas 2026: tendencias y cómo elegir la correcta",
    excerpt:
      "Las monturas son accesorios y herramientas médicas a la vez. Esta guía te muestra las tendencias del año y cómo encontrar la que mejor se adapta a tu rostro.",
    category: "Moda",
    date: "2026-01-08",
    readTime: "5 min",
    author: "Dra. Camila Restrepo",
    authorRole: "Optómetra",
    emoji: "🕶️",
    gradient: "linear-gradient(135deg, #fdf4ff 0%, #fae8ff 100%)",
    featured: false,
  },
];

const CATEGORIES = ["Todos", "Salud Visual", "Productos", "Tecnología", "Educación", "Moda"];

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Blog() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const featured = BLOG_POSTS.find((p) => p.featured);
  const rest = BLOG_POSTS.filter((p) => !p.featured);

  const filtered =
    activeCategory === "Todos"
      ? rest
      : rest.filter((p) => p.category === activeCategory);

  return (
    <main>
      {/* Page hero */}
      <section className="oc-page-hero">
        <div className="oc-container">
          <div className="oc-page-hero__icon">📰</div>
          <h1 className="oc-page-hero__title">Blog ÓpticosCare</h1>
          <p className="oc-page-hero__sub">
            Artículos de salud visual escritos por nuestros especialistas
          </p>
        </div>
      </section>

      <div className="oc-container" style={{ paddingBottom: "4rem" }}>

        {/* Featured post */}
        {featured && (
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="oc-blog-featured">
              <div
                className="oc-blog-featured__cover"
                style={{ background: featured.gradient }}
              >
                <span style={{ fontSize: "5rem" }}>{featured.emoji}</span>
              </div>
              <div className="oc-blog-featured__body">
                <span className="oc-badge oc-badge--primary" style={{ marginBottom: "0.75rem" }}>
                  Destacado · {featured.category}
                </span>
                <h2 className="oc-blog-featured__title">{featured.title}</h2>
                <p className="oc-blog-featured__excerpt">{featured.excerpt}</p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "0.75rem",
                    paddingTop: "1rem",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.82rem",
                      color: "var(--mid)",
                    }}
                  >
                    <div className="oc-blog-card__avatar">👩‍⚕️</div>
                    <span>
                      <strong style={{ color: "var(--dark)" }}>
                        {featured.author}
                      </strong>{" "}
                      · {formatDate(featured.date)} · {featured.readTime} lectura
                    </span>
                  </div>
                  <button className="oc-btn oc-btn--primary">
                    Leer artículo →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Category filters */}
        <div className="oc-filters" style={{ marginBottom: "1.75rem" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`oc-filter-btn${activeCategory === cat ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts grid */}
        {filtered.length > 0 ? (
          <div className="row g-4">
            {filtered.map((post) => (
              <div key={post.id} className="col-md-6 col-lg-4">
                <article className="oc-blog-card">
                  <div
                    className="oc-blog-card__cover"
                    style={{ background: post.gradient }}
                  >
                    <span style={{ fontSize: "3rem" }}>{post.emoji}</span>
                  </div>

                  <div className="oc-blog-card__body">
                    <div className="oc-blog-card__meta">
                      <span className="oc-badge oc-badge--primary" style={{ padding: "0.2rem 0.6rem", fontSize: "0.7rem" }}>
                        {post.category}
                      </span>
                      <span>·</span>
                      <span>{post.readTime} lectura</span>
                    </div>

                    <h3 className="oc-blog-card__title">{post.title}</h3>
                    <p className="oc-blog-card__excerpt">{post.excerpt}</p>

                    <div className="oc-blog-card__footer">
                      <div className="oc-blog-card__author">
                        <div className="oc-blog-card__avatar">👨‍⚕️</div>
                        <div>
                          <div style={{ fontWeight: 600, color: "var(--dark)", fontSize: "0.78rem" }}>
                            {post.author}
                          </div>
                          <div style={{ fontSize: "0.7rem", color: "var(--mid)" }}>
                            {formatDate(post.date)}
                          </div>
                        </div>
                      </div>
                      <button className="oc-blog-card__read oc-btn oc-btn--ghost oc-btn--sm">
                        Leer
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--mid)" }}>
            <p style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📭</p>
            <p>No hay artículos en esta categoría aún.</p>
          </div>
        )}

        {/* Newsletter */}
        <div
          style={{
            marginTop: "4rem",
            background: "var(--dark)",
            borderRadius: "var(--radius-xl)",
            padding: "3rem 2rem",
            textAlign: "center",
          }}
        >
          <h3 style={{ color: "#fff", marginBottom: "0.5rem" }}>
            ✉️ Recibe artículos en tu email
          </h3>
          <p style={{ color: "rgba(255,255,255,.65)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            Contenido de salud visual de nuestros especialistas, sin spam
          </p>
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              maxWidth: 440,
              margin: "0 auto",
              flexWrap: "wrap",
            }}
          >
            <input
              className="oc-form-input"
              type="email"
              placeholder="tu@correo.com"
              style={{
                flex: 1,
                background: "rgba(255,255,255,.08)",
                borderColor: "rgba(255,255,255,.2)",
                color: "#fff",
              }}
            />
            <button className="oc-btn oc-btn--primary">
              Suscribirme
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Blog;
