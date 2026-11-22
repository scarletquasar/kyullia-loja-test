import React, { useEffect, useMemo, useState } from 'react'

const INSTAGRAM_URL = 'https://www.instagram.com/lojakyullia/'

const products = [
  {
    id: 1,
    name: 'Vestido Nara',
    category: 'Vestidos',
    price: 249.9,
    installment: '3x sem juros',
    badge: 'novo drop',
    code: 'KY · 001',
    image:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=86',
  },
  {
    id: 2,
    name: 'Blazer Lume',
    category: 'Conjuntos',
    price: 319.9,
    installment: '3x sem juros',
    badge: 'editorial',
    code: 'KY · 002',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=86',
  },
  {
    id: 3,
    name: 'Top Íris',
    category: 'Tops',
    price: 129.9,
    installment: '3x sem juros',
    badge: 'best seller',
    code: 'KY · 003',
    image:
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1000&q=86',
  },
  {
    id: 4,
    name: 'Saia Ponto',
    category: 'Saias',
    price: 189.9,
    installment: '3x sem juros',
    badge: 'últimas peças',
    code: 'KY · 004',
    image:
      'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=1000&q=86',
  },
  {
    id: 5,
    name: 'Bolsa Rastro',
    category: 'Acessórios',
    price: 159.9,
    installment: '3x sem juros',
    badge: 'novo drop',
    code: 'KY · 005',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=86',
  },
  {
    id: 6,
    name: 'Camisa Fluxo',
    category: 'Tops',
    price: 179.9,
    installment: '3x sem juros',
    badge: 'editorial',
    code: 'KY · 006',
    image:
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=1000&q=86',
  },
]

const categories = ['Tudo', 'Vestidos', 'Conjuntos', 'Tops', 'Saias', 'Acessórios']

const feedImages = [
  {
    src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=86',
    alt: 'Editorial de moda com look preto e textura urbana',
    label: 'look 01 / cidade',
  },
  {
    src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=86',
    alt: 'Modelo usando look vermelho em fundo neutro',
    label: 'look 02 / presença',
  },
  {
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=86',
    alt: 'Look casual com camisa clara e calça de alfaiataria',
    label: 'look 03 / leve',
  },
  {
    src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=86',
    alt: 'Editorial de moda em preto e branco',
    label: 'look 04 / noite',
  },
]

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  const paths = {
    bag: <><path d="M5 8.5h14l-1 11H6l-1-11Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    heart: <path d="m20.8 8.8-8.8 9-8.8-9A5.2 5.2 0 0 1 12 5a5.2 5.2 0 0 1 8.8 3.8Z" />,
    search: <><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 4.2 4.2" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.5 6.5h.01" /></>,
    arrowUp: <><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></>,
    trash: <><path d="M4 7h16M10 11v5M14 11v5" /><path d="m6 7 1 13h10l1-13M9 7V4h6v3" /></>,
  }

  return <svg {...common}>{paths[name]}</svg>
}

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Kyullia, voltar ao topo">
      <span className="brand-mark" aria-hidden="true">K</span>
      <span className="brand-word">KYULLIA</span>
    </a>
  )
}

function formatPrice(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

function ProductCard({ product, isFavorite, onFavorite, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={`${product.name}, ${product.category}`} loading="lazy" />
        <span className="product-badge text-small">{product.badge}</span>
        <button
          className={`icon-button product-favorite ${isFavorite ? 'is-favorite' : ''}`}
          type="button"
          onClick={() => onFavorite(product.id)}
          aria-label={isFavorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
          aria-pressed={isFavorite}
        >
          <Icon name="heart" size={19} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <small>{product.category}</small>
          <small>{product.code}</small>
        </div>
        <h4>{product.name}</h4>
        <div className="product-price-row">
          <p className="product-price">{formatPrice(product.price)}</p>
          <small>{product.installment}</small>
        </div>
        <button className="product-add" type="button" onClick={() => onAdd(product)}>
          <span className="text-small">Adicionar à sacola</span>
          <Icon name="plus" size={17} />
        </button>
      </div>
    </article>
  )
}

function App() {
  const [category, setCategory] = useState('Tudo')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [bag, setBag] = useState([])
  const [favorites, setFavorites] = useState([])
  const [toast, setToast] = useState('')

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR')
    return products.filter((product) => {
      const matchesCategory = category === 'Tudo' || product.category === category
      const matchesQuery = !normalizedQuery || `${product.name} ${product.category}`.toLocaleLowerCase('pt-BR').includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  const total = bag.reduce((sum, product) => sum + product.price, 0)

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [toast])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setBagOpen(false)
        setSearchOpen(false)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleAdd = (product) => {
    setBag((current) => [...current, product])
    setToast(`${product.name} entrou na sua sacola.`)
  }

  const handleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const scrollToCollection = () => {
    document.getElementById('colecao')?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitNewsletter = (event) => {
    event.preventDefault()
    setToast('Cadastro feito. O próximo drop chega primeiro por aqui.')
    event.currentTarget.reset()
  }

  return (
    <div className="app-shell" id="top">
      <a className="skip-link text-small" href="#conteudo">Pular para o conteúdo</a>

      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="text-small">frete grátis acima de R$ 299</span>
          <span className="utility-divider" aria-hidden="true" />
          <a className="text-small" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@lojakyullia no instagram</a>
          <span className="utility-divider" aria-hidden="true" />
          <span className="text-small">pix · cartão · carinho</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-inner">
          <button className="icon-button mobile-menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}>
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
          <Logo />
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            <a className="text-small" href="#colecao" onClick={() => setMenuOpen(false)}>coleção</a>
            <a className="text-small" href="#manifesto" onClick={() => setMenuOpen(false)}>manifesto</a>
            <a className="text-small" href="#instagram" onClick={() => setMenuOpen(false)}>diário visual</a>
          </nav>
          <div className="header-actions">
            <button className="icon-button" type="button" onClick={() => setSearchOpen((open) => !open)} aria-label="Abrir busca" aria-expanded={searchOpen}>
              <Icon name="search" size={20} />
            </button>
            <a className="icon-button desktop-only" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Abrir Instagram da Kyullia">
              <Icon name="instagram" size={20} />
            </a>
            <button className="bag-button" type="button" onClick={() => setBagOpen(true)} aria-label={`Abrir sacola com ${bag.length} item${bag.length === 1 ? '' : 'ns'}`}>
              <Icon name="bag" size={20} />
              <span className="text-small">sacola</span>
              <span className="bag-count" aria-live="polite">{bag.length}</span>
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="search-panel">
            <div className="container search-inner">
              <label className="text-small" htmlFor="product-search">buscar na kyullia</label>
              <div className="search-input-wrap">
                <Icon name="search" size={18} />
                <input id="product-search" type="search" autoFocus placeholder="ex.: vestido, top, bolsa" value={query} onChange={(event) => setQuery(event.target.value)} />
                {query && <button className="icon-button" type="button" onClick={() => setQuery('')} aria-label="Limpar busca"><Icon name="close" size={16} /></button>}
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="conteudo">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">KYULLIA · DROP 01 / 2026</p>
              <h1 id="hero-title">Vista o seu movimento.</h1>
              <p className="hero-description">Peças para quem muda de ideia, de rota e de ritmo — sem mudar de presença.</p>
              <div className="hero-actions">
                <button className="button button-dark" type="button" onClick={scrollToCollection}><span className="text-small">explorar o drop</span><Icon name="plus" size={17} /></button>
                <a className="text-link text-small" href="#manifesto">ler o manifesto</a>
              </div>
              <div className="hero-note">
                <span className="hero-note-mark" aria-hidden="true">✳</span>
                <p>moda independente, feita para durar na memória.</p>
              </div>
            </div>
            <div className="hero-visual" aria-label="Editorial do novo drop">
              <div className="hero-stamp">
                <span className="text-small">K</span>
                <span className="text-small">KYULLIA<br />EST. 2026</span>
              </div>
              <figure className="hero-main-card">
                <img src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=88" alt="Modelo usando uma peça escura em editorial de moda" />
                <figcaption>presença / 01</figcaption>
              </figure>
              <figure className="hero-side-card">
                <img src="https://images.unsplash.com/photo-1536243298747-ea8874136d64?auto=format&fit=crop&w=720&q=88" alt="Detalhe de tecido texturizado de uma peça de roupa" />
                <figcaption>textura<br />em movimento</figcaption>
              </figure>
              <div className="hero-vertical-label text-small">feito para ser visto</div>
            </div>
          </div>
          <div className="hero-marquee" aria-hidden="true">
            <div className="marquee-track text-small">KYULLIA · VISTA O SEU MOVIMENTO · KYULLIA · VISTA O SEU MOVIMENTO · KYULLIA · VISTA O SEU MOVIMENTO ·</div>
          </div>
        </section>

        <section className="feature-strip" aria-label="Vantagens Kyullia">
          <div className="container feature-grid">
            <div><span className="feature-number text-small">01</span><p>feito em pequenos drops</p></div>
            <div><span className="feature-number text-small">02</span><p>envio para todo o brasil</p></div>
            <div><span className="feature-number text-small">03</span><p>troca simples em até 7 dias</p></div>
            <div><span className="feature-number text-small">04</span><p>atendimento pelo instagram</p></div>
          </div>
        </section>

        <section className="collection-section section-space" id="colecao" aria-labelledby="collection-title">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">seleção atual · 06 peças</p>
                <h2 id="collection-title">O drop que resolve o look.</h2>
              </div>
              <p className="section-intro">Texturas precisas, volumes leves e aquela peça que faz o resto acontecer.</p>
            </div>
            <div className="collection-layout">
              <aside className="filter-sidebar" aria-label="Filtrar produtos">
                <p className="filter-title text-small">filtrar por categoria</p>
                <div className="category-list">
                  {categories.map((item) => (
                    <button key={item} className={`category-button text-small ${category === item ? 'is-selected' : ''}`} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>
                      <span>{item}</span>
                      <span className="category-dot" aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <div className="filter-note">
                  <span className="text-small">curadoria kyullia</span>
                  <p>“Menos excesso. Mais intenção.”</p>
                </div>
              </aside>
              <div className="product-area">
                <div className="product-toolbar">
                  <p className="text-small">{filteredProducts.length} {filteredProducts.length === 1 ? 'resultado' : 'resultados'}</p>
                  <button className="sort-button text-small" type="button" onClick={() => setToast('A curadoria já está em ordem de destaque.')}>ordem: destaque <span aria-hidden="true">⌄</span></button>
                </div>
                {filteredProducts.length > 0 ? (
                  <div className="product-grid">
                    {filteredProducts.map((product) => <ProductCard key={product.id} product={product} isFavorite={favorites.includes(product.id)} onFavorite={handleFavorite} onAdd={handleAdd} />)}
                  </div>
                ) : (
                  <div className="empty-state"><h3>Nenhuma peça encontrada.</h3><p>Experimente uma categoria diferente ou limpe a busca.</p><button className="button button-dark" type="button" onClick={() => { setCategory('Tudo'); setQuery('') }}><span className="text-small">limpar filtros</span></button></div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="manifesto-section section-space" id="manifesto" aria-labelledby="manifesto-title">
          <div className="container manifesto-grid">
            <div className="manifesto-mark" aria-hidden="true"><span>K</span><span>01</span></div>
            <div className="manifesto-copy">
              <p className="eyebrow">manifesto kyullia</p>
              <h2 id="manifesto-title">Roupa é linguagem. A sua não precisa de tradução.</h2>
              <p>Kyullia nasce para acompanhar o seu jeito de ocupar o espaço: sem fórmula pronta, sem tendência com prazo de validade. O design vem com intenção; o resto é seu.</p>
              <a className="text-link text-small" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">acompanhar no instagram <Icon name="instagram" size={17} /></a>
            </div>
            <div className="manifesto-quote"><blockquote>“A gente veste a mudança antes de entender para onde ela vai.”</blockquote><cite>— nota de ateliê, kyullia</cite></div>
          </div>
        </section>

        <section className="feed-section section-space" id="instagram" aria-labelledby="feed-title">
          <div className="container">
            <div className="section-heading feed-heading">
              <div><p className="eyebrow">diário visual · @lojakyullia</p><h2 id="feed-title">Visto por aqui.</h2></div>
              <a className="text-link text-small" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">abrir instagram <Icon name="instagram" size={17} /></a>
            </div>
            <div className="feed-grid">
              {feedImages.map((image) => <a className="feed-card" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" key={image.src}><img src={image.src} alt={image.alt} loading="lazy" /><span className="feed-label text-small">{image.label}</span></a>)}
            </div>
          </div>
        </section>

        <section className="newsletter-section section-space" aria-labelledby="newsletter-title">
          <div className="container newsletter-card">
            <div><p className="eyebrow">carta kyullia</p><h2 id="newsletter-title">Receba o próximo movimento.</h2></div>
            <form className="newsletter-form" onSubmit={submitNewsletter}><label className="text-small" htmlFor="email">seu melhor e-mail</label><div className="newsletter-input-row"><input id="email" name="email" type="email" required placeholder="voce@email.com" /><button className="button button-lime" type="submit"><span className="text-small">quero receber</span><Icon name="plus" size={17} /></button></div><small>Sem spam. Só drops, bastidores e boas referências.</small></form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand"><Logo /><p>moda independente<br />para o seu movimento.</p></div>
          <div className="footer-links"><div><p className="footer-heading text-small">navegar</p><a className="text-small" href="#colecao">coleção</a><a className="text-small" href="#manifesto">manifesto</a><a className="text-small" href="#instagram">instagram</a></div><div><p className="footer-heading text-small">ajuda</p><a className="text-small" href="#top">trocas e devoluções</a><a className="text-small" href="#top">envio</a><a className="text-small" href="#top">fale com a gente</a></div></div>
          <div className="footer-social"><p className="footer-heading text-small">siga o seu ritmo</p><a className="social-link text-small" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Icon name="instagram" size={17} /> @lojakyullia</a><p className="footer-small">© 2026 Kyullia. Feito no Brasil.</p></div>
        </div>
        <div className="container footer-bottom"><small>site conceito · drop 01</small><a className="back-top text-small" href="#top">voltar ao topo <Icon name="arrowUp" size={16} /></a></div>
      </footer>

      {bagOpen && <div className="drawer-layer" onClick={() => setBagOpen(false)}><aside className="bag-drawer" onClick={(event) => event.stopPropagation()} aria-label="Sacola de compras"><div className="drawer-header"><div><p className="eyebrow">sua seleção</p><h2>Sacola <span className="drawer-count">{bag.length}</span></h2></div><button className="icon-button" type="button" onClick={() => setBagOpen(false)} aria-label="Fechar sacola"><Icon name="close" size={21} /></button></div>{bag.length > 0 ? <><div className="bag-items">{bag.map((product, index) => <div className="bag-item" key={`${product.id}-${index}`}><img src={product.image} alt="" /><div><p>{product.name}</p><small>{formatPrice(product.price)}</small><button className="remove-item text-small" type="button" onClick={() => setBag((current) => current.filter((_, itemIndex) => itemIndex !== index))}><Icon name="trash" size={14} /> remover</button></div></div>)}</div><div className="drawer-total"><div><span className="text-small">subtotal</span><strong>{formatPrice(total)}</strong></div><button className="button button-dark" type="button" onClick={() => setToast('Checkout demonstrativo: conecte seu meio de pagamento para publicar.')}>finalizar pedido</button><small>frete calculado no checkout</small></div></> : <div className="bag-empty"><span className="bag-empty-mark"><Icon name="bag" size={28} /></span><h3>Sua sacola está leve.</h3><p>Escolha uma peça para começar o seu próximo look.</p><button className="button button-dark" type="button" onClick={() => { setBagOpen(false); scrollToCollection() }}><span className="text-small">ver coleção</span></button></div>}</aside></div>}
      {toast && <div className="toast" role="status"><span className="toast-mark">✳</span><span className="text-small">{toast}</span></div>}
    </div>
  )
}

export default App
