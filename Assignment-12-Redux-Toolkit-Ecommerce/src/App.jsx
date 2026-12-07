import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Search, UserRound, ShoppingCart, PackageCheck, LogOut, Plus, Minus, Trash2, ArrowRight, Store } from 'lucide-react';
import { fetchProducts, setCategory, setSearch, setSort } from './features/products/productsSlice';
import { addToCart, removeFromCart, setQuantity, clearCart } from './features/cart/cartSlice';
import { login, logout } from './features/auth/authSlice';
import { addOrder } from './features/orders/ordersSlice';
import { productSelectors } from './features/products/productsSlice';
import { selectVisibleProducts, selectCartTotals } from './selectors';

function Header() {
  const count = useSelector(s => selectCartTotals(s).count), user = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  return <header className="topbar"><Link className="brand" to="/"><span className="brand-icon"><ShoppingBag size={19}/></span> redux<span>cart</span></Link><nav><Link to="/">Shop</Link><Link to="/orders">Orders</Link><Link to="/cart" className="cart-link"><ShoppingCart size={18}/> Cart <b>{count}</b></Link>{user ? <button className="nav-button" onClick={() => dispatch(logout())}><LogOut size={16}/> Sign out</button> : <Link to="/login"><UserRound size={17}/> Sign in</Link>}</nav></header>;
}
function Shop() {
  const dispatch = useDispatch(), products = useSelector(selectVisibleProducts), all = useSelector(productSelectors.selectAll);
  const { status, error, category, search, sort } = useSelector(s => s.products);
  const categories = useMemo(() => ['All', ...new Set(all.map(p => p.category))], [all]);
  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [dispatch, status]);
  return <main className="container">
    <section className="hero"><div><span className="eyebrow">THE EVERYDAY EDIT</span><h1>Find your next<br/><em>favourite thing.</em></h1><p>Thoughtful picks, great prices, delivered to your door.</p><a href="#products" className="primary-link">Explore collection <ArrowRight size={17}/></a></div><div className="hero-art"><div className="sun"></div><div className="hero-card"><ShoppingBag size={72}/><span>GOOD<br/>THINGS<br/>INSIDE.</span></div><div className="floating-tag">NEW SEASON<br/>NEW FINDS</div></div></section>
    <div className="section-heading" id="products"><div><span className="eyebrow">CURATED FOR YOU</span><h2>Shop the collection</h2></div><span className="muted">{all.length} products</span></div>
    <div className="filters"><label className="search"><Search size={17}/><input value={search} onChange={e=>dispatch(setSearch(e.target.value))} placeholder="Search products..."/></label><select value={category} onChange={e=>dispatch(setCategory(e.target.value))}>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={sort} onChange={e=>dispatch(setSort(e.target.value))}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></div>
    {status === 'loading' && <div className="state">Loading the collection…</div>}
    {status === 'failed' && <div className="state error">{error}<button className="outline" onClick={()=>dispatch(fetchProducts())}>Try again</button></div>}
    {status === 'succeeded' && products.length === 0 && <div className="state">No products match your search. Try another filter.</div>}
    <div className="product-grid">{products.map(p=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.title}/><span className="rating">★ {p.rating?.rate ?? '—'}</span></div><div className="product-info"><small>{p.category}</small><h3>{p.title}</h3><div className="product-bottom"><strong>${p.price.toFixed(2)}</strong><button className="add-button" onClick={()=>dispatch(addToCart(p))}><Plus size={16}/> Add</button></div></div></article>)}</div>
  </main>;
}
function Cart() {
  const dispatch = useDispatch(), items = useSelector(s=>s.cart.items), totals = useSelector(selectCartTotals), user = useSelector(s=>s.auth.user);
  const nav = useNavigate();
  return <main className="container page"><span className="eyebrow">YOUR SELECTION</span><h1>Your cart</h1>{!items.length ? <div className="empty"><ShoppingBag size={40}/><h2>Your cart is taking a little break.</h2><Link className="primary-link" to="/">Continue shopping <ArrowRight size={16}/></Link></div> : <div className="cart-layout"><div className="cart-items">{items.map(i=><article className="cart-row" key={i.id}><img src={i.image}/><div className="cart-title"><b>{i.title}</b><small>${i.price.toFixed(2)} each</small><button className="text-button" onClick={()=>dispatch(removeFromCart(i.id))}><Trash2 size={14}/> Remove</button></div><div className="quantity"><button onClick={()=>dispatch(setQuantity({id:i.id,quantity:i.quantity-1}))}><Minus size={14}/></button><b>{i.quantity}</b><button onClick={()=>dispatch(setQuantity({id:i.id,quantity:i.quantity+1}))}><Plus size={14}/></button></div><strong>${(i.price*i.quantity).toFixed(2)}</strong></article>)}</div><aside className="summary"><h2>Order summary</h2><p><span>Subtotal</span><b>${totals.subtotal.toFixed(2)}</b></p><p><span>Discount (5% over $100)</span><b>−${totals.discount.toFixed(2)}</b></p><p><span>Estimated tax (8%)</span><b>${totals.tax.toFixed(2)}</b></p><hr/><p className="total"><span>Total</span><b>${totals.total.toFixed(2)}</b></p><button className="primary full" onClick={()=>nav(user?'/checkout':'/login?next=checkout')}>Continue to checkout <ArrowRight size={16}/></button><button className="text-button center" onClick={()=>dispatch(clearCart())}>Clear cart</button></aside></div>}</main>;
}
function Login() {
  const dispatch = useDispatch(), nav = useNavigate(); const [name,setName]=useState(''),[email,setEmail]=useState('');
  const submit=e=>{e.preventDefault(); if(name.trim()&&email.includes('@')) {const user={name:name.trim(),email}; dispatch(login(user)); localStorage.setItem('reduxcart-user',JSON.stringify(user)); nav('/checkout');}};
  return <main className="container page narrow"><span className="eyebrow">WELCOME IN</span><h1>Sign in to continue</h1><p className="muted">Demo sign-in for this assignment. Use any name and valid email.</p><form className="form-card" onSubmit={submit}><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Alex Morgan"/></label><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="alex@example.com"/></label><button className="primary full">Continue <ArrowRight size={16}/></button></form></main>;
}
function Checkout() {
  const dispatch=useDispatch(), nav=useNavigate(), user=useSelector(s=>s.auth.user), items=useSelector(s=>s.cart.items), totals=useSelector(selectCartTotals);
  const [address,setAddress]=useState('');
  if(!user) return <Navigate to="/login" replace/>; if(!items.length) return <Navigate to="/cart" replace/>;
  const place=e=>{e.preventDefault(); const order={id:'RC-'+Date.now().toString().slice(-7),date:new Date().toISOString(),items:[...items],total:totals.total,address,user:user.name}; dispatch(addOrder(order)); localStorage.setItem('reduxcart-orders',JSON.stringify([order,...JSON.parse(localStorage.getItem('reduxcart-orders')||'[]')])); dispatch(clearCart()); nav('/orders?placed=1');};
  return <main className="container page narrow"><span className="eyebrow">ALMOST THERE</span><h1>Delivery details</h1><form className="form-card" onSubmit={place}><label>Delivery address<textarea required rows="3" value={address} onChange={e=>setAddress(e.target.value)} placeholder="Street, city, postal code"/></label><div className="checkout-total"><span>Order total</span><b>${totals.total.toFixed(2)}</b></div><button className="primary full">Place demo order <ArrowRight size={16}/></button></form></main>;
}
function Orders() {
 const orders=useSelector(s=>s.orders.items); const [notice]=useState(new URLSearchParams(location.search).has('placed'));
 return <main className="container page"><span className="eyebrow">YOUR ACCOUNT</span><h1>Order history</h1>{notice&&<div className="success"><PackageCheck/> Your demo order has been placed!</div>}{!orders.length?<div className="empty"><PackageCheck size={40}/><h2>No orders yet</h2><Link to="/" className="primary-link">Browse products <ArrowRight size={16}/></Link></div>:orders.map(o=><article className="order-card" key={o.id}><div><b>{o.id}</b><small>{new Date(o.date).toLocaleString()}</small><small>{o.items.length} product types · {o.address}</small></div><strong>${o.total.toFixed(2)}</strong></article>)}</main>;
}
export default function App(){return <><Header/><Routes><Route path="/" element={<Shop/>}/><Route path="/cart" element={<Cart/>}/><Route path="/login" element={<Login/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/orders" element={<Orders/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><footer>reduxcart <span>·</span> A Redux Toolkit learning project</footer></>;}
