import React, { useEffect, useState } from 'react'
import catalog from './content/catalog.json'
import vestidoNara from './content/descriptions/vestido-nara.md?raw'
import blazerLume from './content/descriptions/blazer-lume.md?raw'
import topIris from './content/descriptions/top-iris.md?raw'
import saiaPonto from './content/descriptions/saia-ponto.md?raw'
import bolsaRastro from './content/descriptions/bolsa-rastro.md?raw'
import camisaFluxo from './content/descriptions/camisa-fluxo.md?raw'
import brincoPentagrama from './content/descriptions/brinco-pentagrama-gotico.md?raw'
import colarAnkh from './content/descriptions/colar-cruz-ankh.md?raw'
import correntePentagrama from './content/descriptions/corrente-tripla-pentagrama.md?raw'
import luvasArrastao from './content/descriptions/luvas-arrastao.md?raw'

const descriptions = {
  'vestido-nara': vestidoNara, 'blazer-lume': blazerLume, 'top-iris': topIris,
  'saia-ponto': saiaPonto, 'bolsa-rastro': bolsaRastro, 'camisa-fluxo': camisaFluxo,
  'brinco-pentagrama-gotico': brincoPentagrama, 'colar-cruz-ankh': colarAnkh,
  'corrente-tripla-pentagrama': correntePentagrama, 'luvas-arrastao': luvasArrastao,
}

const products = catalog.products.map((product) => ({
  ...product,
  images: product.images.map((path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`),
  description: descriptions[product.slug] || '',
}))

const accessoryFilters = [
  { label: 'Brincos', value: 'Brincos' },
  { label: 'Colares', value: 'Colares' },
  { label: 'Correntes', value: 'Correntes' },
  { label: 'Luvas', value: 'Luvas' },
  { label: 'Pulseiras', value: 'Pulseiras' },
  { label: 'Anéis', value: 'Anéis' },
]

const categoryCards = [
  { label: 'Todos', value: 'Tudo', slug: 'tudo', image: '/kyullia-logo.png', imageAlt: 'Logo Kyullia', isLogo: true },
  { label: 'Maquiagens', value: 'Maquiagens', slug: 'maquiagens', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=500&q=80', imageAlt: 'Maquiagem e pincéis' },
  { label: 'Brincos', value: 'Brincos', slug: 'brincos', image: '/products/brinco-pentagrama/01-pentagrama-invertido.webp', imageAlt: 'Brinco de pentagrama' },
  { label: 'Colares', value: 'Colares', slug: 'colares', image: '/products/colar-ankh/01-fundo-vermelho.jpg', imageAlt: 'Colar de cruz ansata' },
  { label: 'Correntes', value: 'Correntes', slug: 'correntes', image: '/products/corrente-pentagrama/01-corrente-tripla-pentagrama.png', imageAlt: 'Corrente tripla de pentagrama' },
  { label: 'Luvas', value: 'Luvas', slug: 'luvas', image: '/products/luvas-arrastao/01-luvas-arrastao.jpg', imageAlt: 'Luvas longas arrastão' },
  { label: 'Pulseiras', value: 'Pulseiras', slug: 'pulseiras', image: '/kyullia-hero-bracelets.png', imageAlt: 'Pulseiras góticas' },
  { label: 'Anéis', value: 'Anéis', slug: 'aneis', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80', imageAlt: 'Anel prateado' },
]

const categoryValuesBySlug = Object.fromEntries(categoryCards.map((item) => [item.slug, item.value]))

function categoryLabel(value) {
  if (value === 'Tudo') return 'Todos'
  return value
}

function categorySlug(value) {
  return categoryCards.find((item) => item.value === value)?.slug || 'tudo'
}

function assetUrl(path) {
  if (/^https?:\/\//.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    arrowLeft: <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>,
    cart: <><path d="M4 5h2l1.7 9.2a2 2 0 0 0 2 1.6h6.8a2 2 0 0 0 1.9-1.4L20 8H7" /><circle cx="10" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    external: <><path d="M14 5h5v5" /><path d="m19 5-8 8" /><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" /></>,
    eye: <><path d="M2.5 12s3.3-5 9.5-5 9.5 5 9.5 5-3.3 5-9.5 5-9.5-5-9.5-5Z" /><circle cx="12" cy="12" r="2.2" /></>,
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.5 6.5h.01" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    minus: <path d="M6 12h12" />,
    plus: <><path d="M6 12h12" /><path d="M12 6v12" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.2" /><path d="m16 16 4.5 4.5" /></>,
    trash: <><path d="M4 7h16" /><path d="M10 11v5" /><path d="M14 11v5" /><path d="m6 7 1 13h10l1-13" /><path d="M9 7V4h6v3" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Logo() {
  return <a className="brand" href="#top" aria-label="Kyullia, início"><span className="brand-logo-frame"><img className="brand-logo" src={assetUrl('/kyullia-logo.png')} alt="Kyullia" /></span></a>
}

function formatPrice(value) {
  if (typeof value !== 'number') return 'consulte o valor'
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

function normalizeSearchText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function ProductPrice({ product, detail = false }) {
  return <p className={detail ? 'detail-price' : 'product-price'}>{formatPrice(product.price)}</p>
}

function getRoute() {
  const hash = window.location.hash.replace(/^#/, '')
  if (hash === 'sobre') return { type: 'about' }
  if (hash.startsWith('produto/')) return { type: 'product', slug: hash.replace('produto/', '') }
  if (hash.startsWith('categoria/')) return { type: 'category', categorySlug: hash.replace('categoria/', '') }
  return { type: 'home' }
}

function leadDescription(source) {
  const paragraph = source.split(/\n\s*\n/).find((block) => !block.trim().startsWith('#')) || ''
  return paragraph.replace(/\n/g, ' ').trim()
}

function Header({ onToggleSidebar, searchOpen, searchQuery, onSearchChange, onToggleSearch, onClearSearch, onSelectCategory, onNavigateCategory, activeCategory }) {
  const [accessoriesOpen, setAccessoriesOpen] = useState(false)
  return <header className="site-header">
    <div className="container header-top">
      <div className="header-brand-group"><button className="icon-button sidebar-toggle" type="button" onClick={onToggleSidebar} aria-label="Abrir menu lateral"><Icon name="menu" size={21} /></button><Logo /></div>
      <div className="header-search-area">{searchOpen ? <label className="header-search is-open"><Icon name="search" size={18} /><input autoFocus value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="pesquisar peças" aria-label="Pesquisar peças" /><button className="search-clear" type="button" onClick={onClearSearch} aria-label="Limpar pesquisa"><Icon name="close" size={16} /></button></label> : <button className="header-search-trigger" type="button" onClick={onToggleSearch}><Icon name="search" size={18} /><span>pesquisar</span></button>}</div>
      <div className="header-actions" aria-hidden="true" />
    </div>
    <nav className="hub-nav" aria-label="Navegação principal"><div className="container hub-nav-inner">
      <button className={activeCategory === 'Tudo' ? 'hub-link is-active' : 'hub-link'} type="button" onClick={() => onSelectCategory('Tudo')}>início</button>
      <div className={accessoriesOpen ? 'hub-dropdown is-open' : 'hub-dropdown'} onMouseLeave={() => setAccessoriesOpen(false)}><button className="hub-link hub-dropdown-trigger" type="button" aria-expanded={accessoriesOpen} onClick={() => setAccessoriesOpen((open) => !open)}>acessórios <Icon name="chevron" size={14} /></button><div className="hub-dropdown-menu">{accessoryFilters.map((item) => <button key={item.label} type="button" onClick={() => { setAccessoriesOpen(false); onNavigateCategory(item.value) }}>{item.label}</button>)}</div></div>
      <button className={activeCategory === 'Decorações' ? 'hub-link is-active' : 'hub-link'} type="button" onClick={() => onSelectCategory('Decorações')}>decorações</button>
      <button className={activeCategory === 'Maquiagens' ? 'hub-link is-active' : 'hub-link'} type="button" onClick={() => onSelectCategory('Maquiagens')}>maquiagens</button>
      <button className={activeCategory === 'Utilidades' ? 'hub-link is-active' : 'hub-link'} type="button" onClick={() => onSelectCategory('Utilidades')}>utilidades</button>
    </div></nav>
  </header>
}

function SidePanel({ open, onClose }) {
  return <><button className={open ? 'side-panel-backdrop is-open' : 'side-panel-backdrop'} type="button" onClick={onClose} aria-label="Fechar menu lateral" /><aside className={open ? 'side-panel is-open' : 'side-panel'} aria-label="Menu lateral"><div className="side-panel-top"><p className="eyebrow">Navegar</p><button className="icon-button" type="button" onClick={onClose} aria-label="Fechar menu"><Icon name="close" /></button></div></aside></>
}

function MarketplaceButton({ product }) {
  return <a className="marketplace-button" href={product.buyUrl} target="_blank" rel="noreferrer" aria-label={`Abrir ${product.name} no Mercado Livre`}><img src={assetUrl('/mercado-livre-logo.png')} alt="" /></a>
}

function ProductCard({ product, index = 0 }) {
  const productHref = '#produto/' + product.slug
  return <article className="product-card product-card-reveal" style={{ '--reveal-index': index }}><a className="product-image-wrap" href={productHref} aria-label={'Ver detalhes de ' + product.name}><img src={product.images[0]} alt={product.name + ', ' + product.category} loading="lazy" decoding="async" /></a><div className="product-info"><small className="product-category">{product.category}</small><h3><a href={productHref}>{product.name}</a></h3><div className="product-price-line"><ProductPrice product={product} /><MarketplaceButton product={product} /></div></div></article>
}

function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragStart, setDragStart] = useState(null)
  const [carouselDirection, setCarouselDirection] = useState(1)
  const carouselProducts = products.slice(0, 5)
  const product = carouselProducts[activeIndex]
  const [carouselImage, setCarouselImage] = useState(() => product.images[Math.floor(Math.random() * product.images.length)])
  useEffect(() => {
    const timer = window.setTimeout(() => moveCarousel(1), 6000)
    return () => window.clearTimeout(timer)
  }, [activeIndex, carouselProducts.length])
  useEffect(() => {
    setCarouselImage(product.images[Math.floor(Math.random() * product.images.length)])
  }, [activeIndex, product])
  function moveCarousel(direction) {
    setCarouselDirection(direction)
    setActiveIndex((current) => (current + direction + carouselProducts.length) % carouselProducts.length)
  }
  function selectCarousel(index) {
    if (index === activeIndex) return
    setCarouselDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }
  function handlePointerDown(event) {
    setDragStart(event.clientX)
  }
  function handlePointerUp(event) {
    if (dragStart === null) return
    const distance = event.clientX - dragStart
    if (Math.abs(distance) > 45) moveCarousel(distance < 0 ? 1 : -1)
    setDragStart(null)
  }
  return <div className="hero-carousel" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => setDragStart(null)}><a key={product.id} className={carouselDirection > 0 ? 'hero-carousel-link is-next' : 'hero-carousel-link is-previous'} href={'#produto/' + product.slug} aria-label={'Acessar ' + product.name} aria-live="polite"><span className="hero-carousel-image"><img src={carouselImage} alt={product.name} /></span><span className="hero-carousel-copy"><small>{product.category}</small><strong>{product.name}</strong><em><Icon name="eye" size={16} />acessar item</em></span></a><button className="hero-carousel-next" type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => moveCarousel(1)} aria-label="Próximo anúncio"><Icon name="arrow" size={20} /></button><div className="hero-carousel-dots" aria-label="Anúncios do carrossel">{carouselProducts.map((item, index) => <button key={item.id} className={index === activeIndex ? 'hero-carousel-dot is-active' : 'hero-carousel-dot'} type="button" onPointerDown={(event) => event.stopPropagation()} onClick={() => selectCarousel(index)} aria-label={'Ver anúncio ' + (index + 1)} aria-current={index === activeIndex ? 'true' : undefined} />)}</div></div>
}

function CategoryBubble({ category, index = 0 }) {
  return <a className="category-bubble category-bubble-reveal" style={{ '--reveal-index': index }} href={'#categoria/' + category.slug} aria-label={'Abrir catálogo de ' + category.label}><span className={category.isLogo ? 'category-bubble-image is-logo' : 'category-bubble-image'}><img src={assetUrl(category.image)} alt={category.imageAlt} loading="lazy" /></span><span>{category.label}</span></a>
}

function CategoryStrip() {
  return <section className="category-strip" aria-labelledby="category-title"><div className="container category-strip-inner"><p id="category-title" className="eyebrow">Categorias</p><div className="category-bubbles">{categoryCards.map((category, index) => <CategoryBubble key={category.slug} category={category} index={index} />)}</div></div></section>
}

function FutureReleases() {
  const [open, setOpen] = useState(false)
  return <div className="future-releases" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}><button className={open ? 'future-releases-toggle is-open' : 'future-releases-toggle'} type="button" aria-expanded={open} onClick={() => setOpen((current) => !current)}><span>em breve/eventualmente:</span><Icon name="arrow" size={15} /></button><div className={open ? 'future-releases-panel is-open' : 'future-releases-panel'} aria-hidden={!open}><ul><li>ecobags com arte própria;</li><li>kits de maquiagem;</li><li>patches de bandas;</li><li>mais acessórios.</li></ul></div></div>
}

function HomePage({ category, query, onSelectCategory }) {
  const normalizedQuery = normalizeSearchText(query.trim())
  const filteredProducts = products.filter((product) => (category === 'Tudo' || product.category === category) && (!normalizedQuery || normalizeSearchText(`${product.name} ${product.category}`).includes(normalizedQuery)))
  return <main id="conteudo">
    <section className="hero-section" aria-labelledby="hero-title"><div className="container hero-grid"><div className="hero-side-stack"><a className="hero-side-link" href="#sobre" aria-label="O que é a loja Kyullia?">O que é a loja Kyullia?</a><FutureReleases /></div><div className="hero-copy"><h1 id="hero-title">Kyullia</h1></div><HeroCarousel /></div></section>
    <CategoryStrip />
    <section className="collection-section section-space" id="colecao" aria-labelledby="collection-title"><div className="container"><div className="section-heading"><h2 id="collection-title">Catálogo</h2></div>{filteredProducts.length > 0 ? <div key={`home-products-${category}-${normalizedQuery}`} className="product-grid">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="empty-state"><span className="empty-state-mark">K</span><h3>Nada por aqui ainda.</h3><p>Essa categoria entra em breve. Volte para o início e continue olhando a coleção atual.</p></div>}</div></section>
  </main>
}

function CategoryPage({ value }) {
  const filteredProducts = products.filter((product) => value === 'Tudo' || product.category === value)
  const label = categoryLabel(value)
  return <main className="catalog-page" id="conteudo"><section className="catalog-page-heading"><div className="container"><PageBackButton /><p className="eyebrow">catálogo</p><h1>Catálogo - {label}</h1></div></section><section className="collection-section section-space"><div className="container">{filteredProducts.length > 0 ? <div key={`category-products-${value}`} className="product-grid">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="empty-state"><span className="empty-state-mark">K</span><h3>Nada por aqui ainda.</h3><p>Essa categoria entra em breve. Volte ao catálogo para continuar olhando a coleção atual.</p></div>}</div></section></main>
}

function PageBackButton() {
  function goBack() {
    if (window.history.length > 1) window.history.back()
    else window.location.hash = 'top'
  }
  return <button className="page-back-button" type="button" onClick={goBack} aria-label="Voltar para a página anterior"><Icon name="arrowLeft" size={24} /></button>
}

function ProductDetail({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0])
  useEffect(() => setSelectedImage(product.images[0]), [product.slug, product.images])
  return <main className="product-detail-page" id="conteudo"><div className="container product-breadcrumb"><PageBackButton /></div><section className="container product-simple-grid" aria-labelledby="product-title"><div className="product-gallery"><div className="product-detail-main-image"><img src={selectedImage} alt={product.name + ', imagem do produto'} /></div>{product.images.length > 1 && <div className="product-thumbnails" aria-label="Galeria do produto">{product.images.map((image, index) => <button key={image} className={selectedImage === image ? 'product-thumbnail is-selected' : 'product-thumbnail'} type="button" onClick={() => setSelectedImage(image)} aria-label={`Ver imagem ${index + 1} de ${product.name}`}><img src={image} alt="" /></button>)}</div>}</div><div className="product-detail-copy"><p className="eyebrow">{product.category}</p><h1 id="product-title">{product.name}</h1><ProductPrice product={product} detail /><div className="product-detail-sections"><p className="detail-section-title">Descrição:</p><p className="detail-section-title">Informações do Produto:</p></div><div className="detail-actions"><a className="button button-outline" href={product.buyUrl} target="_blank" rel="noreferrer">Comprar pelo Mercado Livre</a></div><p className="purchase-note">Compra disponível pelo anúncio no Mercado Livre.</p></div></section></main>
}

function AboutPage() {
  return <main className="content-page about-page" id="conteudo"><div className="container narrow-content"><PageBackButton /><div className="about-heading"><h1>O que é a Kyullia?</h1></div><p>A Kyullia é uma loja 100% online, recente e ainda em desenvolvimento, onde nosso foco é trazer para as pessoas — góticas, alternativas, e/ou de outras subculturas undergrounds — moda, acessórios, decorações e itens similares a um preço mais acessível, tentando focar como um diferencial a produção de itens tanto artesanais, quanto customizados. A reunião, em um só lugar, de diferentes itens nichados que geralmente seriam difíceis de achar, também faz parte do propósito da Kyullia.</p><p>Partindo da similaridade de muitos ethos — ou, podemos também dizer, dos princípios — de muitas subculturas que fogem ou simplesmente não se encaixam nos padrões, buscamos ser uma opção a mais de lugar para você que quer incorporar a moda ou estética alternativa, dispensando a compra de fast fashion e deixando de lado lojas alternativas caríssimas, na medida do possível.</p><p><strong><em>É também importante dizer que estamos ainda no comecinho do comecinho.</em></strong> Nosso catálogo ainda não tem os exatos preços que gostaríamos, e ainda não temos um foco em itens customizados ou feitos 100% por nós; mas ainda chegaremos lá. <em>Isso será possível assim que, em breve, incorporarmos a venda e entrega nativa</em> (dentro do nosso próprio site), sem depender de outras plataformas. Sendo assim, <strong>neste exato momento</strong> nossa única forma de venda é <em>pela nossa loja no <a href="https://lista.mercadolivre.com.br/_CustId_3845866795?utm_source=chatgpt.com" target="_blank" rel="noreferrer">Mercado Livre</a>.</em></p><p>Apesar disso, já estamos no ar justamente para uma construção de confiança e divulgação, e claro, já ter nosso lugarzinho. Então sinta-se livre para compartilhar o nosso site ou comprar na nossa loja, para nos apoiar e ajudar a crescer nesse começo tão importante! Se quiser, pode seguir a gente no Instagram também: <a href="https://www.instagram.com/lojakyullia/" target="_blank" rel="noreferrer">@lojakyullia</a></p></div></main>
}

function CartDrawer({ open, cart, onClose, onChangeQuantity, onRemove, onClear }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return <><button className={open ? 'cart-backdrop is-open' : 'cart-backdrop'} type="button" onClick={onClose} aria-label="Fechar carrinho" /><aside className={open ? 'cart-drawer is-open' : 'cart-drawer'} aria-label="Carrinho"><div className="cart-drawer-top"><div><p className="eyebrow">sua seleção</p><h2>carrinho</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label="Fechar carrinho"><Icon name="close" /></button></div>{cart.length === 0 ? <div className="cart-empty"><span className="empty-state-mark">K</span><p>Seu carrinho está vazio.</p><a className="button button-outline" href="#colecao" onClick={onClose}>ver peças</a></div> : <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={item.images[0]} alt="" /><div className="cart-item-copy"><h3>{item.name}</h3><p>{formatPrice(item.price)}</p><div className="quantity-control"><button type="button" onClick={() => onChangeQuantity(item.id, -1)} aria-label="Diminuir quantidade"><Icon name="minus" size={14} /></button><span>{item.quantity}</span><button type="button" onClick={() => onChangeQuantity(item.id, 1)} aria-label="Aumentar quantidade"><Icon name="plus" size={14} /></button></div></div><button className="cart-remove" type="button" onClick={() => onRemove(item.id)} aria-label={`Remover ${item.name}`}><Icon name="trash" size={16} /></button></div>)}</div><div className="cart-summary"><div><span>total</span><strong>{formatPrice(total)}</strong></div><p>Finalize a compra pelo anúncio correspondente no Mercado Livre.</p><button className="button button-accent" type="button" onClick={onClear}>limpar carrinho</button></div></>}</aside></>
}

function App() {
  const [route, setRoute] = useState({ type: 'home' })
  const [category, setCategory] = useState('Tudo')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [sidePanelOpen, setSidePanelOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('kyullia-cart') || '[]') } catch { return [] } })
  const [toast, setToast] = useState('')
  useEffect(() => { if (window.location.hash) window.history.replaceState(null, document.title, window.location.pathname + window.location.search); const onHashChange = () => { setRoute(getRoute()); window.scrollTo({ top: 0, behavior: 'smooth' }) }; window.addEventListener('hashchange', onHashChange); return () => window.removeEventListener('hashchange', onHashChange) }, [])
  useEffect(() => { localStorage.setItem('kyullia-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { const current = products.find((product) => product.slug === route.slug); const categoryValue = categoryValuesBySlug[route.categorySlug] || 'Tudo'; document.title = route.type === 'about' ? 'O que é a Kyullia? — Kyullia' : route.type === 'category' ? `Catálogo - ${categoryLabel(categoryValue)} — Kyullia` : current ? `${current.name} — Kyullia` : 'Kyullia — Vista o seu movimento' }, [route])
  useEffect(() => { if (!toast) return undefined; const timer = window.setTimeout(() => setToast(''), 2600); return () => window.clearTimeout(timer) }, [toast])
  const selectedProduct = products.find((product) => product.slug === route.slug)
  function selectCategory(nextCategory) { setCategory(nextCategory); window.location.hash = 'top'; window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0) }
  function navigateCategory(nextCategory) { window.location.hash = 'categoria/' + categorySlug(nextCategory) }
  function addToCart(product) { setCart((current) => { const existing = current.find((item) => item.id === product.id); return existing ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { id: product.id, name: product.name, price: product.price, images: product.images, quantity: 1 }] }); setToast(`${product.name} foi adicionado ao carrinho.`) }
  function changeQuantity(id, delta) { setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)) }
  function removeFromCart(id) { setCart((current) => current.filter((item) => item.id !== id)) }
  const categoryPageValue = categoryValuesBySlug[route.categorySlug] || 'Tudo'
  return <div className="app-shell" id="top"><a className="skip-link text-small" href="#conteudo">Pular para o conteúdo</a><Header onToggleSidebar={() => setSidePanelOpen(true)} searchOpen={searchOpen} searchQuery={searchQuery} onSearchChange={setSearchQuery} onToggleSearch={() => setSearchOpen((open) => !open)} onClearSearch={() => { setSearchQuery(''); setSearchOpen(false) }} onSelectCategory={selectCategory} onNavigateCategory={navigateCategory} activeCategory={category} /><SidePanel open={sidePanelOpen} onClose={() => setSidePanelOpen(false)} />{route.type === 'product' && selectedProduct ? <ProductDetail product={selectedProduct} /> : route.type === 'about' ? <AboutPage /> : route.type === 'category' ? <CategoryPage value={categoryPageValue} /> : <HomePage category={category} query={searchQuery} onSelectCategory={selectCategory} />}<footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><Logo /><p>moda alternativa<br />para o seu movimento.</p></div><div className="footer-links"><div><p className="footer-heading text-small">navegar</p><a className="text-small" href="#colecao">catálogo</a><a className="text-small" href="#sobre">o que é a loja Kyullia?</a></div></div><div className="footer-social"><p className="footer-heading text-small">siga</p><a className="social-link text-small" href={catalog.site.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" size={17} /> @lojakyullia</a></div></div><div className="container footer-bottom"><small>© 2026 Kyullia.</small><a className="back-top text-small" href="#top">voltar ao topo <Icon name="arrow" size={16} /></a></div></footer>{toast && <div className="toast" role="status"><span className="toast-mark">✦</span>{toast}</div>}</div>
}

export default App

