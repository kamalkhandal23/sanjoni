// ============================================================
// SANJONI — Premium Luxury Women's Ethnic Fashion E-Commerce
// ============================================================

import React, {
  useState, useContext, createContext, useEffect, useRef, useMemo, ReactNode,
} from "react";
import {
  HashRouter as Router, Routes, Route, Link, NavLink,
  useNavigate, useParams, useLocation, useSearchParams,
} from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import logoMark from "../assets/logo-sanjoni.png";
import heroVideo from "../assets/v1 (1).mp4";
import {
  Heart, ShoppingCart, Search, User, Menu, X,
  ChevronDown, ChevronRight, ChevronLeft,
  Star, Minus, Plus, Trash2, Check, ArrowRight, ArrowUp,
  Phone, Mail, MapPin, Instagram, Facebook, Youtube,
  Truck, Shield, RefreshCw, Headphones, MessageCircle,
  Eye, SlidersHorizontal, Gift, Tag, Share2,
  Home, ShoppingBag, LogOut, CreditCard, Package,
} from "lucide-react";

// ─── BRAND ──────────────────────────────────────────────────────────────────
const ROSE = "#8C3A57";
const GOLD = "#C8A97E";

// ─── TYPES ──────────────────────────────────────────────────────────────────
interface Color { name: string; hex: string }
interface Product {
  id: string; name: string; category: string; subcategory: string;
  price: number; originalPrice: number; discount: number;
  rating: number; reviews: number; images: string[];
  description: string; fabric: string; sizes: string[];
  colors: Color[]; sku: string; stock: number;
  tags: string[]; badge?: "bestseller" | "trending" | "new" | "limited";
}
interface CartItem {
  product: Product; quantity: number;
  selectedSize: string; selectedColor: string;
}

// ─── IMAGES ─────────────────────────────────────────────────────────────────
const IM = {
  hero:    "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=1920&h=1080&fit=crop&auto=format",
  hero2:   "https://images.unsplash.com/photo-1610047614256-023d7c028d0b?w=1920&h=1080&fit=crop&auto=format",
  banner:  "https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=1920&h=600&fit=crop&auto=format",
  banner2: "https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?w=1920&h=600&fit=crop&auto=format",
  s1: "https://images.unsplash.com/photo-1739429942851-9083ee185d3d?w=800&h=1000&fit=crop&auto=format",
  s2: "https://images.unsplash.com/photo-1572470176170-98fa8abcb741?w=800&h=1000&fit=crop&auto=format",
  s3: "https://images.unsplash.com/photo-1693023656257-87c142566ad3?w=800&h=1000&fit=crop&auto=format",
  s4: "https://images.unsplash.com/photo-1610189026205-27510cfc52f8?w=800&h=1000&fit=crop&auto=format",
  s5: "https://images.unsplash.com/photo-1610189012906-4c0aa9b9781e?w=800&h=1000&fit=crop&auto=format",
  s6: "https://images.unsplash.com/photo-1761125135357-99cbe52a6271?w=800&h=1000&fit=crop&auto=format",
  s7: "https://images.unsplash.com/photo-1517424401253-3db93d0d6c93?w=800&h=1000&fit=crop&auto=format",
  l1: "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=800&h=1000&fit=crop&auto=format",
  l2: "https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?w=800&h=1000&fit=crop&auto=format",
  l3: "https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=800&h=1000&fit=crop&auto=format",
  l4: "https://images.unsplash.com/photo-1610047614256-023d7c028d0b?w=800&h=1000&fit=crop&auto=format",
  l5: "https://images.unsplash.com/photo-1610047520958-b42ebcd2f6cb?w=800&h=1000&fit=crop&auto=format",
  l6: "https://images.unsplash.com/photo-1677691257363-eebd2abeafec?w=800&h=1000&fit=crop&auto=format",
  l7: "https://images.unsplash.com/photo-1668371459824-094a960a227d?w=800&h=1000&fit=crop&auto=format",
  l8: "https://images.unsplash.com/photo-1707576618343-26a1b377ca7a?w=800&h=1000&fit=crop&auto=format",
};

// ─── PRODUCT DATA ────────────────────────────────────────────────────────────
const FS = ["Free Size"];
const AS = ["XS","S","M","L","XL","XXL"];
const c = {
  red:    [{name:"Crimson",hex:"#DC143C"},{name:"Maroon",hex:"#800000"}],
  blue:   [{name:"Royal Blue",hex:"#4169E1"},{name:"Navy",hex:"#000080"}],
  green:  [{name:"Emerald",hex:"#50C878"},{name:"Forest",hex:"#228B22"}],
  gold:   [{name:"Gold",hex:GOLD},{name:"Ivory",hex:"#FFFFF0"}],
  pink:   [{name:"Dusty Rose",hex:"#DCAE96"},{name:"Blush",hex:"#FFB6C1"}],
  purple: [{name:"Purple",hex:"#7851A9"},{name:"Plum",hex:"#8C3A57"}],
  white:  [{name:"Ivory",hex:"#FFFFF0"},{name:"Cream",hex:"#FFFDD0"}],
  rose:   [{name:"Rose",hex:ROSE},{name:"Coral",hex:"#F88379"}],
  teal:   [{name:"Teal",hex:"#008080"},{name:"Turquoise",hex:"#40E0D0"}],
};

const PRODUCTS: Product[] = [
  // ── SAREES (8)
  {id:"SAR001",name:"Ivory Organza Zari Weave Saree",category:"Saree",subcategory:"Organza Saree",price:4599,originalPrice:7999,discount:43,rating:4.8,reviews:342,images:[IM.s1,IM.s2],description:"Exquisitely crafted ivory organza saree adorned with fine zari weave borders and intricate floral motifs. Perfect for festive occasions and weddings. Comes with an unstitched blouse piece of 0.8m.",fabric:"Organza with Zari",sizes:FS,colors:c.gold,sku:"SNJ-SAR001",stock:15,tags:["saree","organza","wedding"],badge:"bestseller"},
  {id:"SAR002",name:"Midnight Blue Chiffon Georgette Saree",category:"Saree",subcategory:"Chiffon Saree",price:2899,originalPrice:4999,discount:42,rating:4.5,reviews:218,images:[IM.s3,IM.s4],description:"Flowing midnight blue chiffon georgette saree with delicate sequin work on the border. Light as a feather, perfect for parties and evening events.",fabric:"Chiffon Georgette",sizes:FS,colors:c.blue,sku:"SNJ-SAR002",stock:22,tags:["saree","chiffon","party"],badge:"trending"},
  {id:"SAR003",name:"Blush Rose Satin Silk Saree",category:"Saree",subcategory:"Satin Silk Saree",price:5999,originalPrice:9999,discount:40,rating:4.9,reviews:156,images:[IM.s5,IM.s6],description:"Luxurious blush rose satin silk saree with hand-painted floral motifs and gold zari border. A masterpiece of Indian craftsmanship.",fabric:"Satin Silk",sizes:FS,colors:c.pink,sku:"SNJ-SAR003",stock:8,tags:["saree","silk","luxury"],badge:"limited"},
  {id:"SAR004",name:"Emerald Kota Doria Saree",category:"Saree",subcategory:"Kota Doria Saree",price:3299,originalPrice:5499,discount:40,rating:4.6,reviews:89,images:[IM.s7,IM.s1],description:"Handwoven emerald green Kota Doria saree with traditional Rajasthani motifs. Lightweight and breathable, perfect for summer festivals.",fabric:"Kota Doria Cotton Silk",sizes:FS,colors:c.green,sku:"SNJ-SAR004",stock:18,tags:["saree","kota-doria","handwoven"],badge:"new"},
  {id:"SAR005",name:"Wine Silk Chanderi Saree",category:"Saree",subcategory:"Silk Chanderi Saree",price:4299,originalPrice:6999,discount:39,rating:4.7,reviews:203,images:[IM.s2,IM.s3],description:"Elegant wine-colored silk Chanderi saree with subtle silver buti work. A timeless classic that elevates any occasion.",fabric:"Silk Chanderi",sizes:FS,colors:c.red,sku:"SNJ-SAR005",stock:12,tags:["saree","chanderi","classic"],badge:"bestseller"},
  {id:"SAR006",name:"Peach Crepe Chiffon Printed Saree",category:"Saree",subcategory:"Crepe Chiffon Saree",price:1899,originalPrice:3499,discount:46,rating:4.3,reviews:411,images:[IM.s4,IM.s5],description:"Flowy peach crepe chiffon saree with digital floral print. Casual yet elegant, perfect for daytime events.",fabric:"Crepe Chiffon",sizes:FS,colors:c.pink,sku:"SNJ-SAR006",stock:35,tags:["saree","crepe","casual"]},
  {id:"SAR007",name:"Royal Purple Banarasi Silk Saree",category:"Saree",subcategory:"Silk Chanderi Saree",price:8999,originalPrice:14999,discount:40,rating:4.9,reviews:278,images:[IM.s6,IM.s7],description:"Opulent royal purple Banarasi silk saree with traditional meenakari work and gold zari jaal. A bridal treasure to cherish for generations.",fabric:"Banarasi Silk",sizes:FS,colors:c.purple,sku:"SNJ-SAR007",stock:5,tags:["saree","banarasi","bridal"],badge:"limited"},
  {id:"SAR008",name:"Turquoise Organza Floral Saree",category:"Saree",subcategory:"Organza Saree",price:3799,originalPrice:6499,discount:42,rating:4.6,reviews:134,images:[IM.s1,IM.s3],description:"Dreamy turquoise organza saree with 3D floral appliqué work and scalloped borders. A showstopper for cocktail parties.",fabric:"Organza with Handwork",sizes:FS,colors:c.teal,sku:"SNJ-SAR008",stock:14,tags:["saree","organza","cocktail"],badge:"trending"},
  // ── LEHENGAS (6)
  {id:"LEH001",name:"Crimson Heritage Bridal Lehenga",category:"Lehenga",subcategory:"Bridal Lehenga",price:24999,originalPrice:39999,discount:38,rating:4.9,reviews:87,images:[IM.l1,IM.l2],description:"Exquisite crimson bridal lehenga set with heavy zari embroidery, mirror work, and gota patti detailing. Comes with matching blouse and dupatta. The definitive bridal ensemble.",fabric:"Silk with Heavy Embroidery",sizes:AS,colors:c.red,sku:"SNJ-LEH001",stock:6,tags:["lehenga","bridal","wedding"],badge:"bestseller"},
  {id:"LEH002",name:"Dusty Rose Floral Embroidered Lehenga",category:"Lehenga",subcategory:"Party Lehenga",price:12999,originalPrice:19999,discount:35,rating:4.7,reviews:156,images:[IM.l3,IM.l4],description:"Romantic dusty rose lehenga with delicate floral embroidery in thread and sequin work. Perfect for mehendi and sangeet ceremonies.",fabric:"Net with Thread Embroidery",sizes:AS,colors:c.pink,sku:"SNJ-LEH002",stock:10,tags:["lehenga","sangeet","festive"],badge:"new"},
  {id:"LEH003",name:"Mint Tissue Silk Lehenga",category:"Lehenga",subcategory:"Party Lehenga",price:8999,originalPrice:14999,discount:40,rating:4.5,reviews:203,images:[IM.l5,IM.l6],description:"Refreshing mint green tissue silk lehenga with subtle gold zari stripes and complementary dupatta. Lightweight and elegant for daytime events.",fabric:"Tissue Silk",sizes:AS,colors:c.green,sku:"SNJ-LEH003",stock:18,tags:["lehenga","tissue-silk","festive"],badge:"trending"},
  {id:"LEH004",name:"Navy Velvet Zardosi Lehenga",category:"Lehenga",subcategory:"Bridal Lehenga",price:18999,originalPrice:29999,discount:37,rating:4.8,reviews:92,images:[IM.l7,IM.l8],description:"Luxurious midnight navy blue velvet lehenga with intricate silver zardosi work and pearl detailing. An unconventional yet stunning bridal choice.",fabric:"Velvet with Zardosi",sizes:AS,colors:c.blue,sku:"SNJ-LEH004",stock:4,tags:["lehenga","velvet","bridal"],badge:"limited"},
  {id:"LEH005",name:"Ivory Sequin Net Lehenga",category:"Lehenga",subcategory:"Party Lehenga",price:9999,originalPrice:16999,discount:41,rating:4.6,reviews:178,images:[IM.l2,IM.l3],description:"Shimmering ivory sequin net lehenga with cold-shoulder blouse and embellished dupatta. Perfect for reception and cocktail events.",fabric:"Net with Sequin",sizes:AS,colors:c.white,sku:"SNJ-LEH005",stock:14,tags:["lehenga","net","reception"],badge:"trending"},
  {id:"LEH006",name:"Peach Mirror Work Lehenga",category:"Lehenga",subcategory:"Casual Lehenga",price:6999,originalPrice:11999,discount:42,rating:4.4,reviews:244,images:[IM.l4,IM.l5],description:"Vibrant peach lehenga with traditional mirror work and hand block printing. A festive must-have for any ethnic wardrobe.",fabric:"Cotton Silk with Mirror",sizes:AS,colors:c.pink,sku:"SNJ-LEH006",stock:24,tags:["lehenga","mirror-work","casual"]},
  // ── ANARKALIS (5)
  {id:"ANK001",name:"Marigold Yellow Anarkali Suit",category:"Anarkali",subcategory:"Full Length Anarkali",price:5499,originalPrice:8999,discount:39,rating:4.7,reviews:312,images:[IM.s4,IM.l1],description:"Vibrant marigold yellow Anarkali suit with intricate threadwork yoke and flowy flair. Comes with matching palazzo and dupatta.",fabric:"Georgette with Thread Embroidery",sizes:AS,colors:c.gold,sku:"SNJ-ANK001",stock:20,tags:["anarkali","festive","palazzo"],badge:"bestseller"},
  {id:"ANK002",name:"Rose Pink Organza Anarkali",category:"Anarkali",subcategory:"Floor Length Anarkali",price:7299,originalPrice:11999,discount:39,rating:4.8,reviews:178,images:[IM.l3,IM.s1],description:"Ethereal rose pink organza Anarkali with 3D floral work and chandelier detailing. The perfect choice for cocktail parties and receptions.",fabric:"Organza with Handwork",sizes:AS,colors:c.rose,sku:"SNJ-ANK002",stock:12,tags:["anarkali","organza","cocktail"],badge:"trending"},
  {id:"ANK003",name:"Slate Blue Printed Anarkali",category:"Anarkali",subcategory:"Printed Anarkali",price:3999,originalPrice:6499,discount:38,rating:4.4,reviews:267,images:[IM.s3,IM.l5],description:"Chic slate blue printed Anarkali set with digital block print and side slits. Effortlessly stylish for everyday wear.",fabric:"Rayon",sizes:AS,colors:c.blue,sku:"SNJ-ANK003",stock:28,tags:["anarkali","printed","casual"],badge:"new"},
  {id:"ANK004",name:"Wine Silk Embroidered Anarkali",category:"Anarkali",subcategory:"Full Length Anarkali",price:9499,originalPrice:15999,discount:41,rating:4.8,reviews:134,images:[IM.s2,IM.l7],description:"Regal wine silk Anarkali with intricate resham and zardosi embroidery. An heirloom-worthy piece for weddings.",fabric:"Pure Silk with Zardosi",sizes:AS,colors:c.red,sku:"SNJ-ANK004",stock:8,tags:["anarkali","silk","wedding"],badge:"limited"},
  {id:"ANK005",name:"Mint Chikankari Georgette Anarkali",category:"Anarkali",subcategory:"Chikankari Anarkali",price:4799,originalPrice:7999,discount:40,rating:4.6,reviews:198,images:[IM.s5,IM.l2],description:"Delicate mint green georgette Anarkali with Lucknawi Chikankari embroidery. Effortlessly graceful for any festive occasion.",fabric:"Georgette with Chikankari",sizes:AS,colors:c.green,sku:"SNJ-ANK005",stock:16,tags:["anarkali","chikankari","festive"]},
  // ── SHARARAS (4)
  {id:"SHA001",name:"Ivory Bridal Sharara Set",category:"Sharara",subcategory:"Bridal Sharara",price:14999,originalPrice:24999,discount:40,rating:4.9,reviews:64,images:[IM.l2,IM.l4],description:"Breathtaking ivory bridal sharara set with elaborate zari and mirror work. The flared silhouette creates a truly regal look.",fabric:"Raw Silk with Zari",sizes:AS,colors:c.white,sku:"SNJ-SHA001",stock:5,tags:["sharara","bridal","ivory"],badge:"limited"},
  {id:"SHA002",name:"Lavender Organza Sharara",category:"Sharara",subcategory:"Party Sharara",price:6799,originalPrice:10999,discount:38,rating:4.6,reviews:143,images:[IM.s5,IM.l7],description:"Dreamy lavender organza sharara set with delicate sequin embellishments and ruffle hem. Head-turning for engagement parties.",fabric:"Organza",sizes:AS,colors:c.purple,sku:"SNJ-SHA002",stock:14,tags:["sharara","organza","party"],badge:"trending"},
  {id:"SHA003",name:"Rose Gold Velvet Sharara",category:"Sharara",subcategory:"Party Sharara",price:8499,originalPrice:13999,discount:39,rating:4.7,reviews:98,images:[IM.l6,IM.l8],description:"Luxurious rose gold velvet sharara set with contrast embroidery and pearl buttons. Perfect for winter wedding festivities.",fabric:"Velvet with Thread Embroidery",sizes:AS,colors:c.rose,sku:"SNJ-SHA003",stock:10,tags:["sharara","velvet","winter"],badge:"new"},
  {id:"SHA004",name:"Cobalt Blue Net Sharara",category:"Sharara",subcategory:"Party Sharara",price:5999,originalPrice:9999,discount:40,rating:4.5,reviews:167,images:[IM.s3,IM.l5],description:"Striking cobalt blue net sharara set with bold sequin embellishments and a contrasting embroidered blouse.",fabric:"Net with Sequin",sizes:AS,colors:c.blue,sku:"SNJ-SHA004",stock:18,tags:["sharara","net","party"]},
  // ── SUIT SETS (5)
  {id:"SUT001",name:"Powder Blue A-Line Suit Set",category:"Suit Set",subcategory:"A-Line Suit",price:3499,originalPrice:5999,discount:42,rating:4.5,reviews:389,images:[IM.s7,IM.s2],description:"Elegant powder blue A-line suit set with delicate thread embroidery at the neckline. Comes with matching dupatta. Ideal for office wear and casual occasions.",fabric:"Cotton Silk",sizes:AS,colors:c.blue,sku:"SNJ-SUT001",stock:30,tags:["suit","a-line","office"],badge:"bestseller"},
  {id:"SUT002",name:"Forest Green Chikankari Straight Suit",category:"Suit Set",subcategory:"Straight Suit Set",price:4199,originalPrice:6999,discount:40,rating:4.6,reviews:221,images:[IM.s6,IM.l3],description:"Sophisticated forest green straight suit with Lucknawi Chikankari embroidery on the yoke. Comes with palazzo and organza dupatta.",fabric:"Muslin with Chikankari",sizes:AS,colors:c.green,sku:"SNJ-SUT002",stock:22,tags:["suit","straight","chikankari"],badge:"new"},
  {id:"SUT003",name:"Coral Printed Palazzo Set",category:"Suit Set",subcategory:"Straight Suit Set",price:2899,originalPrice:4999,discount:42,rating:4.3,reviews:456,images:[IM.s4,IM.s7],description:"Bright coral printed palazzo suit set with pintuck detailing and pom-pom dupatta. A fun festive outfit for all occasions.",fabric:"Rayon",sizes:AS,colors:c.pink,sku:"SNJ-SUT003",stock:35,tags:["suit","palazzo","casual"]},
  {id:"SUT004",name:"Ivory Phulkari Patiala Suit",category:"Suit Set",subcategory:"A-Line Suit",price:3999,originalPrice:6499,discount:38,rating:4.7,reviews:198,images:[IM.s1,IM.l4],description:"Traditional ivory Patiala suit with vibrant Phulkari embroidery and matching salwar. A Punjabi classic, reimagined.",fabric:"Cotton with Phulkari",sizes:AS,colors:c.white,sku:"SNJ-SUT004",stock:25,tags:["suit","patiala","phulkari"],badge:"trending"},
  {id:"SUT005",name:"Plum Georgette Churidar Set",category:"Suit Set",subcategory:"Straight Suit Set",price:4799,originalPrice:7999,discount:40,rating:4.6,reviews:167,images:[IM.s2,IM.l6],description:"Sophisticated plum georgette churidar set with gold zari embroidery on the hemline. Perfect for parties and celebrations.",fabric:"Georgette with Zari",sizes:AS,colors:c.purple,sku:"SNJ-SUT005",stock:20,tags:["suit","churidar","party"]},
  // ── ACCESSORIES (4)
  {id:"ACC001",name:"Embroidered Silk Clutch — Rose Gold",category:"Accessories",subcategory:"Clutch",price:1299,originalPrice:2199,discount:41,rating:4.4,reviews:156,images:[IM.l8,IM.l6],description:"Exquisite hand-embroidered silk clutch with rose gold frame and detachable chain strap. The perfect accessory for any festive occasion.",fabric:"Silk with Embroidery",sizes:["One Size"],colors:c.rose,sku:"SNJ-ACC001",stock:25,tags:["accessories","clutch","silk"],badge:"trending"},
  {id:"ACC002",name:"Pearl & Kundan Evening Clutch",category:"Accessories",subcategory:"Clutch",price:1799,originalPrice:2999,discount:40,rating:4.6,reviews:89,images:[IM.l5,IM.l7],description:"Opulent pearl and kundan embellished evening clutch with velvet interior and magnetic closure. A statement piece for any ethnic ensemble.",fabric:"Velvet with Kundan",sizes:["One Size"],colors:c.white,sku:"SNJ-ACC002",stock:18,tags:["accessories","clutch","kundan"],badge:"bestseller"},
  {id:"ACC003",name:"Golden Embroidered Potli Bag",category:"Accessories",subcategory:"Clutch",price:999,originalPrice:1699,discount:41,rating:4.3,reviews:234,images:[IM.l4,IM.l3],description:"Traditional golden potli bag with intricate goldwork embroidery and silk tassel. A quintessential Indian accessory.",fabric:"Silk with Goldwork",sizes:["One Size"],colors:c.gold,sku:"SNJ-ACC003",stock:32,tags:["accessories","potli","traditional"]},
  {id:"ACC004",name:"Rajasthani Mirror Work Clutch",category:"Accessories",subcategory:"Clutch",price:1499,originalPrice:2499,discount:40,rating:4.5,reviews:112,images:[IM.l2,IM.l1],description:"Colorful Rajasthani mirror work clutch with geometric patterns and tassel trim. A vibrant boho-ethnic statement piece.",fabric:"Cotton with Mirror Work",sizes:["One Size"],colors:c.gold,sku:"SNJ-ACC004",stock:20,tags:["accessories","mirror-work","rajasthani"],badge:"new"},
];

const CATEGORIES = [
  { name:"Saree", img: IM.s1, desc:"Timeless weaves & drapes" },
  { name:"Lehenga", img: IM.l1, desc:"Bridal & festive splendour" },
  { name:"Anarkali", img: IM.l3, desc:"Floor-length elegance" },
  { name:"Sharara", img: IM.l6, desc:"Flared festive couture" },
  { name:"Suit Set", img: IM.s7, desc:"Everyday refined grace" },
  { name:"Accessories", img: IM.l8, desc:"Complete your look" },
];

// ─── CONTEXT ─────────────────────────────────────────────────────────────────
interface CartCtx {
  items: CartItem[];
  addToCart: (p: Product, size: string, color: string, qty?: number) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  updateQty: (id: string, size: string, color: string, qty: number) => void;
  total: number;
  count: number;
  clearCart: () => void;
}
interface WishCtx {
  ids: Set<string>;
  toggle: (id: string) => void;
}
const CartContext = createContext<CartCtx>({} as CartCtx);
const WishContext = createContext<WishCtx>({ ids: new Set(), toggle: () => {} });

function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishIds, setWishIds] = useState<Set<string>>(new Set());

  const addToCart = (p: Product, size: string, color: string, qty = 1) => {
    setItems(prev => {
      const ex = prev.find(i => i.product.id === p.id && i.selectedSize === size && i.selectedColor === color);
      if (ex) return prev.map(i => i.product.id === p.id && i.selectedSize === size && i.selectedColor === color ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { product: p, quantity: qty, selectedSize: size, selectedColor: color }];
    });
  };
  const removeFromCart = (id: string, size: string, color: string) =>
    setItems(prev => prev.filter(i => !(i.product.id === id && i.selectedSize === size && i.selectedColor === color)));
  const updateQty = (id: string, size: string, color: string, qty: number) =>
    setItems(prev => qty < 1 ? prev.filter(i => !(i.product.id === id && i.selectedSize === size && i.selectedColor === color)) : prev.map(i => i.product.id === id && i.selectedSize === size && i.selectedColor === color ? { ...i, quantity: qty } : i));
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const clearCart = () => setItems([]);
  const toggle = (id: string) => setWishIds(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, total, count, clearCart }}>
      <WishContext.Provider value={{ ids: wishIds, toggle }}>
        {children}
      </WishContext.Provider>
    </CartContext.Provider>
  );
}

const useCart = () => useContext(CartContext);
const useWish = () => useContext(WishContext);

// ─── UTILITIES ───────────────────────────────────────────────────────────────
const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} style={{ width: size, height: size, fill: i <= Math.round(rating) ? GOLD : "transparent", color: GOLD }} strokeWidth={1.5} />
      ))}
    </div>
  );
}

function Badge({ type }: { type: Product["badge"] }) {
  if (!type) return null;
  const map = {
    bestseller: { label: "Best Seller", bg: ROSE },
    trending:   { label: "Trending",   bg: "#9B4DCA" },
    new:        { label: "New",        bg: "#28A745" },
    limited:    { label: "Limited",    bg: "#D62828" },
  };
  const { label, bg } = map[type];
  return (
    <span className="absolute top-3 left-3 z-10 text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-1" style={{ backgroundColor: bg, fontFamily: "'Poppins',sans-serif" }}>
      {label}
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { ids, toggle } = useWish();
  const nav = useNavigate();
  const wished = ids.has(product.id);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col"
    >
      <div className="relative overflow-hidden bg-[#F7F2ED] aspect-[4/5]" onClick={() => nav(`/products/${product.id}`)}>
        <Badge type={product.badge} />
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0 absolute inset-0" />
        <img src={product.images[1]} alt={product.name} className="w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0" />
        {product.stock < 5 && (
          <span className="absolute bottom-3 left-3 bg-white/90 text-[#D62828] text-[10px] font-semibold px-2 py-0.5 tracking-wide" style={{ fontFamily: "'Poppins',sans-serif" }}>
            Only {product.stock} left
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <button
            onClick={(e) => { e.stopPropagation(); toggle(product.id); }}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          >
            <Heart className="w-4 h-4" style={{ fill: wished ? ROSE : "none", color: ROSE }} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nav(`/products/${product.id}`); }}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          >
            <Eye className="w-4 h-4" style={{ color: ROSE }} />
          </button>
        </div>
        {product.discount > 0 && (
          <span className="absolute top-3 right-3 group-hover:opacity-0 transition-opacity bg-[#D62828] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>
            -{product.discount}%
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <p className="text-xs text-[#777777] tracking-wider uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>{product.subcategory}</p>
        <h3 className="text-sm font-medium text-[#222222] line-clamp-2 leading-snug cursor-pointer hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Playfair Display',Georgia,serif" }} onClick={() => nav(`/products/${product.id}`)}>
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5">
          <Stars rating={product.rating} size={11} />
          <span className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mt-auto pt-1">
          <span className="font-semibold text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(product.price)}</span>
          <span className="text-xs text-[#777777] line-through" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(product.originalPrice)}</span>
        </div>
        <button
          onClick={() => addToCart(product, product.sizes[0], product.colors[0].name, 1)}
          className="w-full py-2.5 text-xs font-medium tracking-widest uppercase mt-1 border border-[#8C3A57] text-[#8C3A57] hover:bg-[#8C3A57] hover:text-white transition-colors duration-300"
          style={{ fontFamily: "'Poppins',sans-serif" }}
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}

// ─── ANNOUNCEMENT BAR ─────────────────────────────────────────────────────────
const ANNOUNCEMENTS = [
  "✦ Free Shipping on Orders Above ₹999 ✦ Use Code SANJONI10 for 10% Off",
  "✦ New Festival Collection Arrived: Summer Festive 2026-27 — Shop Now",
  "✦ COD Available ✦ Easy 7-Day Returns ✦ WhatsApp Support: +91 98765 43210",
];
function AnnouncementBar() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % ANNOUNCEMENTS.length), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="text-white text-xs py-2 text-center tracking-wide overflow-hidden" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>
      <AnimatePresence mode="wait">
        <motion.span key={idx} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.3 }} className="block">
          {ANNOUNCEMENTS[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
const NAV_MENU = [
  { label: "New Arrivals", href: "/products?category=new" },
  {
    label: "Saree", href: "/products?category=Saree",
    children: ["All Saree","Organza Saree","Chiffon Saree","Satin Silk Saree","Crepe Chiffon Saree","Kota Doria Saree","Silk Chanderi Saree"],
  },
  {
    label: "Lehenga", href: "/products?category=Lehenga",
    children: ["Bridal Lehenga","Party Lehenga","Casual Lehenga"],
  },
  { label: "Anarkali", href: "/products?category=Anarkali" },
  { label: "Sharara",  href: "/products?category=Sharara" },
  {
    label: "Suit Set", href: "/products?category=Suit+Set",
    children: ["A-Line Suit","Straight Suit Set"],
  },
  {
    label: "Accessories", href: "/products?category=Accessories",
    children: ["Clutch"],
  },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaHover, setMegaHover] = useState<string | null>(null);
  const [drawerExpanded, setDrawerExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const location = useLocation();
  const nav = useNavigate();
  const { count } = useCart();
  const { ids } = useWish();
  const isHome = location.pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setDrawerOpen(false); setSearchOpen(false); }, [location]);

  const bg = transparent ? "bg-transparent" : "bg-white/95 backdrop-blur-sm shadow-sm";
  const logoColor = transparent ? "text-white" : "text-[#8C3A57]";
  const linkColor = transparent ? "text-white/90 hover:text-white" : "text-[#222222] hover:text-[#8C3A57]";
  const iconColor = transparent ? "text-white" : "text-[#222222]";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQ.trim()) { nav(`/search?q=${encodeURIComponent(searchQ.trim())}`); setSearchOpen(false); setSearchQ(""); }
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-400 ${bg}`}
        style={{ top: transparent ? "32px" : "0px" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-16 grid grid-cols-[auto_1fr_auto] items-center gap-6 relative">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-3 justify-self-start" aria-label="Sanjoni home">
            <img src={logoMark} alt="Sanjoni" className="h-9 w-9 object-contain shrink-0" />
          </Link>

          {/* Mobile: Center Brand */}
          <Link
            to="/"
            aria-label="Sanjoni home"
            className={`lg:hidden absolute left-1/2 -translate-x-1/2 text-lg font-bold tracking-[0.35em] uppercase transition-colors ${logoColor}`}
            style={{ fontFamily: "'Playfair Display',Georgia,serif" }}
          >
            Sanjoni
          </Link>

          {/* Center: Menu */}
          <div className="hidden lg:flex items-center justify-center gap-6 justify-self-center">
            {NAV_MENU.map(item => (
              <div key={item.label} className="relative group/menu" onMouseEnter={() => setMegaHover(item.label)} onMouseLeave={() => setMegaHover(null)}>
                <Link
                  to={item.href}
                  className={`text-xs font-medium tracking-widest uppercase transition-colors py-2 flex items-center gap-1 ${linkColor}`}
                  style={{ fontFamily: "'Poppins',sans-serif" }}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3 transition-transform group-hover/menu:rotate-180 duration-200" />}
                </Link>
                {item.children && megaHover === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 bg-white shadow-xl border border-[rgba(0,0,0,0.06)] min-w-[180px] py-2 z-50"
                  >
                    {item.children.map(child => (
                      <Link
                        key={child}
                        to={`/products?subcategory=${encodeURIComponent(child)}`}
                        className="block px-4 py-2 text-xs text-[#222222] hover:text-[#8C3A57] hover:bg-[#F7F2ED] transition-colors tracking-wide"
                        style={{ fontFamily: "'Poppins',sans-serif" }}
                      >
                        {child}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-3 lg:gap-4 justify-self-end translate-x-10 lg:translate-x-0">
            <button onClick={() => setSearchOpen(s => !s)} className={`${iconColor} hover:text-[${ROSE}] transition-colors`}>
              <Search className="w-5 h-5" />
            </button>
            <Link to="/wishlist" className={`relative ${iconColor} hover:text-[${ROSE}] transition-colors hidden lg:block`}>
              <Heart className="w-5 h-5" />
              {ids.size > 0 && <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-white text-[9px] flex items-center justify-center font-bold" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>{ids.size}</span>}
            </Link>
            <Link to="/cart" className={`relative ${iconColor} hover:text-[${ROSE}] transition-colors`}>
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-white text-[9px] flex items-center justify-center font-bold" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>{count}</span>}
            </Link>
            <Link to="/profile" className={`${iconColor} hover:text-[${ROSE}] transition-colors hidden lg:block`}>
              <User className="w-5 h-5" />
            </Link>
            {/* Hamburger (mobile) */}
            <button onClick={() => setDrawerOpen(true)} className={`lg:hidden ${iconColor}`}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-white border-t border-[rgba(0,0,0,0.06)] overflow-hidden">
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto px-6 py-4 flex gap-3">
                <input
                  autoFocus
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                  placeholder="Search sarees, lehengas, anarkalis..."
                  className="flex-1 border-b border-[rgba(0,0,0,0.15)] focus:border-[#8C3A57] outline-none pb-2 text-sm bg-transparent text-[#222222] placeholder-[#777777]"
                  style={{ fontFamily: "'Poppins',sans-serif" }}
                />
                <button type="submit" className="text-white px-5 py-2 text-xs font-medium tracking-wider" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Search</button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50" onClick={() => setDrawerOpen(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.3 }} className="fixed left-0 top-0 bottom-0 z-50 w-[300px] bg-white flex flex-col overflow-y-auto">
              <div className="flex items-center justify-between p-5 border-b border-[rgba(0,0,0,0.08)]">
                <Link to="/" aria-label="Sanjoni home" className="flex items-center">
                  <img src={logoMark} alt="Sanjoni" className="h-10 w-10 object-contain" />
                </Link>
                <button onClick={() => setDrawerOpen(false)}><X className="w-5 h-5 text-[#777777]" /></button>
              </div>
              <div className="flex-1 py-4">
                {NAV_MENU.map(item => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between px-5 py-3 hover:bg-[#F7F2ED] cursor-pointer" onClick={() => {
                      if (!item.children) { nav(item.href); setDrawerOpen(false); }
                      else setDrawerExpanded(drawerExpanded === item.label ? null : item.label);
                    }}>
                      <span className="text-sm font-medium text-[#222222] tracking-wide" style={{ fontFamily: "'Poppins',sans-serif" }}>{item.label}</span>
                      {item.children && <ChevronDown className={`w-4 h-4 text-[#777777] transition-transform ${drawerExpanded === item.label ? "rotate-180" : ""}`} />}
                    </div>
                    <AnimatePresence>
                      {item.children && drawerExpanded === item.label && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden bg-[#FFFDFB]">
                          {item.children.map(child => (
                            <button key={child} onClick={() => { nav(`/products?subcategory=${encodeURIComponent(child)}`); setDrawerOpen(false); }} className="block w-full text-left px-8 py-2.5 text-sm text-[#777777] hover:text-[#8C3A57] hover:bg-[#F7F2ED]" style={{ fontFamily: "'Poppins',sans-serif" }}>
                              {child}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-[rgba(0,0,0,0.08)] flex gap-3">
                <Link to="/auth" onClick={() => setDrawerOpen(false)} className="flex-1 py-2.5 text-center text-sm font-medium border border-[#8C3A57] text-[#8C3A57] hover:bg-[#8C3A57] hover:text-white transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>Login</Link>
                <Link to="/auth?mode=signup" onClick={() => setDrawerOpen(false)} className="flex-1 py-2.5 text-center text-sm font-medium text-white hover:opacity-90" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Sign Up</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[rgba(0,0,0,0.08)] flex">
        {[
          { icon: Home, label: "Home", to: "/" },
          { icon: SlidersHorizontal, label: "Categories", to: "/products" },
          { icon: Heart, label: "Wishlist", to: "/wishlist", badge: ids.size },
          { icon: ShoppingCart, label: "Cart", to: "/cart", badge: count },
          { icon: User, label: "Profile", to: "/profile" },
        ].map(({ icon: Icon, label, to, badge }) => (
          <NavLink key={label} to={to} end={to === "/"} className="flex-1 flex flex-col items-center gap-0.5 py-2.5 relative">
            {({ isActive }) => (
              <>
                <Icon className="w-5 h-5" style={{ color: isActive ? ROSE : "#777777" }} />
                <span className="text-[10px] font-medium" style={{ color: isActive ? ROSE : "#777777", fontFamily: "'Poppins',sans-serif" }}>{label}</span>
                {badge != null && badge > 0 && <span className="absolute top-1.5 right-1/4 w-4 h-4 rounded-full text-white text-[9px] flex items-center justify-center font-bold" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>{badge}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="bg-[#222222] text-white pt-16 pb-24 lg:pb-16">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold tracking-[6px] uppercase mb-4" style={{ fontFamily: "'Playfair Display',Georgia,serif", color: GOLD }}>Sanjoni</h2>
          <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-xs" style={{ fontFamily: "'Poppins',sans-serif" }}>
            Crafting luxury ethnic wear that celebrates the timeless beauty of Indian heritage. Every thread, a story. Every drape, an emotion.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <button key={i} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors">
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ fontFamily: "'Poppins',sans-serif", color: GOLD }}>Quick Links</h4>
          {["New Arrivals","Best Sellers","Sale","Lookbook","About Us","Blog"].map(l => (
            <Link key={l} to="/products" className="block text-sm text-white/60 hover:text-white mb-2 transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>{l}</Link>
          ))}
        </div>
        {/* Policies */}
        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ fontFamily: "'Poppins',sans-serif", color: GOLD }}>Policies</h4>
          {["Shipping Policy","Return & Refund","Privacy Policy","Terms of Service","Size Guide","FAQs"].map(l => (
            <Link key={l} to="/" className="block text-sm text-white/60 hover:text-white mb-2 transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>{l}</Link>
          ))}
        </div>
        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ fontFamily: "'Poppins',sans-serif", color: GOLD }}>Contact</h4>
          <div className="space-y-3 mb-6">
            {[
              { icon: Phone, text: "+91 98765 43210" },
              { icon: Mail, text: "hello@sanjoni.com" },
              { icon: MapPin, text: "Jaipur, Rajasthan, India" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-2 text-sm text-white/60" style={{ fontFamily: "'Poppins',sans-serif" }}>
                <Icon className="w-4 h-4 shrink-0 mt-0.5" style={{ color: GOLD }} />
                {text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 px-3 py-2 text-xs focus:outline-none focus:border-[#C8A97E]" style={{ fontFamily: "'Poppins',sans-serif" }} />
            <button className="px-3 py-2 text-xs font-medium text-white transition-opacity hover:opacity-80" style={{ backgroundColor: GOLD, fontFamily: "'Poppins',sans-serif" }}>Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/40" style={{ fontFamily: "'Poppins',sans-serif" }}>© 2024 Sanjoni. All rights reserved. Crafted with love in India.</p>
        <div className="flex items-center gap-3 text-white/40 text-xs" style={{ fontFamily: "'Poppins',sans-serif" }}>
          <span>Visa</span><span>Mastercard</span><span>UPI</span><span>Razorpay</span><span>COD</span>
        </div>
      </div>
    </footer>
  );
}

// ─── BACK TO TOP + WHATSAPP ───────────────────────────────────────────────────
function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed bottom-24 lg:bottom-8 right-4 lg:right-6 z-40 flex flex-col gap-3">
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform" style={{ backgroundColor: "#25D366" }}>
        <MessageCircle className="w-5 h-5 text-white" />
      </a>
      <AnimatePresence>
        {show && (
          <motion.button initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-white" style={{ backgroundColor: ROSE }}>
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HeroSection() {
  const nav = useNavigate();
  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 8, ease: "linear" }}>
        <video
          className="w-full h-full object-cover"
          src={heroVideo}
          poster={IM.hero}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Sanjoni luxury ethnic fashion"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.1) 100%)" }} />
      </motion.div>
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }} className="max-w-2xl">
            <motion.p initial={{ opacity: 0, letterSpacing: "2px" }} animate={{ opacity: 1, letterSpacing: "5px" }} transition={{ duration: 0.7, delay: 0.5 }} className="text-xs font-medium uppercase mb-5 tracking-[5px]" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>
              New Festival Collection — 2024
            </motion.p>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-white mb-6" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>
              Timeless<br /><em className="italic">Elegance</em><br />Redefined
            </h1>
            <p className="text-white/75 text-lg mb-10 max-w-lg leading-relaxed" style={{ fontFamily: "'Poppins',sans-serif" }}>
              Discover our curated collection of premium ethnic wear — where centuries of heritage meet contemporary luxury.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => nav("/products")} className="inline-flex items-center gap-3 text-white px-8 py-4 text-sm font-medium tracking-widest uppercase hover:opacity-90 transition-opacity" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>
                Shop Now <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => nav("/products")} className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium tracking-widest uppercase hover:bg-white/10 transition-colors" style={{ border: `2px solid ${GOLD}`, color: GOLD, fontFamily: "'Poppins',sans-serif" }}>
                Explore Collection
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/50 text-[10px] tracking-[3px] uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>Scroll</span>
        <motion.div className="w-px bg-white/40" animate={{ height: [0, 48, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
      </div>
    </section>
  );
}

function CategorySection() {
  const nav = useNavigate();
  return (
    <section className="py-20 px-6 max-w-[1400px] mx-auto">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[4px] uppercase mb-3" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>Explore</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display',Georgia,serif", color: "#222222" }}>Shop by Category</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div key={cat.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }} whileHover={{ y: -6 }} className="cursor-pointer group" onClick={() => nav(`/products?category=${encodeURIComponent(cat.name)}`)}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-3 bg-[#F7F2ED]">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(0deg, ${ROSE}99 0%, transparent 60%)` }} />
            </div>
            <p className="text-center font-semibold text-sm text-[#222222] group-hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>{cat.name}</p>
            <p className="text-center text-[11px] text-[#777777] mt-0.5" style={{ fontFamily: "'Poppins',sans-serif" }}>{cat.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TrendingSection() {
  const [offset, setOffset] = useState(0);
  const trending = PRODUCTS.filter(p => p.badge === "trending" || p.badge === "bestseller").slice(0, 8);
  const visible = 4;
  const max = Math.max(0, trending.length - visible);
  const prev = () => setOffset(o => Math.max(0, o - 1));
  const next = () => setOffset(o => Math.min(max, o + 1));

  return (
    <section className="py-20 bg-[#F7F2ED]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[4px] uppercase mb-3" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>What's Hot</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Trending Now</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} disabled={offset === 0} className="w-10 h-10 rounded-full border border-[#222222] flex items-center justify-center disabled:opacity-30 hover:bg-[#222222] hover:text-white transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={next} disabled={offset >= max} className="w-10 h-10 rounded-full border border-[#222222] flex items-center justify-center disabled:opacity-30 hover:bg-[#222222] hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="overflow-hidden">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            animate={{ x: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {trending.slice(offset, offset + visible).map(p => <ProductCard key={p.id} product={p} />)}
          </motion.div>
        </div>
        <div className="text-center mt-10">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium tracking-widest uppercase border-b-2 pb-0.5 hover:gap-3 transition-all" style={{ borderColor: ROSE, color: ROSE, fontFamily: "'Poppins',sans-serif" }}>
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CollectionBanner() {
  const nav = useNavigate();
  return (
    <section className="relative h-[480px] overflow-hidden">
      <img src={IM.banner} alt="New Collection" className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%)" }} />
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-md">
            <p className="text-xs tracking-[4px] uppercase mb-4" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>Bridal Collection</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>
              Her Most Radiant<br /><em className="italic">Chapter</em>
            </h2>
            <button onClick={() => nav("/products?category=Lehenga")} className="inline-flex items-center gap-2 text-white px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, fontFamily: "'Poppins',sans-serif" }}>
              Explore Bridal <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: Package, title: "Premium Fabric", desc: "Handpicked finest materials sourced from heritage weavers across India." },
    { icon: Shield, title: "Secure Payments", desc: "100% secure checkout with UPI, card, net banking, wallets & COD." },
    { icon: Truck, title: "Fast Delivery", desc: "Express delivery across India in 3-5 business days." },
    { icon: RefreshCw, title: "Easy Returns", desc: "7-day hassle-free return policy. No questions asked." },
    { icon: Gift, title: "Gift Packaging", desc: "Complimentary luxury gift wrapping on every order." },
    { icon: Headphones, title: "24×7 Support", desc: "Expert styling assistance and support around the clock." },
  ];
  return (
    <section className="py-20 px-6 max-w-[1400px] mx-auto">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[4px] uppercase mb-3" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>Why Sanjoni</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>The Sanjoni Promise</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        {features.map((f, i) => (
          <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#F7F2ED" }}>
              <f.icon className="w-7 h-7" style={{ color: ROSE }} />
            </div>
            <h4 className="text-sm font-semibold text-[#222222] mb-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>{f.title}</h4>
            <p className="text-xs text-[#777777] leading-relaxed" style={{ fontFamily: "'Poppins',sans-serif" }}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function NewArrivalsSection() {
  const newest = PRODUCTS.filter(p => p.badge === "new").slice(0, 4);
  return (
    <section className="py-20 px-6 max-w-[1400px] mx-auto">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[4px] uppercase mb-3" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>Just In</p>
        <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>New Arrivals</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {newest.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { name:"Priya Sharma", city:"Delhi", text:"The quality of the Banarasi saree I ordered was beyond my expectations. The zari work is exquisite and the fabric drapes beautifully. Will definitely be ordering again!", rating: 5, img: "https://i.pravatar.cc/64?img=1" },
  { name:"Meera Patel", city:"Mumbai", text:"My daughter looked absolutely gorgeous in the bridal lehenga from Sanjoni. The embroidery was stunning and the customer service team was extremely helpful with sizing.", rating: 5, img: "https://i.pravatar.cc/64?img=5" },
  { name:"Anusha Reddy", city:"Bangalore", text:"I've been ordering from Sanjoni for 2 years now. Their ethnic wear is consistently premium quality, and the packaging is so beautiful it feels like receiving a gift!", rating: 5, img: "https://i.pravatar.cc/64?img=9" },
  { name:"Kavita Singh", city:"Jaipur", text:"The Kota Doria saree is perfect for Rajasthan summers. Lightweight, elegant, and exactly as pictured. Shipping was faster than expected too.", rating: 4, img: "https://i.pravatar.cc/64?img=2" },
];

function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[idx];
  return (
    <section className="py-20" style={{ backgroundColor: "#F7F2ED" }}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[4px] uppercase mb-3" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>Love Letters</p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>What Our Customers Say</h2>
        </div>
        <div className="max-w-2xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <div className="text-4xl mb-6" style={{ color: GOLD }}>"</div>
              <p className="text-lg md:text-xl text-[#222222] leading-relaxed mb-8 italic" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>{t.text}</p>
              <Stars rating={t.rating} size={16} />
              <div className="flex items-center justify-center gap-3 mt-6">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2" style={{ borderColor: GOLD }} />
                <div className="text-left">
                  <p className="font-semibold text-sm text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{t.name}</p>
                  <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>Verified Buyer · {t.city}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className="w-2 h-2 rounded-full transition-all" style={{ backgroundColor: i === idx ? ROSE : "#C8A97E", transform: i === idx ? "scale(1.4)" : "scale(1)" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (email) { setDone(true); setEmail(""); } };
  return (
    <section className="py-20 px-6" style={{ backgroundColor: ROSE }}>
      <div className="max-w-xl mx-auto text-center">
        <p className="text-xs tracking-[4px] uppercase mb-4 text-white/70" style={{ fontFamily: "'Poppins',sans-serif" }}>Stay in the Know</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Get Exclusive Access</h2>
        <p className="text-white/75 mb-8 text-sm leading-relaxed" style={{ fontFamily: "'Poppins',sans-serif" }}>
          Subscribe for early access to new collections, exclusive offers, and styling inspiration.
        </p>
        {done ? (
          <div className="flex items-center justify-center gap-2 text-white font-medium" style={{ fontFamily: "'Poppins',sans-serif" }}>
            <Check className="w-5 h-5" /> Thank you for subscribing!
          </div>
        ) : (
          <form onSubmit={submit} className="flex gap-0 max-w-md mx-auto">
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Your email address" required className="flex-1 px-4 py-3.5 text-sm bg-white/15 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-white" style={{ fontFamily: "'Poppins',sans-serif" }} />
            <button type="submit" className="px-6 py-3.5 text-sm font-medium tracking-wider text-[#8C3A57] hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, fontFamily: "'Poppins',sans-serif" }}>Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

function InstagramSection() {
  const imgs = [IM.s1,IM.l1,IM.s4,IM.l3,IM.s5,IM.l6];
  return (
    <section className="py-20 px-6 max-w-[1400px] mx-auto">
      <div className="text-center mb-10">
        <p className="text-xs tracking-[4px] uppercase mb-3" style={{ color: GOLD, fontFamily: "'Poppins',sans-serif" }}>#Sanjoni</p>
        <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>As Seen on Instagram</h2>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
        {imgs.map((src, i) => (
          <div key={i} className="aspect-square overflow-hidden group cursor-pointer relative bg-[#F7F2ED]">
            <img src={src} alt="Sanjoni Instagram" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" style={{ backgroundColor: `${ROSE}99` }}>
              <Instagram className="w-6 h-6 text-white" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <TrendingSection />
      <CollectionBanner />
      <NewArrivalsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <NewsletterSection />
      <InstagramSection />
    </>
  );
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function ProductsPage() {
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get("category") || "";
  const subParam = searchParams.get("subcategory") || "";

  const [selectedCats, setSelectedCats] = useState<string[]>(catParam ? [catParam] : []);
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allCats = [...new Set(PRODUCTS.map(p => p.category))];
  const allFabrics = [...new Set(PRODUCTS.map(p => p.fabric.split(" with ")[0].split(" with")[0].trim()))].slice(0, 8);

  const filtered = useMemo(() => {
    let r = PRODUCTS;
    if (selectedCats.length) r = r.filter(p => selectedCats.includes(p.category));
    if (subParam) r = r.filter(p => p.subcategory.toLowerCase().includes(subParam.toLowerCase()));
    r = r.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedFabrics.length) r = r.filter(p => selectedFabrics.some(f => p.fabric.toLowerCase().includes(f.toLowerCase())));
    switch (sortBy) {
      case "price-asc": return [...r].sort((a, b) => a.price - b.price);
      case "price-desc": return [...r].sort((a, b) => b.price - a.price);
      case "rating": return [...r].sort((a, b) => b.rating - a.rating);
      case "popularity": return [...r].sort((a, b) => b.reviews - a.reviews);
      default: return r;
    }
  }, [selectedCats, subParam, priceRange, selectedFabrics, sortBy]);

  const toggleCat = (cat: string) => setSelectedCats(p => p.includes(cat) ? p.filter(c => c !== cat) : [...p, cat]);
  const toggleFabric = (f: string) => setSelectedFabrics(p => p.includes(f) ? p.filter(x => x !== f) : [...p, f]);

  const FilterPanel = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-sm font-semibold text-[#222222] mb-4 uppercase tracking-wider" style={{ fontFamily: "'Poppins',sans-serif" }}>Category</h4>
        {allCats.map(cat => (
          <label key={cat} className="flex items-center gap-2.5 mb-3 cursor-pointer group">
            <input type="checkbox" checked={selectedCats.includes(cat)} onChange={() => toggleCat(cat)} className="accent-[#8C3A57]" />
            <span className="text-sm text-[#444444] group-hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>{cat}</span>
          </label>
        ))}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-[#222222] mb-4 uppercase tracking-wider" style={{ fontFamily: "'Poppins',sans-serif" }}>Price Range</h4>
        <div className="flex items-center gap-2 text-xs text-[#777777] mb-3" style={{ fontFamily: "'Poppins',sans-serif" }}>
          <span>{fmt(priceRange[0])}</span><span>—</span><span>{fmt(priceRange[1])}</span>
        </div>
        <input type="range" min={0} max={50000} step={500} value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="w-full accent-[#8C3A57]" />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-[#222222] mb-4 uppercase tracking-wider" style={{ fontFamily: "'Poppins',sans-serif" }}>Fabric</h4>
        {allFabrics.map(f => (
          <label key={f} className="flex items-center gap-2.5 mb-3 cursor-pointer group">
            <input type="checkbox" checked={selectedFabrics.includes(f)} onChange={() => toggleFabric(f)} className="accent-[#8C3A57]" />
            <span className="text-sm text-[#444444] group-hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>{f}</span>
          </label>
        ))}
      </div>
      <button onClick={() => { setSelectedCats([]); setPriceRange([0,50000]); setSelectedFabrics([]); }} className="w-full text-xs text-[#777777] underline hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>
              {catParam || subParam || "All Collections"}
            </h1>
            <p className="text-sm text-[#777777] mt-1" style={{ fontFamily: "'Poppins',sans-serif" }}>{filtered.length} products</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setFiltersOpen(true)} className="lg:hidden flex items-center gap-2 text-sm font-medium text-[#222222] border border-[rgba(0,0,0,0.12)] px-3 py-2 hover:border-[#8C3A57] hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="text-sm border border-[rgba(0,0,0,0.12)] px-3 py-2 bg-white text-[#222222] focus:outline-none focus:border-[#8C3A57]" style={{ fontFamily: "'Poppins',sans-serif" }}>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="popularity">Most Popular</option>
              <option value="rating">Best Rated</option>
            </select>
          </div>
        </div>
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-[220px] shrink-0">
            <FilterPanel />
          </aside>
          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-2xl font-bold text-[#222222] mb-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>No products found</p>
                <p className="text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50" onClick={() => setFiltersOpen(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween" }} className="fixed left-0 top-0 bottom-0 z-50 w-[280px] bg-white overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>Filters</h3>
                <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5" /></button>
              </div>
              <FilterPanel />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
function ProductPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addToCart } = useCart();
  const { ids, toggle } = useWish();
  const product = PRODUCTS.find(p => p.id === id);
  const related = PRODUCTS.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [pincode, setPincode] = useState("");
  const [pinRes, setPinRes] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      setImgIdx(0);
    }
  }, [product]);

  if (!product) return (
    <div className="pt-28 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl font-bold text-[#222222] mb-4" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Product not found</p>
        <button onClick={() => nav("/products")} className="text-sm text-[#8C3A57] underline" style={{ fontFamily: "'Poppins',sans-serif" }}>Back to Products</button>
      </div>
    </div>
  );

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };
  const checkPin = () => pincode.length === 6 ? setPinRes("Estimated delivery: 3–5 business days. Free shipping!") : setPinRes("Please enter a valid 6-digit pincode.");

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-[#777777] mb-6" style={{ fontFamily: "'Poppins',sans-serif" }}>
          <Link to="/" className="hover:text-[#8C3A57] transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/products" className="hover:text-[#8C3A57] transition-colors">Products</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/products?category=${product.category}`} className="hover:text-[#8C3A57] transition-colors">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#222222] line-clamp-1">{product.name}</span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <div className="flex gap-3">
            <div className="flex flex-col gap-2 w-16 shrink-0">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)} className={`w-16 h-20 overflow-hidden border-2 transition-colors ${i === imgIdx ? "border-[#8C3A57]" : "border-transparent"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 aspect-[4/5] bg-[#F7F2ED] overflow-hidden relative group">
              <img src={product.images[imgIdx]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <button onClick={() => setImgIdx(i => (i - 1 + product.images.length) % product.images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setImgIdx(i => (i + 1) % product.images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
              {product.badge && <Badge type={product.badge} />}
            </div>
          </div>
          {/* Details */}
          <div className="space-y-5">
            <div>
              <p className="text-xs tracking-[3px] uppercase text-[#777777] mb-1" style={{ fontFamily: "'Poppins',sans-serif" }}>{product.subcategory}</p>
              <h1 className="text-2xl md:text-3xl font-bold text-[#222222] leading-snug" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>{product.name}</h1>
            </div>
            <div className="flex items-center gap-3">
              <Stars rating={product.rating} />
              <span className="text-sm text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>({product.reviews} reviews)</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${product.stock < 5 ? "bg-red-100 text-red-600" : "bg-green-100 text-green-700"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>
                {product.stock < 5 ? `Only ${product.stock} left` : "In Stock"}
              </span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-bold text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(product.price)}</span>
              <span className="text-lg text-[#777777] line-through" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(product.originalPrice)}</span>
              <span className="text-sm font-semibold text-[#D62828]" style={{ fontFamily: "'Poppins',sans-serif" }}>{product.discount}% off</span>
            </div>
            <div className="bg-green-50 border border-green-200 p-3 text-xs text-green-700 space-y-1" style={{ fontFamily: "'Poppins',sans-serif" }}>
              <p>✦ Extra 10% off on first order — Code: SANJONI10</p>
              <p>✦ No-cost EMI available on orders above ₹5,000</p>
              <p>✦ Free shipping on this order</p>
            </div>
            {/* Color */}
            <div>
              <p className="text-sm font-medium text-[#222222] mb-3" style={{ fontFamily: "'Poppins',sans-serif" }}>
                Color: <span className="font-normal">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map(col => (
                  <button key={col.name} onClick={() => setSelectedColor(col.name)} title={col.name} className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${selectedColor === col.name ? "border-[#8C3A57] scale-110" : "border-white shadow"}`} style={{ backgroundColor: col.hex }} />
                ))}
              </div>
            </div>
            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>Size: <span className="font-normal">{selectedSize}</span></p>
                <button className="text-xs text-[#8C3A57] underline" style={{ fontFamily: "'Poppins',sans-serif" }}>Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(s)} className={`px-4 py-2 text-sm border transition-colors ${selectedSize === s ? "border-[#8C3A57] bg-[#8C3A57] text-white" : "border-[rgba(0,0,0,0.15)] text-[#222222] hover:border-[#8C3A57] hover:text-[#8C3A57]"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {/* Qty */}
            <div>
              <p className="text-sm font-medium text-[#222222] mb-3" style={{ fontFamily: "'Poppins',sans-serif" }}>Quantity</p>
              <div className="flex items-center gap-0 border border-[rgba(0,0,0,0.15)] w-fit">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-[#F7F2ED] transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="w-12 text-center text-sm font-medium" style={{ fontFamily: "'Poppins',sans-serif" }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-10 h-10 flex items-center justify-center hover:bg-[#F7F2ED] transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
            {/* CTA */}
            <div className="flex gap-3">
              <button onClick={handleAddToCart} className={`flex-1 py-4 text-sm font-medium tracking-widest uppercase transition-all ${added ? "bg-green-600" : "hover:opacity-90"} text-white flex items-center justify-center gap-2`} style={{ backgroundColor: added ? undefined : ROSE, fontFamily: "'Poppins',sans-serif" }}>
                {added ? <><Check className="w-4 h-4" /> Added!</> : <><ShoppingCart className="w-4 h-4" /> Add to Cart</>}
              </button>
              <button onClick={() => { addToCart(product, selectedSize, selectedColor, qty); nav("/checkout"); }} className="flex-1 py-4 text-sm font-medium tracking-widest uppercase text-white hover:opacity-90 transition-opacity" style={{ backgroundColor: GOLD, fontFamily: "'Poppins',sans-serif" }}>
                Buy Now
              </button>
              <button onClick={() => toggle(product.id)} className="w-14 h-14 border border-[rgba(0,0,0,0.15)] flex items-center justify-center hover:border-[#8C3A57] transition-colors">
                <Heart className="w-5 h-5" style={{ fill: ids.has(product.id) ? ROSE : "none", color: ROSE }} />
              </button>
            </div>
            {/* Delivery check */}
            <div className="border border-[rgba(0,0,0,0.08)] p-4 space-y-3">
              <p className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>Check Delivery</p>
              <div className="flex gap-2">
                <input value={pincode} onChange={e => setPincode(e.target.value.slice(0,6))} placeholder="Enter pincode" className="flex-1 border border-[rgba(0,0,0,0.12)] px-3 py-2 text-sm focus:outline-none focus:border-[#8C3A57]" style={{ fontFamily: "'Poppins',sans-serif" }} />
                <button onClick={checkPin} className="px-4 py-2 text-sm font-medium text-white hover:opacity-90" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Check</button>
              </div>
              {pinRes && <p className="text-xs text-green-700" style={{ fontFamily: "'Poppins',sans-serif" }}>{pinRes}</p>}
              <div className="flex gap-4 text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>
                <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Free Shipping</span>
                <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5" /> 7-Day Return</span>
                <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> COD Available</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>
              <span>SKU: {product.sku}</span>
              <button className="flex items-center gap-1 hover:text-[#8C3A57] transition-colors"><Share2 className="w-3.5 h-3.5" /> Share</button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex border-b border-[rgba(0,0,0,0.08)] mb-6 overflow-x-auto">
            {["description","specifications","reviews","faq"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`shrink-0 px-6 py-3 text-sm font-medium capitalize tracking-wide transition-colors border-b-2 ${activeTab === tab ? "border-[#8C3A57] text-[#8C3A57]" : "border-transparent text-[#777777] hover:text-[#222222]"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>
                {tab === "faq" ? "FAQ" : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          {activeTab === "description" && (
            <div className="max-w-2xl">
              <p className="text-sm text-[#444444] leading-relaxed mb-4" style={{ fontFamily: "'Poppins',sans-serif" }}>{product.description}</p>
              <p className="text-sm text-[#444444] leading-relaxed" style={{ fontFamily: "'Poppins',sans-serif" }}>
                This piece reflects the finest artisanal tradition of Indian textile heritage. Each garment is carefully quality-checked to ensure premium standard. The blouse piece (if applicable) is included unstitched.
              </p>
            </div>
          )}
          {activeTab === "specifications" && (
            <div className="max-w-lg">
              {[
                { label: "Fabric", value: product.fabric },
                { label: "Category", value: product.category },
                { label: "Subcategory", value: product.subcategory },
                { label: "Available Sizes", value: product.sizes.join(", ") },
                { label: "Available Colors", value: product.colors.map(c => c.name).join(", ") },
                { label: "SKU", value: product.sku },
                { label: "Stock", value: `${product.stock} units` },
                { label: "Wash Care", value: "Dry clean recommended. Store in a cool, dry place." },
              ].map(({ label, value }) => (
                <div key={label} className="flex border-b border-[rgba(0,0,0,0.06)] py-3 text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>
                  <span className="w-40 text-[#777777] shrink-0">{label}</span>
                  <span className="text-[#222222]">{value}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === "reviews" && (
            <div className="max-w-2xl space-y-6">
              <div className="flex items-center gap-6 p-5 bg-[#F7F2ED] rounded-sm">
                <div className="text-center">
                  <p className="text-5xl font-bold text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>{product.rating}</p>
                  <Stars rating={product.rating} />
                  <p className="text-xs text-[#777777] mt-1" style={{ fontFamily: "'Poppins',sans-serif" }}>{product.reviews} reviews</p>
                </div>
              </div>
              {TESTIMONIALS.slice(0, 3).map((t, i) => (
                <div key={i} className="border-b border-[rgba(0,0,0,0.06)] pb-5">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={t.img} alt={t.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{t.name}</p>
                      <div className="flex items-center gap-2"><Stars rating={t.rating} size={11} /><span className="text-[10px] text-[#777777]">Verified Buyer</span></div>
                    </div>
                  </div>
                  <p className="text-sm text-[#444444] leading-relaxed" style={{ fontFamily: "'Poppins',sans-serif" }}>{t.text}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === "faq" && (
            <div className="max-w-2xl space-y-4">
              {[
                { q:"What is the return policy?", a:"We offer a 7-day return policy. Products must be unused, unwashed, and in original packaging with all tags intact." },
                { q:"Do you offer custom stitching?", a:"Yes! We offer custom stitching services at an additional cost. Please contact our support team via WhatsApp for more details." },
                { q:"How do I care for my purchase?", a:"Most of our ethnic wear is recommended for dry cleaning only. Please refer to the care label attached to the garment." },
                { q:"Is COD available?", a:"Yes, Cash on Delivery (COD) is available across India for orders up to ₹25,000." },
              ].map(({ q, a }) => (
                <details key={q} className="border border-[rgba(0,0,0,0.08)] rounded-sm">
                  <summary className="px-5 py-4 text-sm font-medium text-[#222222] cursor-pointer hover:text-[#8C3A57] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>{q}</summary>
                  <p className="px-5 pb-4 text-sm text-[#444444] leading-relaxed" style={{ fontFamily: "'Poppins',sans-serif" }}>{a}</p>
                </details>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-[#222222] mb-8" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}

        {/* Mobile sticky buy bar */}
        <div className="lg:hidden fixed bottom-16 left-0 right-0 z-30 bg-white border-t border-[rgba(0,0,0,0.08)] px-4 py-3 flex gap-3">
          <button onClick={handleAddToCart} className="flex-1 py-3 text-sm font-medium text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>
            {added ? "Added!" : "Add to Cart"}
          </button>
          <button onClick={() => { addToCart(product, selectedSize, selectedColor, qty); nav("/checkout"); }} className="flex-1 py-3 text-sm font-medium text-white" style={{ backgroundColor: GOLD, fontFamily: "'Poppins',sans-serif" }}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage() {
  const nav = useNavigate();
  const { items, removeFromCart, updateQty, total } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const shipping = total > 999 ? 0 : 99;
  const gst = Math.round(total * 0.05);
  const grand = total + shipping + gst - discount;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "SANJONI10") { setDiscount(Math.round(total * 0.1)); setCouponMsg("10% discount applied!"); }
    else if (coupon.toUpperCase() === "FLAT500") { setDiscount(500); setCouponMsg("₹500 discount applied!"); }
    else { setDiscount(0); setCouponMsg("Invalid coupon code."); }
  };

  if (items.length === 0) return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB] flex items-center justify-center">
      <div className="text-center max-w-sm">
        <ShoppingCart className="w-16 h-16 mx-auto mb-6 text-[#C8A97E]" />
        <h2 className="text-2xl font-bold text-[#222222] mb-3" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Your Cart is Empty</h2>
        <p className="text-[#777777] mb-8 text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>Looks like you haven't added anything yet. Explore our collections!</p>
        <button onClick={() => nav("/products")} className="px-8 py-3.5 text-sm font-medium text-white tracking-wider" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1200px] mx-auto px-6">
        <h1 className="text-3xl font-bold text-[#222222] mb-8" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Shopping Cart ({items.length})</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="bg-white p-4 flex gap-4 shadow-sm">
                <img src={item.product.images[0]} alt={item.product.name} className="w-24 h-30 object-cover bg-[#F7F2ED] shrink-0 aspect-[4/5]" />
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.product.id}`} className="text-sm font-semibold text-[#222222] hover:text-[#8C3A57] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-[#777777] mt-1" style={{ fontFamily: "'Poppins',sans-serif" }}>
                    Size: {item.selectedSize} &nbsp;|&nbsp; Color: {item.selectedColor}
                  </p>
                  <p className="text-sm font-semibold text-[#222222] mt-2" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(item.product.price)}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[rgba(0,0,0,0.12)]">
                      <button onClick={() => updateQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F2ED]"><Minus className="w-3 h-3" /></button>
                      <span className="w-10 text-center text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>{item.quantity}</span>
                      <button onClick={() => updateQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F2ED]"><Plus className="w-3 h-3" /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Summary */}
          <div className="space-y-4">
            <div className="bg-white p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-[#222222] text-lg" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Order Summary</h3>
              {[
                { label: "Subtotal", value: fmt(total) },
                { label: "Shipping", value: shipping === 0 ? "Free" : fmt(shipping) },
                { label: "GST (5%)", value: fmt(gst) },
                ...(discount > 0 ? [{ label: "Coupon Discount", value: `-${fmt(discount)}` }] : []),
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>
                  <span className="text-[#777777]">{label}</span>
                  <span className={`font-medium ${label === "Coupon Discount" ? "text-green-600" : "text-[#222222]"}`}>{value}</span>
                </div>
              ))}
              <div className="border-t border-[rgba(0,0,0,0.08)] pt-4 flex justify-between font-bold text-lg">
                <span style={{ fontFamily: "'Poppins',sans-serif" }}>Total</span>
                <span style={{ fontFamily: "'Poppins',sans-serif", color: ROSE }}>{fmt(grand)}</span>
              </div>
              <button onClick={() => nav("/checkout")} className="w-full py-4 text-sm font-medium tracking-widest uppercase text-white hover:opacity-90 transition-opacity" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>
                Proceed to Checkout
              </button>
            </div>
            {/* Coupon */}
            <div className="bg-white p-5 shadow-sm space-y-3">
              <h4 className="font-semibold text-sm text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>Apply Coupon</h4>
              <div className="flex gap-2">
                <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="SANJONI10" className="flex-1 border border-[rgba(0,0,0,0.12)] px-3 py-2 text-sm focus:outline-none focus:border-[#8C3A57]" style={{ fontFamily: "'Poppins',sans-serif" }} />
                <button onClick={applyCoupon} className="px-4 py-2 text-xs font-medium text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Apply</button>
              </div>
              {couponMsg && <p className={`text-xs ${discount > 0 ? "text-green-600" : "text-red-500"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>{couponMsg}</p>}
              <p className="text-[10px] text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>Try: SANJONI10 or FLAT500</p>
            </div>
            <div className="bg-[#F7F2ED] p-4 text-xs text-[#777777] space-y-1" style={{ fontFamily: "'Poppins',sans-serif" }}>
              <p className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-green-600" /> Safe & secure checkout</p>
              <p className="flex items-center gap-2"><Truck className="w-3.5 h-3.5 text-green-600" /> Free shipping above ₹999</p>
              <p className="flex items-center gap-2"><RefreshCw className="w-3.5 h-3.5 text-green-600" /> 7-day easy returns</p>
            </div>
          </div>
        </div>
        {/* Suggested products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-[#222222] mb-8" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PRODUCTS.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
function CheckoutPage() {
  const nav = useNavigate();
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name:"", phone:"", pincode:"", address:"", city:"", state:"" });
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [placed, setPlaced] = useState(false);

  const shipping = total > 999 ? 0 : 99;
  const gst = Math.round(total * 0.05);
  const grand = total + shipping + gst;

  const steps = ["Address","Delivery","Payment","Review"];

  const placeOrder = () => {
    setPlaced(true);
    setTimeout(() => { clearCart(); nav("/profile"); }, 2500);
  };

  if (placed) return (
    <div className="pt-28 min-h-screen bg-[#FFFDFB] flex items-center justify-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-sm">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "#F0FFF4" }}>
          <Check className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-3xl font-bold text-[#222222] mb-3" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Order Placed!</h2>
        <p className="text-[#777777] text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>Your order has been placed successfully. Redirecting to your profile…</p>
      </motion.div>
    </div>
  );

  if (items.length === 0) return (
    <div className="pt-28 min-h-screen bg-[#FFFDFB] flex items-center justify-center">
      <div className="text-center">
        <p className="text-xl font-bold text-[#222222] mb-4" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Your cart is empty</p>
        <button onClick={() => nav("/products")} className="text-sm text-[#8C3A57] underline" style={{ fontFamily: "'Poppins',sans-serif" }}>Shop Now</button>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1100px] mx-auto px-6">
        <h1 className="text-3xl font-bold text-[#222222] mb-8" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Checkout</h1>
        {/* Step indicators */}
        <div className="flex items-center mb-10">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${i + 1 < step ? "text-white" : i + 1 === step ? "text-white" : "text-[#777777] bg-[#F7F2ED]"}`} style={{ backgroundColor: i + 1 <= step ? ROSE : undefined, fontFamily: "'Poppins',sans-serif" }}>
                  {i + 1 < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span className="text-[10px] mt-1 font-medium" style={{ color: i + 1 === step ? ROSE : "#777777", fontFamily: "'Poppins',sans-serif" }}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className="flex-1 h-px mx-2 transition-colors" style={{ backgroundColor: i + 1 < step ? ROSE : "rgba(0,0,0,0.1)" }} />}
            </React.Fragment>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="bg-white p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-lg text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Delivery Address</h3>
                {[
                  { key:"name", label:"Full Name", type:"text" },
                  { key:"phone", label:"Phone Number", type:"tel" },
                  { key:"pincode", label:"Pincode", type:"text" },
                  { key:"address", label:"Address", type:"text" },
                  { key:"city", label:"City", type:"text" },
                  { key:"state", label:"State", type:"text" },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-[#777777] mb-1 tracking-wide uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>{label}</label>
                    <input type={type} value={(address as any)[key]} onChange={e => setAddress(a => ({ ...a, [key]: e.target.value }))} className="w-full border border-[rgba(0,0,0,0.12)] px-3 py-3 text-sm focus:outline-none focus:border-[#8C3A57]" style={{ fontFamily: "'Poppins',sans-serif" }} />
                  </div>
                ))}
                <button onClick={() => setStep(2)} className="w-full py-4 text-sm font-medium text-white tracking-widest uppercase" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Continue to Delivery</button>
              </div>
            )}
            {step === 2 && (
              <div className="bg-white p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-lg text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Delivery Options</h3>
                {[
                  { id:"standard", label:"Standard Delivery", desc:"3–5 business days", price:"Free" },
                  { id:"express", label:"Express Delivery", desc:"1–2 business days", price:"₹149" },
                ].map(opt => (
                  <label key={opt.id} className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${delivery === opt.id ? "border-[#8C3A57] bg-[#FFF8F5]" : "border-[rgba(0,0,0,0.12)] hover:border-[#8C3A57]"}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="delivery" value={opt.id} checked={delivery === opt.id} onChange={e => setDelivery(e.target.value)} className="accent-[#8C3A57]" />
                      <div>
                        <p className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{opt.label}</p>
                        <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>{opt.desc}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{opt.price}</span>
                  </label>
                ))}
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="px-6 py-3 text-sm font-medium border border-[rgba(0,0,0,0.15)] text-[#222222] hover:bg-[#F7F2ED] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>Back</button>
                  <button onClick={() => setStep(3)} className="flex-1 py-3 text-sm font-medium text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Continue to Payment</button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="bg-white p-6 shadow-sm space-y-5">
                <h3 className="font-bold text-lg text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Payment Options</h3>
                {[
                  { id:"upi", label:"UPI" },
                  { id:"card", label:"Credit / Debit Card" },
                  { id:"netbanking", label:"Net Banking" },
                  { id:"wallet", label:"Wallets (Paytm, PhonePe)" },
                  { id:"cod", label:"Cash on Delivery" },
                ].map(opt => (
                  <label key={opt.id} className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${payment === opt.id ? "border-[#8C3A57] bg-[#FFF8F5]" : "border-[rgba(0,0,0,0.12)] hover:border-[#8C3A57]"}`}>
                    <input type="radio" name="payment" value={opt.id} checked={payment === opt.id} onChange={e => setPayment(e.target.value)} className="accent-[#8C3A57]" />
                    <span className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{opt.label}</span>
                  </label>
                ))}
                {payment === "upi" && (
                  <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" className="w-full border border-[rgba(0,0,0,0.12)] px-3 py-3 text-sm focus:outline-none focus:border-[#8C3A57]" style={{ fontFamily: "'Poppins',sans-serif" }} />
                )}
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="px-6 py-3 text-sm font-medium border border-[rgba(0,0,0,0.15)] text-[#222222] hover:bg-[#F7F2ED]" style={{ fontFamily: "'Poppins',sans-serif" }}>Back</button>
                  <button onClick={() => setStep(4)} className="flex-1 py-3 text-sm font-medium text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Review Order</button>
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="bg-white p-6 shadow-sm space-y-6">
                <h3 className="font-bold text-lg text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Review Your Order</h3>
                <div className="space-y-3">
                  {items.map(item => (
                    <div key={item.product.id} className="flex gap-3">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-18 object-cover bg-[#F7F2ED] aspect-[4/5]" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#222222] line-clamp-1" style={{ fontFamily: "'Poppins',sans-serif" }}>{item.product.name}</p>
                        <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>Qty: {item.quantity} · {item.selectedSize} · {item.selectedColor}</p>
                        <p className="text-sm font-semibold text-[#222222] mt-1" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2 text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>
                  <div className="flex justify-between"><span className="text-[#777777]">Payment</span><span className="font-medium capitalize">{payment}</span></div>
                  <div className="flex justify-between font-bold text-base"><span>Total</span><span style={{ color: ROSE }}>{fmt(grand)}</span></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(3)} className="px-6 py-3 text-sm font-medium border border-[rgba(0,0,0,0.15)] text-[#222222] hover:bg-[#F7F2ED]" style={{ fontFamily: "'Poppins',sans-serif" }}>Back</button>
                  <button onClick={placeOrder} className="flex-1 py-3 text-sm font-medium text-white hover:opacity-90" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Place Order</button>
                </div>
              </div>
            )}
          </div>
          {/* Mini cart summary */}
          <div className="hidden lg:block">
            <div className="bg-white p-5 shadow-sm sticky top-28 space-y-3">
              <h4 className="font-bold text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Order Summary</h4>
              {items.slice(0, 3).map(item => (
                <div key={item.product.id} className="flex gap-2 text-sm">
                  <img src={item.product.images[0]} alt="" className="w-10 h-12 object-cover bg-[#F7F2ED]" />
                  <div>
                    <p className="text-xs text-[#222222] line-clamp-1 font-medium" style={{ fontFamily: "'Poppins',sans-serif" }}>{item.product.name}</p>
                    <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(item.product.price)} × {item.quantity}</p>
                  </div>
                </div>
              ))}
              {items.length > 3 && <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>+{items.length - 3} more items</p>}
              <div className="border-t pt-3 space-y-1.5 text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>
                <div className="flex justify-between"><span className="text-[#777777]">Subtotal</span><span>{fmt(total)}</span></div>
                <div className="flex justify-between"><span className="text-[#777777]">Shipping</span><span>{shipping === 0 ? "Free" : fmt(shipping)}</span></div>
                <div className="flex justify-between"><span className="text-[#777777]">GST</span><span>{fmt(gst)}</span></div>
                <div className="flex justify-between font-bold border-t pt-2"><span>Total</span><span style={{ color: ROSE }}>{fmt(grand)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── WISHLIST PAGE ────────────────────────────────────────────────────────────
function WishlistPage() {
  const nav = useNavigate();
  const { ids, toggle } = useWish();
  const { addToCart } = useCart();
  const wished = PRODUCTS.filter(p => ids.has(p.id));

  if (wished.length === 0) return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB] flex items-center justify-center">
      <div className="text-center max-w-sm">
        <Heart className="w-16 h-16 mx-auto mb-6" style={{ color: GOLD }} />
        <h2 className="text-2xl font-bold text-[#222222] mb-3" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Your Wishlist is Empty</h2>
        <p className="text-[#777777] mb-8 text-sm" style={{ fontFamily: "'Poppins',sans-serif" }}>Save your favourite pieces for later!</p>
        <button onClick={() => nav("/products")} className="px-8 py-3.5 text-sm font-medium text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Explore Collections</button>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1400px] mx-auto px-6">
        <h1 className="text-3xl font-bold text-[#222222] mb-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>My Wishlist</h1>
        <p className="text-sm text-[#777777] mb-8" style={{ fontFamily: "'Poppins',sans-serif" }}>{wished.length} saved items</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {wished.map(p => (
            <div key={p.id} className="group bg-white shadow-sm overflow-hidden">
              <div className="relative aspect-[4/5] bg-[#F7F2ED] overflow-hidden cursor-pointer" onClick={() => nav(`/products/${p.id}`)}>
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={e => { e.stopPropagation(); toggle(p.id); }} className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow">
                  <Heart className="w-4 h-4" style={{ fill: ROSE, color: ROSE }} />
                </button>
              </div>
              <div className="p-3 space-y-2">
                <p className="text-sm font-medium text-[#222222] line-clamp-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>{p.name}</p>
                <p className="text-sm font-bold text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{fmt(p.price)}</p>
                <button onClick={() => { addToCart(p, p.sizes[0], p.colors[0].name); }} className="w-full py-2.5 text-xs font-medium tracking-widest text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SEARCH PAGE ──────────────────────────────────────────────────────────────
function SearchPage() {
  const [sp] = useSearchParams();
  const q = sp.get("q") || "";
  const [query, setQuery] = useState(q);
  const nav = useNavigate();

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const lower = q.toLowerCase();
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower) ||
      p.fabric.toLowerCase().includes(lower) ||
      p.tags.some(t => t.includes(lower))
    );
  }, [q]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) nav(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const trending = ["Banarasi Saree","Bridal Lehenga","Chikankari Suit","Organza Saree","Anarkali"];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="max-w-2xl mx-auto mb-10">
          <form onSubmit={handleSearch} className="flex gap-0 border-b-2 border-[#8C3A57] pb-2">
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for sarees, lehengas, anarkalis..." autoFocus className="flex-1 text-xl bg-transparent text-[#222222] placeholder-[#777777] focus:outline-none" style={{ fontFamily: "'Playfair Display',Georgia,serif" }} />
            <button type="submit"><Search className="w-6 h-6" style={{ color: ROSE }} /></button>
          </form>
          {!q && (
            <div className="mt-6">
              <p className="text-xs text-[#777777] mb-3 tracking-wider uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>Trending Searches</p>
              <div className="flex flex-wrap gap-2">
                {trending.map(t => (
                  <button key={t} onClick={() => nav(`/search?q=${encodeURIComponent(t)}`)} className="text-sm px-4 py-2 bg-[#F7F2ED] text-[#444444] hover:bg-[#8C3A57] hover:text-white transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        {q && (
          <>
            <p className="text-sm text-[#777777] mb-6" style={{ fontFamily: "'Poppins',sans-serif" }}>
              {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;<strong className="text-[#222222]">{q}</strong>&rdquo;
            </p>
            {results.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl font-bold text-[#222222] mb-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>No results found</p>
                <p className="text-sm text-[#777777] mb-8" style={{ fontFamily: "'Poppins',sans-serif" }}>Try different keywords or browse our collections</p>
                <button onClick={() => nav("/products")} className="px-8 py-3 text-sm font-medium text-white" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Browse All</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {results.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage() {
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const [mode, setMode] = useState<"login"|"signup">(sp.get("mode") === "signup" ? "signup" : "login");
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", otp:"" });
  const [step, setStep] = useState<"form"|"otp">("form");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && step === "form") { setStep("otp"); return; }
    nav("/profile");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2" style={{ backgroundColor: "#FFFDFB" }}>
      <div className="hidden lg:block relative">
        <img src={IM.hero2} alt="Sanjoni" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: "linear-gradient(135deg, rgba(140,58,87,0.85) 0%, rgba(200,169,126,0.6) 100%)" }}>
          <h1 className="text-5xl font-bold text-white tracking-[8px] uppercase mb-4" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Sanjoni</h1>
          <p className="text-white/80 text-base" style={{ fontFamily: "'Poppins',sans-serif" }}>Luxury Ethnic Fashion</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <Link to="/" className="block text-center text-2xl font-bold tracking-[6px] uppercase mb-10 lg:hidden" style={{ color: ROSE, fontFamily: "'Playfair Display',Georgia,serif" }}>Sanjoni</Link>
          <div className="flex border-b border-[rgba(0,0,0,0.08)] mb-8">
            {(["login","signup"] as const).map(m => (
              <button key={m} onClick={() => { setMode(m); setStep("form"); }} className={`flex-1 pb-3 text-sm font-medium capitalize tracking-wide border-b-2 transition-colors ${mode === m ? "border-[#8C3A57] text-[#8C3A57]" : "border-transparent text-[#777777] hover:text-[#222222]"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>
          {step === "otp" ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#222222] mb-2" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Verify OTP</h2>
                <p className="text-sm text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>Enter the 6-digit code sent to {form.phone}</p>
              </div>
              <input value={form.otp} onChange={e => setForm(f => ({ ...f, otp: e.target.value.slice(0, 6) }))} placeholder="000000" maxLength={6} className="w-full text-center text-2xl font-bold border-b-2 border-[rgba(0,0,0,0.15)] focus:border-[#8C3A57] outline-none py-3 bg-transparent tracking-[8px]" style={{ fontFamily: "'Poppins',sans-serif" }} />
              <button onClick={() => nav("/profile")} className="w-full py-4 text-sm font-medium text-white tracking-wider" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Verify & Continue</button>
              <button onClick={() => setStep("form")} className="w-full text-sm text-[#777777] hover:text-[#222222] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>← Back</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === "signup" && (
                <div>
                  <label className="block text-xs text-[#777777] mb-1.5 tracking-wide uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>Full Name</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required className="w-full border-b border-[rgba(0,0,0,0.15)] focus:border-[#8C3A57] outline-none py-2 text-sm bg-transparent" style={{ fontFamily: "'Poppins',sans-serif" }} />
                </div>
              )}
              <div>
                <label className="block text-xs text-[#777777] mb-1.5 tracking-wide uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>Email</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required className="w-full border-b border-[rgba(0,0,0,0.15)] focus:border-[#8C3A57] outline-none py-2 text-sm bg-transparent" style={{ fontFamily: "'Poppins',sans-serif" }} />
              </div>
              {mode === "signup" && (
                <div>
                  <label className="block text-xs text-[#777777] mb-1.5 tracking-wide uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>Phone</label>
                  <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required className="w-full border-b border-[rgba(0,0,0,0.15)] focus:border-[#8C3A57] outline-none py-2 text-sm bg-transparent" style={{ fontFamily: "'Poppins',sans-serif" }} />
                </div>
              )}
              <div>
                <label className="block text-xs text-[#777777] mb-1.5 tracking-wide uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>Password</label>
                <input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required className="w-full border-b border-[rgba(0,0,0,0.15)] focus:border-[#8C3A57] outline-none py-2 text-sm bg-transparent" style={{ fontFamily: "'Poppins',sans-serif" }} />
              </div>
              {mode === "login" && (
                <div className="text-right">
                  <button type="button" className="text-xs text-[#8C3A57] hover:underline" style={{ fontFamily: "'Poppins',sans-serif" }}>Forgot Password?</button>
                </div>
              )}
              <button type="submit" className="w-full py-4 text-sm font-medium text-white tracking-widest uppercase hover:opacity-90 transition-opacity" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>
                {mode === "login" ? "Sign In" : "Create Account"}
              </button>
              <div className="relative flex items-center gap-4">
                <div className="flex-1 h-px bg-[rgba(0,0,0,0.1)]" />
                <span className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>OR</span>
                <div className="flex-1 h-px bg-[rgba(0,0,0,0.1)]" />
              </div>
              <button type="button" onClick={() => nav("/profile")} className="w-full py-3.5 text-sm font-medium text-[#222222] border border-[rgba(0,0,0,0.15)] flex items-center justify-center gap-2 hover:bg-[#F7F2ED] transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>
                <span className="text-lg">G</span> Continue with Google
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
const DUMMY_ORDERS = [
  { id:"ORD-20241201", date:"Dec 1, 2024", items:2, total:7498, status:"Delivered" },
  { id:"ORD-20241115", date:"Nov 15, 2024", items:1, total:4599, status:"Processing" },
  { id:"ORD-20241020", date:"Oct 20, 2024", items:3, total:18297, status:"Delivered" },
];

function ProfilePage() {
  const nav = useNavigate();
  const { items: cartItems } = useCart();
  const { ids } = useWish();
  const [tab, setTab] = useState("dashboard");

  const stats = [
    { label:"Orders", value: DUMMY_ORDERS.length, icon: Package },
    { label:"Wishlist", value: ids.size, icon: Heart },
    { label:"Cart Items", value: cartItems.length, icon: ShoppingCart },
    { label:"Rewards", value: "Gold", icon: Tag },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFDFB]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white p-6 shadow-sm mb-4 text-center">
              <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>P</div>
              <p className="font-semibold text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Priya Sharma</p>
              <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>priya@email.com</p>
            </div>
            <div className="bg-white shadow-sm overflow-hidden">
              {[
                { id:"dashboard", label:"Dashboard", icon: Home },
                { id:"orders", label:"My Orders", icon: Package },
                { id:"wishlist", label:"Wishlist", icon: Heart },
                { id:"addresses", label:"Addresses", icon: MapPin },
                { id:"profile", label:"Edit Profile", icon: User },
              ].map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setTab(id)} className={`w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-left border-b border-[rgba(0,0,0,0.04)] last:border-0 transition-colors ${tab === id ? "text-[#8C3A57] bg-[#FFF8F5]" : "text-[#222222] hover:bg-[#F7F2ED]"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
              <button onClick={() => nav("/")} className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-[#777777] hover:text-red-500 transition-colors" style={{ fontFamily: "'Poppins',sans-serif" }}>
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </aside>
          {/* Content */}
          <div className="lg:col-span-3">
            {tab === "dashboard" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#222222]" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Welcome back, Priya!</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="bg-white p-5 shadow-sm text-center">
                      <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: GOLD }} />
                      <p className="text-2xl font-bold text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{value}</p>
                      <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>{label}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white p-5 shadow-sm">
                  <h3 className="font-bold text-[#222222] mb-4" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Recent Orders</h3>
                  {DUMMY_ORDERS.slice(0, 2).map(o => (
                    <div key={o.id} className="flex items-center justify-between py-3 border-b border-[rgba(0,0,0,0.06)] last:border-0">
                      <div>
                        <p className="text-sm font-medium text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{o.id}</p>
                        <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>{o.date} · {o.items} item{o.items > 1 ? "s" : ""}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold" style={{ fontFamily: "'Poppins',sans-serif", color: ROSE }}>{fmt(o.total)}</p>
                        <span className={`text-[10px] px-2 py-0.5 font-medium ${o.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>{o.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === "orders" && (
              <div>
                <h2 className="text-2xl font-bold text-[#222222] mb-6" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>My Orders</h2>
                <div className="space-y-4">
                  {DUMMY_ORDERS.map(o => (
                    <div key={o.id} className="bg-white p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold text-sm text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }}>{o.id}</p>
                          <p className="text-xs text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>Placed on {o.date}</p>
                        </div>
                        <span className={`text-xs px-3 py-1 font-medium ${o.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`} style={{ fontFamily: "'Poppins',sans-serif" }}>{o.status}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm border-t pt-3" style={{ fontFamily: "'Poppins',sans-serif" }}>
                        <span className="text-[#777777]">{o.items} item{o.items > 1 ? "s" : ""}</span>
                        <span className="font-bold" style={{ color: ROSE }}>{fmt(o.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === "wishlist" && (
              <div>
                <h2 className="text-2xl font-bold text-[#222222] mb-6" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>My Wishlist</h2>
                {ids.size === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-12 h-12 mx-auto mb-4" style={{ color: GOLD }} />
                    <p className="text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>No items in wishlist</p>
                    <button onClick={() => nav("/products")} className="mt-4 text-sm text-[#8C3A57] underline" style={{ fontFamily: "'Poppins',sans-serif" }}>Browse collections</button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {PRODUCTS.filter(p => ids.has(p.id)).map(p => <ProductCard key={p.id} product={p} />)}
                  </div>
                )}
              </div>
            )}
            {tab === "addresses" && (
              <div>
                <h2 className="text-2xl font-bold text-[#222222] mb-6" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Saved Addresses</h2>
                <div className="bg-white p-5 shadow-sm border-l-4" style={{ borderColor: ROSE }}>
                  <p className="text-xs font-medium tracking-wide uppercase mb-2" style={{ color: ROSE, fontFamily: "'Poppins',sans-serif" }}>Default</p>
                  <p className="text-sm text-[#222222] font-medium" style={{ fontFamily: "'Poppins',sans-serif" }}>Priya Sharma</p>
                  <p className="text-sm text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>123, Rose Garden Colony, Vaishali Nagar, Jaipur, Rajasthan 302021</p>
                  <p className="text-sm text-[#777777]" style={{ fontFamily: "'Poppins',sans-serif" }}>+91 98765 43210</p>
                </div>
              </div>
            )}
            {tab === "profile" && (
              <div>
                <h2 className="text-2xl font-bold text-[#222222] mb-6" style={{ fontFamily: "'Playfair Display',Georgia,serif" }}>Edit Profile</h2>
                <div className="bg-white p-6 shadow-sm space-y-5">
                  {[
                    { label:"Full Name", value:"Priya Sharma" },
                    { label:"Email", value:"priya@email.com" },
                    { label:"Phone", value:"+91 98765 43210" },
                    { label:"Date of Birth", value:"January 15, 1990" },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <label className="block text-xs text-[#777777] mb-1.5 tracking-wide uppercase" style={{ fontFamily: "'Poppins',sans-serif" }}>{label}</label>
                      <input defaultValue={value} className="w-full border-b border-[rgba(0,0,0,0.12)] focus:border-[#8C3A57] outline-none py-2 text-sm bg-transparent text-[#222222]" style={{ fontFamily: "'Poppins',sans-serif" }} />
                    </div>
                  ))}
                  <button className="px-8 py-3 text-sm font-medium text-white hover:opacity-90" style={{ backgroundColor: ROSE, fontFamily: "'Poppins',sans-serif" }}>Save Changes</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LAYOUT ───────────────────────────────────────────────────────────────────
function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <>
      <style>{`
        *{font-family:'Poppins',sans-serif}
        h1,h2,h3,.font-serif{font-family:'Playfair Display',Georgia,serif}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:rgba(140,58,87,0.3);border-radius:2px}
        ::-webkit-scrollbar-track{background:transparent}
        .line-clamp-1{overflow:hidden;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical}
        .line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
        details summary::-webkit-details-marker{display:none}
      `}</style>
      <AppProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Layout><HomePage /></Layout>} />
            <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
            <Route path="/products/:id" element={<Layout><ProductPage /></Layout>} />
            <Route path="/cart" element={<Layout><CartPage /></Layout>} />
            <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
            <Route path="/wishlist" element={<Layout><WishlistPage /></Layout>} />
            <Route path="/search" element={<Layout><SearchPage /></Layout>} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
          </Routes>
        </Router>
      </AppProvider>
    </>
  );
}
