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
  'vestido-nara': vestidoNara,
  'blazer-lume': blazerLume,
  'top-iris': topIris,
  'saia-ponto': saiaPonto,
  'bolsa-rastro': bolsaRastro,
  'camisa-fluxo': camisaFluxo,
  'brinco-pentagrama-gotico': brincoPentagrama,
  'colar-cruz-ankh': colarAnkh,
  'corrente-tripla-pentagrama': correntePentagrama,
  'luvas-arrastao': luvasArrastao,
}

function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

const products = catalog.products.map((product) => ({
  ...product,
  images: product.images.map(assetUrl),
  description: descriptions[product.slug] || '',
}))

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
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    external: <><path d="M14 5h5v5" /><path d="m19 5-8 8" /><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" /></>,
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.5 6.5h.01" /></>,
  }

  return <svg {...common}>{paths[name]}</svg>
}

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Kyullia, voltar ao topo">
      <span className="brand-logo-frame"><img className="brand-logo" src={assetUrl('/kyullia-logo.png')} alt="Kyullia" /></span>
    </a>
  )
}

function formatPrice(value) {
  if (typeof value !== 'number') return 'consulte o valor'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

function ProductPrice({ product, detail = false }) {
  return (
    <p className={detail ? 'detail-price' : 'product-price'}>
      {formatPrice(product.price)}
      {typeof product.originalPrice === 'number' && <del className="product-original-price">{formatPrice(product.originalPrice)}</del>}
    </p>
  )
}

function getProductSlug() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash.startsWith('produto/') ? hash.replace('produto/', '') : null
}

function MarkdownContent({ source }) {
  const blocks = source.trim().split(/\n\s*\n/).filter(Boolean)

  return (
    <div className="markdown-copy">
      {blocks.map((block, index) => {
        const lines = block.split('\n').map((line) => line.trim()).filter(Boolean)
        if (lines.every((line) => line.startsWith('- '))) {
          return <ul key={index}>{lines.map((line) => <li key={line}>{line.slice(2)}</li>)}</ul>
        }
        if (lines[0].startsWith('## ')) return <h3 key={index}>{lines[0].slice(3)}</h3>
        return <p key={index}>{lines.join(' ')}</p>
      })}
    </div>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="container nav-inner"><Logo /></div>
    </header>
  )
}

function ProductCard({ product }) {
  const productHref = '#produto/' + product.slug

  return (
    <article className="product-card">
      <a className="product-image-wrap" href={productHref} aria-label={'Ver detalhes de ' + product.name}>
        <img src={product.images[0]} alt={product.name + ', ' + product.category} loading="lazy" decoding="async" />
      </a>
      <div className="product-info">
        <div className="product-meta"><small>{product.category}</small></div>
        <h3><a href={productHref}>{product.name}</a></h3>
        <div className="product-price-row"><ProductPrice product={product} /></div>
        <a className="button button-accent product-card-cta" href={productHref}><span className="text-small">comprar agora</span><Icon name="arrow" size={16} /></a>
      </div>
    </article>
  )
}

function HomePage() {
  const [category, setCategory] = useState('Tudo')
  const hero = catalog.site.hero
  const filteredProducts = products.filter((product) => category === 'Tudo' || product.category === category)
  const scrollToCollection = () => document.getElementById('colecao')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <main id="conteudo">
      <section className="hero-section" aria-labelledby="hero-title" style={{ '--hero-image': `url("${assetUrl(hero.image)}")` }}>
        <div className="hero-image-layer" role="img" aria-label={hero.imageAlt} />
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{hero.title}</h1>
            <a className="button button-accent" href={hero.primaryCta.href}><span className="text-small">{hero.primaryCta.label}</span><Icon name="arrow" size={17} /></a>
          </div>
        </div>
      </section>

      <section className="category-strip" aria-labelledby="category-title">
        <div className="container category-strip-inner">
          <p id="category-title" className="eyebrow">comprar por categoria</p>
          <div className="category-links">
            {catalog.categories.filter((item) => item !== 'Tudo').map((item) => <button key={item} className="category-link text-small" type="button" onClick={() => { setCategory(item); scrollToCollection() }}>{item}</button>)}
          </div>
        </div>
      </section>

      <section className="collection-section section-space" id="colecao" aria-labelledby="collection-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">catálogo · {products.length} peças</p><h2 id="collection-title">O catálogo.</h2></div><p className="section-intro">Uma seleção curta, feita para olhar rápido e escolher melhor.</p></div>
          <div className="collection-controls"><div className="category-filters" aria-label="Filtrar por categoria">{catalog.categories.map((item) => <button key={item} className={['filter-chip text-small', category === item ? 'is-selected' : ''].join(' ')} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div><p className="results-count text-small">{filteredProducts.length} {filteredProducts.length === 1 ? 'peça' : 'peças'}</p></div>
          {filteredProducts.length > 0 ? <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><span className="empty-state-mark">K</span><h3>A loja está em silêncio.</h3><p>Estamos preparando as próximas peças. Volte em breve para acompanhar a coleção.</p><button className="button button-outline" type="button" onClick={() => setCategory('Tudo')}>limpar filtros</button></div>}
        </div>
      </section>
    </main>
  )
}

function ProductDetail({ product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0])
  useEffect(() => setSelectedImage(product.images[0]), [product.slug, product.images])
  const related = products.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 3)

  return (
    <main className="product-detail-page" id="conteudo">
      <div className="container product-breadcrumb"><a className="text-small" href="#colecao">← voltar para o catálogo</a><span className="text-small">{product.category}</span></div>
      <section className="container product-detail-grid" aria-labelledby="product-title">
        <div className="product-gallery"><div className="product-detail-main-image"><img src={selectedImage} alt={product.name + ', imagem editorial'} /></div><div className="product-thumbnails" aria-label="Outras imagens do produto">{product.images.map((image, index) => <button key={image} className={['product-thumbnail', selectedImage === image ? 'is-selected' : ''].join(' ')} type="button" onClick={() => setSelectedImage(image)} aria-label={'Ver imagem ' + (index + 1) + ' de ' + product.name}><img src={image} alt="" /></button>)}</div></div>
        <div className="product-detail-copy"><h1 id="product-title">{product.name}</h1><div className="detail-price-row"><ProductPrice product={product} detail /></div><div className="detail-divider" /><MarkdownContent source={product.description} /><a className="button button-accent buy-button" href={product.buyUrl} target="_blank" rel="noreferrer"><span>comprar agora</span><Icon name="external" size={17} /></a></div>
      </section>
      {related.length > 0 && <section className="related-section section-space" aria-labelledby="related-title"><div className="container"><div className="section-heading"><div><p className="eyebrow">da mesma categoria</p><h2 id="related-title">Continue olhando.</h2></div></div><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></div></section>}
    </main>
  )
}

function App() {
  const [productSlug, setProductSlug] = useState(getProductSlug)

  useEffect(() => {
    const onHashChange = () => {
      setProductSlug(getProductSlug())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const currentProduct = products.find((product) => product.slug === productSlug)
    document.title = currentProduct ? currentProduct.name + ' — Kyullia' : 'Kyullia — Vista o seu movimento'
  }, [productSlug])

  const selectedProduct = products.find((product) => product.slug === productSlug)

  return (
    <div className="app-shell" id="top">
      <a className="skip-link text-small" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      {selectedProduct ? <ProductDetail product={selectedProduct} /> : <HomePage />}
      <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><Logo /><p>moda alternativa<br />para o seu movimento.</p></div><div className="footer-links"><div><p className="footer-heading text-small">navegar</p><a className="text-small" href="#colecao">catálogo</a><a className="text-small" href={catalog.site.instagram} target="_blank" rel="noreferrer">canal de compra</a></div></div><div className="footer-social"><p className="footer-heading text-small">siga</p><a className="social-link text-small" href={catalog.site.instagram} target="_blank" rel="noreferrer"><Icon name="instagram" size={17} /> @lojakyullia</a></div></div><div className="container footer-bottom"><small>© 2026 Kyullia.</small><a className="back-top text-small" href="#top">voltar ao topo <Icon name="arrow" size={16} /></a></div></footer>
    </div>
  )
}

export default App
