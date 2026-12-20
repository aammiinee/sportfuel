import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ProductArt from './ProductArt';
import './style.css';

const products = [
  {id:1,name:'Whey Isolate',artName:'WHEY ISOLATE',line:'PROTEIN SERIES',category:'Protéines',flavor:'Vanille',size:'1 kg',price:449,color:'#c4f135',tag:'BEST SELLER'},
  {id:2,name:'Créatine Monohydrate',artName:'CREATINE',line:'PURE SERIES',category:'Créatine',flavor:'Nature',size:'300 g',price:199,color:'#a995ff',tag:'PURE'},
  {id:3,name:'Mass Gainer',artName:'MASS GAINER',line:'BULK SERIES',category:'Prise de masse',flavor:'Chocolat',size:'2 kg',price:389,color:'#ff9657',shape:'bag'},
  {id:4,name:'Pre-Workout',artName:'PRE WORKOUT',line:'ENERGY SERIES',category:'Énergie',flavor:'Fruits rouges',size:'300 g',price:279,color:'#ff688b',tag:'NOUVEAU'},
  {id:5,name:'Whey Concentrée',artName:'WHEY CLASSIC',line:'PROTEIN SERIES',category:'Protéines',flavor:'Chocolat',size:'1 kg',price:349,color:'#eabf75',shape:'bag'},
  {id:6,name:'Créatine Pure',artName:'CREATINE',line:'PURE SERIES',category:'Créatine',flavor:'Nature',size:'500 g',price:289,color:'#75d9dd'}
];
const categories = ['Tous','Protéines','Créatine','Prise de masse','Énergie'];
const descriptions = {
  1:'Une protéine de lactosérum au goût vanille pour compléter tes apports quotidiens en protéines.',
  2:'Une formule de créatine monohydrate au goût neutre, facile à intégrer à ta routine.',
  3:'Une formule gourmande au chocolat pour compléter tes apports énergétiques.',
  4:'Une formule pour les séances sportives, au goût fruits rouges.',
  5:'Une whey au chocolat pour compléter ton alimentation autour de tes entraînements.',
  6:'Une créatine au goût neutre proposée dans un format de 500 g.'
};
const icons = {
  bag:<><path d="M4 8h16l-1 13H5L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,
  search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  arrow:<><path d="M4 12h15M14 7l5 5-5 5"/></>,
  bolt:<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>,
  truck:<><path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  shield:<><path d="m12 2 8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z"/><path d="m8 12 3 3 5-6"/></>,
  plus:<path d="M12 5v14M5 12h14"/>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  menu:<path d="M3 6h18M3 12h18M3 18h18"/>
};
function Icon({name,size=20}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>}
function App(){
  const [slide,setSlide]=useState(0);
  const slides=[
    {product:products[0],first:'LA FORCE',second:'POUDRE.',intro:'Des compléments sportifs pour accompagner chaque entraînement et atteindre tes objectifs.'},
    {product:products[1],first:'PLUS DE',second:'FORCE.',intro:'Découvre notre créatine pour compléter ta routine sportive.'},
    {product:products[2],first:'OBJECTIF',second:'MASSE.',intro:'Explore notre sélection pour accompagner ton programme de prise de masse.'},
    {product:products[3],first:'PRÊT À',second:'BOUGER.',intro:'Découvre notre gamme pour préparer tes séances d’entraînement.'}
  ];
  const current=slides[slide];
  const [category,setCategory]=useState('Tous');
  const [query,setQuery]=useState('');
  const [searchOpen,setSearchOpen]=useState(false);
  const [cartOpen,setCartOpen]=useState(false);
  const [selected,setSelected]=useState(null);
  const [menuOpen,setMenuOpen]=useState(false);
  const [checkout,setCheckout]=useState(false);
  const [sent,setSent]=useState(false);
  const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('sportfuel-cart'))||{}}catch{return {}}});
  useEffect(()=>{localStorage.setItem('sportfuel-cart',JSON.stringify(cart))},[cart]);
  useEffect(()=>{const onKey=e=>{if(e.key==='Escape'){setCartOpen(false);setSelected(null);setSearchOpen(false);setMenuOpen(false)}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
  const items=products.filter(p=>cart[p.id]>0);
  const count=items.reduce((n,p)=>n+cart[p.id],0);
  const total=items.reduce((n,p)=>n+p.price*cart[p.id],0);
  function change(id,delta){setCart(old=>{const next={...old,[id]:(old[id]||0)+delta};if(next[id]<=0)delete next[id];return next})}
  function browse(cat='Tous'){setCategory(cat);setQuery('');setMenuOpen(false);document.getElementById('catalogue')?.scrollIntoView({behavior:'smooth'})}
  function openCart(){setCheckout(false);setSent(false);setCartOpen(true)}
  const shown=products.filter(p=>(category==='Tous'||p.category===category)&&[p.name,p.category,p.flavor].join(' ').toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="promo"><Icon name="bolt" size={14}/> Livraison offerte dès 600 DH <span className="promo-dot">·</span> Maroc</div>
    <header className="header">
      <a className="brand" href="#" aria-label="SportFuel accueil"><span className="brand-mark"><Icon name="bolt" size={25}/></span>SPORT<span className="brand-accent">FUEL</span><i>®</i></a>
      <nav className={menuOpen?'nav open':'nav'}>
        <a href="#" onClick={()=>setMenuOpen(false)}>Accueil</a>
        <button onClick={()=>browse()}>Boutique</button>
        <a href="#avantages" onClick={()=>setMenuOpen(false)}>Nos engagements</a>
      </nav>
      <div className="header-actions">
        <button className="icon-btn search-toggle" aria-label="Rechercher" onClick={()=>setSearchOpen(!searchOpen)}><Icon name="search"/></button>
        <button className="cart-btn" onClick={openCart}><Icon name="bag"/><span>Panier</span><b>{count}</b></button>
        <button className="icon-btn mobile-menu" aria-label="Menu" onClick={()=>setMenuOpen(!menuOpen)}><Icon name="menu"/></button>
      </div>
    </header>
    {searchOpen&&<div className="search-panel"><Icon name="search"/><input autoFocus placeholder="Rechercher un produit..." value={query} onChange={e=>{setQuery(e.target.value);setCategory('Tous')}} onKeyDown={e=>{if(e.key==='Enter'){setSearchOpen(false);document.getElementById('catalogue')?.scrollIntoView({behavior:'smooth'})}}}/><button onClick={()=>{setSearchOpen(false);document.getElementById('catalogue')?.scrollIntoView({behavior:'smooth'})}}>Voir les résultats <Icon name="arrow" size={16}/></button><button className="icon-btn" aria-label="Fermer" onClick={()=>setSearchOpen(false)}><Icon name="close"/></button></div>}
    <main>
      <section className="hero">
        <div className="hero-pattern"/>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span/> NUTRITION SPORTIVE</div>
            <h1>{current.first}<br/>{slide===0&&'EN '}<em>{current.second}</em></h1>
            <p>{current.intro}</p>
            <button className="primary" onClick={()=>browse(slide===0?'Tous':current.product.category)}>Découvrir la boutique <Icon name="arrow" size={21}/></button>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
            <div className="visual-label">SF / 001</div>
            <ProductArt product={current.product} hero/>
            <div className="seal"><Icon name="bolt" size={25}/><span>SPORT<br/>FUEL</span></div>
          </div>
        </div>
        <div className="hero-index"><strong>0{slide+1}</strong><div className="slide-controls">{slides.map((s,i)=><button key={i} aria-label={'Diapositive '+(i+1)} aria-current={slide===i?'true':undefined} className={slide===i?'selected':''} onClick={()=>setSlide(i)}/>)}</div> 04</div>
      </section>
      <section className="benefits">
        <div><Icon name="shield" size={25}/><span><b>Qualité sélectionnée</b><small>Des produits pour les sportifs</small></span></div>
        <div><Icon name="truck" size={27}/><span><b>Livraison au Maroc</b><small>Offerte dès 600 DH</small></span></div>
        <div><Icon name="bolt" size={25}/><span><b>Pour tes objectifs</b><small>Force, énergie et récupération</small></span></div>
      </section>
      <section className="catalogue" id="catalogue">
        <div className="section-top"><div><div className="kicker"><span/> LA BOUTIQUE</div><h2>Nos produits<span className="period">.</span></h2></div><span className="product-count">{shown.length} produit{shown.length!==1?'s':''}</span></div>
        <div className="filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>{setCategory(c);setQuery('')}}>{c}</button>)}</div>
        {query&&<p className="query">Résultats pour « {query} » <button onClick={()=>setQuery('')}>Effacer</button></p>}
        <div className="product-grid">{shown.map(p=><article className="product-card" key={p.id}>
          <button className="product-image" aria-label={'Voir '+p.name} onClick={()=>setSelected(p)} style={{'--accent':p.color}}>
            {p.tag&&<span className="tag">{p.tag}</span>}
            <ProductArt product={p}/>
          </button>
          <div className="product-info"><div className="product-category">{p.category} · {p.size}</div><h3><button className="product-title" onClick={()=>setSelected(p)}>{p.name}</button></h3><div className="product-bottom"><strong>{p.price} <small>DH</small></strong><button aria-label={'Ajouter '+p.name+' au panier'} className="add" onClick={()=>{change(p.id,1);openCart()}}><Icon name="plus" size={19}/></button></div></div>
        </article>)}</div>
        {!shown.length&&<p className="empty">Aucun produit trouvé. Essaie une autre recherche.</p>}
      </section>
      <section className="about-section" id="avantages">
        <div className="about-inner">
          <div><div className="eyebrow"><span/> L’UNIVERS SPORTFUEL</div><h2>Une boutique pensée<br/>pour les sportifs.</h2></div>
          <div><p>Explore une sélection de protéines, créatines et produits pour l’entraînement. Consulte chaque fiche pour découvrir les formats et saveurs.</p><button className="primary" onClick={()=>browse()}>Explorer le catalogue <Icon name="arrow"/></button></div>
        </div>
      </section>
    </main>
    <footer><a className="brand" href="#"><span className="brand-mark"><Icon name="bolt" size={22}/></span>SPORT<span className="brand-accent">FUEL</span></a><span>Nutrition sportive · Maroc</span></footer>
    {selected&&<div className="overlay detail-overlay" onClick={()=>setSelected(null)}><section className="detail" role="dialog" aria-modal="true" aria-label={selected.name} onClick={e=>e.stopPropagation()}>
      <button className="detail-close icon-btn" aria-label="Fermer la fiche" onClick={()=>setSelected(null)}><Icon name="close"/></button>
      <div className="detail-art" style={{'--accent':selected.color}}><ProductArt product={selected}/></div>
      <div className="detail-copy"><div className="kicker"><span/> {selected.category.toUpperCase()}</div><h2>{selected.name}</h2><p>{descriptions[selected.id]}</p><div className="detail-facts"><span>Format <b>{selected.size}</b></span><span>Saveur <b>{selected.flavor}</b></span></div><strong className="detail-price">{selected.price} DH</strong><button className="primary" onClick={()=>{change(selected.id,1);setSelected(null);openCart()}}>Ajouter au panier <Icon name="bag"/></button></div>
    </section></div>}
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="drawer" role="dialog" aria-modal="true" aria-label="Panier" onClick={e=>e.stopPropagation()}>
      <div className="drawer-head"><h2>{checkout?'Commande':'Ton panier'}</h2><button className="icon-btn" aria-label="Fermer" onClick={()=>setCartOpen(false)}><Icon name="close"/></button></div>
      {sent?<div className="empty">Demande préparée. Tu peux la retrouver dans ton application de messagerie.</div>:checkout?<form className="checkout" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const message='Commande SportFuel\n'+items.map(p=>p.name+' × '+cart[p.id]).join('\n')+'\nTotal : '+total+' DH\nNom : '+f.get('name')+'\nTéléphone : '+f.get('phone')+'\nAdresse : '+f.get('address');window.location.href='mailto:?subject='+encodeURIComponent('Commande SportFuel')+'&body='+encodeURIComponent(message);setSent(true)}}>
        <label>Nom complet<input name="name" required/></label><label>Téléphone<input name="phone" type="tel" required/></label><label>Adresse de livraison<textarea name="address" required/></label><p>Total : <b>{total} DH</b></p><button className="primary">Préparer la commande <Icon name="arrow"/></button><button type="button" onClick={()=>setCheckout(false)}>Retour au panier</button>
      </form>:<>
        <div className="cart-items">{items.length?items.map(p=><div className="cart-item" key={p.id}><div className="mini-art" style={{'--accent':p.color}}><ProductArt product={p}/></div><div><b>{p.name}</b><p>{p.price} DH</p><div className="quantity"><button onClick={()=>change(p.id,-1)}>−</button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)}>+</button></div></div></div>):<p>Ton panier est vide.</p>}</div>
        {!!count&&<div className="cart-total"><div><b>Total</b><b>{total} DH</b></div><button className="primary" onClick={()=>setCheckout(true)}>Commander <Icon name="arrow"/></button></div>}
        {!count&&<button className="primary" onClick={()=>{setCartOpen(false);browse()}}>Voir la boutique <Icon name="arrow"/></button>}
      </>}
    </aside></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
