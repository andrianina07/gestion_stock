import { useState, useMemo } from "react";
import {
  LayoutDashboard, Package, ArrowUpDown, Plus, Search,
  ChevronLeft, ChevronRight, Bell, LogOut, TrendingUp, TrendingDown,
  AlertTriangle, Boxes, Edit2, Trash2, X, Check, ArrowUp, ArrowDown,
  ChevronDown, Menu, Users, ShoppingCart, Truck, Eye, Phone, Mail,
  MapPin, Calendar, DollarSign, Clock, CheckCircle, XCircle
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════════════

const CATEGORIES = ["Électronique", "Mobilier", "Papeterie", "Informatique", "Autre"];

const INITIAL_PRODUCTS = [
  { id: 1, name: 'MacBook Pro 14"', sku: "COMP-001", category: "Informatique", price: 2499, stock: 12, minStock: 5, supplier: "Apple Inc.", lastUpdated: "2026-04-18" },
  { id: 2, name: 'Écran Dell 27"', sku: "COMP-002", category: "Informatique", price: 349, stock: 3, minStock: 5, supplier: "Dell Technologies", lastUpdated: "2026-04-17" },
  { id: 3, name: "Chaise ergonomique", sku: "FURN-001", category: "Mobilier", price: 599, stock: 8, minStock: 3, supplier: "Herman Miller", lastUpdated: "2026-04-15" },
  { id: 4, name: "Bureau réglable", sku: "FURN-002", category: "Mobilier", price: 899, stock: 2, minStock: 3, supplier: "Flexispot", lastUpdated: "2026-04-14" },
  { id: 5, name: "Casque Sony WH-1000XM5", sku: "ELEC-001", category: "Électronique", price: 379, stock: 15, minStock: 5, supplier: "Sony", lastUpdated: "2026-04-19" },
  { id: 6, name: "Clavier mécanique", sku: "COMP-003", category: "Informatique", price: 149, stock: 22, minStock: 10, supplier: "Keychron", lastUpdated: "2026-04-16" },
  { id: 7, name: "Souris Logitech MX", sku: "COMP-004", category: "Informatique", price: 99, stock: 4, minStock: 8, supplier: "Logitech", lastUpdated: "2026-04-18" },
  { id: 8, name: "Webcam 4K", sku: "ELEC-002", category: "Électronique", price: 199, stock: 7, minStock: 5, supplier: "Logitech", lastUpdated: "2026-04-12" },
  { id: 9, name: "Ramette papier A4", sku: "PAPE-001", category: "Papeterie", price: 12, stock: 150, minStock: 50, supplier: "Clairefontaine", lastUpdated: "2026-04-10" },
  { id: 10, name: "Stylos Pilot G2 (lot 10)", sku: "PAPE-002", category: "Papeterie", price: 18, stock: 45, minStock: 20, supplier: "Pilot", lastUpdated: "2026-04-11" },
  { id: 11, name: "Switch TP-Link 24 ports", sku: "ELEC-003", category: "Électronique", price: 189, stock: 1, minStock: 3, supplier: "TP-Link", lastUpdated: "2026-04-09" },
  { id: 12, name: "Disque SSD 1To", sku: "COMP-005", category: "Informatique", price: 89, stock: 18, minStock: 10, supplier: "Samsung", lastUpdated: "2026-04-20" },
];

const INITIAL_MOVEMENTS = [
  { id: 1, productId: 1, productName: 'MacBook Pro 14"', type: "entrée", quantity: 5, reason: "Réapprovisionnement", date: "2026-04-18", user: "Marie D." },
  { id: 2, productId: 2, productName: 'Écran Dell 27"', type: "sortie", quantity: 2, reason: "Vente client", date: "2026-04-17", user: "Lucas M." },
  { id: 3, productId: 5, productName: "Casque Sony WH-1000XM5", type: "entrée", quantity: 10, reason: "Réapprovisionnement", date: "2026-04-19", user: "Marie D." },
  { id: 4, productId: 7, productName: "Souris Logitech MX", type: "sortie", quantity: 3, reason: "Usage interne", date: "2026-04-18", user: "Paul R." },
  { id: 5, productId: 9, productName: "Ramette papier A4", type: "entrée", quantity: 100, reason: "Commande mensuelle", date: "2026-04-10", user: "Sophie L." },
  { id: 6, productId: 11, productName: "Switch TP-Link 24 ports", type: "sortie", quantity: 2, reason: "Installation réseau", date: "2026-04-09", user: "Lucas M." },
  { id: 7, productId: 12, productName: "Disque SSD 1To", type: "entrée", quantity: 20, reason: "Réapprovisionnement", date: "2026-04-20", user: "Marie D." },
  { id: 8, productId: 6, productName: "Clavier mécanique", type: "sortie", quantity: 4, reason: "Vente client", date: "2026-04-16", user: "Paul R." },
];

const INITIAL_CLIENTS = [
  { id: 1, name: "Acme Corporation", contact: "Jean Dupont", email: "jean.dupont@acme.fr", phone: "+33 1 42 56 78 90", address: "12 rue de la Paix, 75001 Paris", type: "Entreprise", since: "2024-01-15" },
  { id: 2, name: "Tech Solutions SAS", contact: "Sophie Martin", email: "s.martin@techsol.fr", phone: "+33 4 91 23 45 67", address: "8 avenue du Prado, 13008 Marseille", type: "Entreprise", since: "2024-03-02" },
  { id: 3, name: "Marie Leblanc", contact: "Marie Leblanc", email: "marie.leblanc@gmail.com", phone: "+33 6 78 90 12 34", address: "5 rue Carnot, 69002 Lyon", type: "Particulier", since: "2024-06-10" },
  { id: 4, name: "StartupXY", contact: "Thomas Bernard", email: "thomas@startupxy.io", phone: "+33 1 87 65 43 21", address: "42 boulevard Voltaire, 75011 Paris", type: "Entreprise", since: "2025-01-20" },
  { id: 5, name: "École Centrale", contact: "Isabelle Fontaine", email: "i.fontaine@centrale.edu", phone: "+33 3 88 12 34 56", address: "1 rue Marguerite Perey, 67000 Strasbourg", type: "Institution", since: "2023-09-01" },
  { id: 6, name: "Pierre Moreau", contact: "Pierre Moreau", email: "pierre.moreau@outlook.fr", phone: "+33 6 12 34 56 78", address: "17 allée des Roses, 44000 Nantes", type: "Particulier", since: "2025-03-15" },
  { id: 7, name: "Innovate Labs", contact: "Céline Rousseau", email: "c.rousseau@innolabs.fr", phone: "+33 5 56 78 90 12", address: "30 cours d'Albret, 33000 Bordeaux", type: "Entreprise", since: "2024-11-08" },
  { id: 8, name: "Cabinet Durand", contact: "Alexis Durand", email: "alexis.durand@cabinet.fr", phone: "+33 4 72 11 22 33", address: "9 place Bellecour, 69002 Lyon", type: "Institution", since: "2024-07-22" },
];

const INITIAL_ORDERS = [
  { id: "CMD-2026-001", clientId: 1, date: "2026-04-20", status: "livrée", items: [{ productId: 1, name: 'MacBook Pro 14"', qty: 2, price: 2499 }, { productId: 6, name: "Clavier mécanique", qty: 2, price: 149 }], notes: "Livraison urgente demandée" },
  { id: "CMD-2026-002", clientId: 2, date: "2026-04-19", status: "validée", items: [{ productId: 5, name: "Casque Sony WH-1000XM5", qty: 5, price: 379 }, { productId: 7, name: "Souris Logitech MX", qty: 5, price: 99 }], notes: "" },
  { id: "CMD-2026-003", clientId: 3, date: "2026-04-18", status: "en attente", items: [{ productId: 3, name: "Chaise ergonomique", qty: 1, price: 599 }], notes: "Couleur noire de préférence" },
  { id: "CMD-2026-004", clientId: 4, date: "2026-04-17", status: "annulée", items: [{ productId: 12, name: "Disque SSD 1To", qty: 10, price: 89 }], notes: "Annulé suite changement budget" },
  { id: "CMD-2026-005", clientId: 5, date: "2026-04-16", status: "livrée", items: [{ productId: 9, name: "Ramette papier A4", qty: 50, price: 12 }, { productId: 10, name: "Stylos Pilot G2 (lot 10)", qty: 20, price: 18 }], notes: "" },
  { id: "CMD-2026-006", clientId: 7, date: "2026-04-15", status: "validée", items: [{ productId: 2, name: 'Écran Dell 27"', qty: 3, price: 349 }, { productId: 1, name: 'MacBook Pro 14"', qty: 3, price: 2499 }], notes: "Facturer au nom de la société" },
  { id: "CMD-2026-007", clientId: 6, date: "2026-04-14", status: "en attente", items: [{ productId: 8, name: "Webcam 4K", qty: 1, price: 199 }], notes: "" },
  { id: "CMD-2026-008", clientId: 8, date: "2026-04-12", status: "livrée", items: [{ productId: 11, name: "Switch TP-Link 24 ports", qty: 2, price: 189 }, { productId: 12, name: "Disque SSD 1To", qty: 5, price: 89 }], notes: "Livré en mains propres" },
  { id: "CMD-2026-009", clientId: 2, date: "2026-04-10", status: "livrée", items: [{ productId: 6, name: "Clavier mécanique", qty: 8, price: 149 }], notes: "" },
  { id: "CMD-2026-010", clientId: 1, date: "2026-04-08", status: "validée", items: [{ productId: 4, name: "Bureau réglable", qty: 4, price: 899 }, { productId: 3, name: "Chaise ergonomique", qty: 4, price: 599 }], notes: "Nouveau bureau — installation souhaitée" },
];

const INITIAL_DELIVERIES = [
  { id: "LIV-2026-001", orderId: "CMD-2026-001", clientId: 1, address: "12 rue de la Paix, 75001 Paris", carrier: "Chronopost", trackingNo: "CP847362910FR", status: "livrée", scheduledDate: "2026-04-21", deliveredDate: "2026-04-21", notes: "" },
  { id: "LIV-2026-002", orderId: "CMD-2026-002", clientId: 2, address: "8 avenue du Prado, 13008 Marseille", carrier: "DHL Express", trackingNo: "DHL5549801234", status: "en cours", scheduledDate: "2026-04-23", deliveredDate: null, notes: "Sonnette rez-de-chaussée" },
  { id: "LIV-2026-003", orderId: "CMD-2026-005", clientId: 5, address: "1 rue Marguerite Perey, 67000 Strasbourg", carrier: "La Poste", trackingNo: "1A234567890FR", status: "livrée", scheduledDate: "2026-04-17", deliveredDate: "2026-04-17", notes: "" },
  { id: "LIV-2026-004", orderId: "CMD-2026-006", clientId: 7, address: "30 cours d'Albret, 33000 Bordeaux", carrier: "UPS", trackingNo: "1Z999AA1012345678", status: "en cours", scheduledDate: "2026-04-24", deliveredDate: null, notes: "Contacter avant livraison" },
  { id: "LIV-2026-005", orderId: "CMD-2026-008", clientId: 8, address: "9 place Bellecour, 69002 Lyon", carrier: "Colissimo", trackingNo: "6A098765432FR", status: "livrée", scheduledDate: "2026-04-13", deliveredDate: "2026-04-13", notes: "" },
  { id: "LIV-2026-006", orderId: "CMD-2026-009", clientId: 2, address: "8 avenue du Prado, 13008 Marseille", carrier: "Chronopost", trackingNo: "CP991122334FR", status: "livrée", scheduledDate: "2026-04-11", deliveredDate: "2026-04-12", notes: "" },
  { id: "LIV-2026-007", orderId: "CMD-2026-010", clientId: 1, address: "12 rue de la Paix, 75001 Paris", carrier: "DHL Express", trackingNo: "DHL6677889900", status: "en cours", scheduledDate: "2026-04-25", deliveredDate: null, notes: "Livraison étage, prévoir manutention" },
];

// ═══════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════

const fmt = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const orderTotal = (o) => o.items.reduce((s, i) => s + i.qty * i.price, 0);
const initials = (name) => (name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
const avatarBg = (name) => {
  const palette = ["bg-indigo-500","bg-violet-500","bg-teal-500","bg-rose-500","bg-amber-500","bg-sky-500","bg-emerald-500","bg-fuchsia-500"];
  return palette[(name || " ").charCodeAt(0) % palette.length];
};

const categoryColors = { "Électronique":"bg-violet-100 text-violet-700","Mobilier":"bg-amber-100 text-amber-700","Papeterie":"bg-emerald-100 text-emerald-700","Informatique":"bg-sky-100 text-sky-700","Autre":"bg-gray-100 text-gray-600" };
const clientTypeColors = { "Entreprise":"bg-indigo-100 text-indigo-700","Particulier":"bg-teal-100 text-teal-700","Institution":"bg-purple-100 text-purple-700" };
const orderStatusCfg = {
  "en attente": { label:"En attente", cls:"bg-amber-100 text-amber-700", dot:"bg-amber-400", Icon:Clock },
  "validée":    { label:"Validée",    cls:"bg-blue-100 text-blue-700",   dot:"bg-blue-400",  Icon:CheckCircle },
  "livrée":     { label:"Livrée",     cls:"bg-emerald-100 text-emerald-700", dot:"bg-emerald-400", Icon:Check },
  "annulée":    { label:"Annulée",    cls:"bg-red-100 text-red-700",     dot:"bg-red-400",   Icon:XCircle },
};
const deliveryStatusCfg = {
  "en cours": { label:"En cours", cls:"bg-sky-100 text-sky-700",         dot:"bg-sky-400" },
  "livrée":   { label:"Livrée",   cls:"bg-emerald-100 text-emerald-700", dot:"bg-emerald-400" },
  "annulée":  { label:"Annulée",  cls:"bg-red-100 text-red-700",         dot:"bg-red-400" },
};
const stockStatus = (p) => {
  if (p.stock === 0) return { label:"Rupture", cls:"bg-red-100 text-red-700" };
  if (p.stock < p.minStock) return { label:"Critique", cls:"bg-orange-100 text-orange-700" };
  if (p.stock < p.minStock * 2) return { label:"Bas", cls:"bg-yellow-100 text-yellow-700" };
  return { label:"Normal", cls:"bg-emerald-100 text-emerald-700" };
};

// ═══════════════════════════════════════════════════════════════════════
// UI ATOMS
// ═══════════════════════════════════════════════════════════════════════

const inputCls = "w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all";
const selectCls = inputCls + " bg-white cursor-pointer";

function Badge({ children, className="" }) {
  return <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>{children}</span>;
}
function StatusDot({ dot }) { return <span className={`w-1.5 h-1.5 rounded-full inline-block ${dot}`} />; }

function OrderBadge({ status }) {
  const c = orderStatusCfg[status]; if (!c) return null;
  return <Badge className={c.cls}><StatusDot dot={c.dot} />{c.label}</Badge>;
}
function DeliveryBadge({ status }) {
  const c = deliveryStatusCfg[status]; if (!c) return null;
  return <Badge className={c.cls}>Icon<StatusDot dot={c.dot} />{c.label}</Badge>;
}

function Avatar({ name, size="sm" }) {
  const sz = size === "lg" ? "w-12 h-12 text-sm" : "w-8 h-8 text-xs";
  return <div className={`${sz} rounded-full ${avatarBg(name)} flex items-center justify-center text-white font-semibold flex-shrink-0`}>{initials(name)}</div>;
}

function StatCard({ icon:Icon, label, value, sub, color, trend }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start gap-4 hover:shadow-md transition-shadow duration-200">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}><Icon size={20}/></div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
        {sub && <p className={`text-xs mt-1 flex items-center gap-1 ${trend==="up"?"text-emerald-600":trend==="down"?"text-red-500":"text-gray-400"}`}>{trend==="up"&&<TrendingUp size={11}/>}{trend==="down"&&<TrendingDown size={11}/>}{sub}</p>}
      </div>
    </div>
  );
}

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div><h1 className="text-xl font-semibold text-gray-900">{title}</h1>{subtitle&&<p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}</div>
      {action}
    </div>
  );
}

function PrimaryBtn({ onClick, children, small }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 ${small?"px-3 py-2 text-xs":"px-4 py-2.5 text-sm"} bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-sm shadow-indigo-200`}>{children}</button>
  );
}

function FormField({ label, required, children }) {
  return <div><label className="block text-sm font-medium text-gray-700 mb-1.5">{label}{required&&<span className="text-red-400 ml-0.5">*</span>}</label>{children}</div>;
}

function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${wide?"max-w-2xl":"max-w-lg"} max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"><X size={16}/></button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

function Pagination({ page, pages, setPage }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
      <p className="text-xs text-gray-400">Page {page} sur {pages}</p>
      <div className="flex items-center gap-1">
        <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-30 transition-colors"><ChevronLeft size={15}/></button>
        {Array.from({length:Math.min(pages,5)},(_,i)=>i+1).map(n=>(
          <button key={n} onClick={()=>setPage(n)} className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${page===n?"bg-indigo-600 text-white":"text-gray-500 hover:bg-gray-100"}`}>{n}</button>
        ))}
        <button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-30 transition-colors"><ChevronRight size={15}/></button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// ORDER DETAIL MODAL
// ═══════════════════════════════════════════════════════════════════════

function OrderDetailModal({ order, clients, onClose }) {
  if (!order) return null;
  const client = clients.find(c=>c.id===order.clientId);
  const total = orderTotal(order);
  return (
    <Modal title={`Commande ${order.id}`} onClose={onClose} wide>
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Client</p>
            <div className="flex items-center gap-3">
              <Avatar name={client?.name||"?"} />
              <div><p className="text-sm font-semibold text-gray-900">{client?.name}</p><p className="text-xs text-gray-400">{client?.email}</p></div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Détails</p>
            <div className="space-y-1.5">
              <div className="flex justify-between"><span className="text-xs text-gray-500">Date</span><span className="text-xs font-medium text-gray-800">{order.date}</span></div>
              <div className="flex justify-between items-center"><span className="text-xs text-gray-500">Statut</span><OrderBadge status={order.status}/></div>
              <div className="flex justify-between"><span className="text-xs text-gray-500">Total</span><span className="text-sm font-bold text-indigo-700">{fmt(total)}</span></div>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Articles</p>
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>{["Produit","Qté","P.U.","Total"].map(h=><th key={h} className={`px-4 py-2.5 text-xs font-medium text-gray-500 ${h==="Produit"?"text-left":"text-right"}`}>{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {order.items.map((item,i)=>(
                  <tr key={i} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-gray-800">{item.name}</td>
                    <td className="px-4 py-3 text-right text-gray-600">{item.qty}</td>
                    <td className="px-4 py-3 text-right text-gray-600">{fmt(item.price)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">{fmt(item.qty*item.price)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 border-t border-gray-100">
                <tr><td colSpan={3} className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Total TTC</td><td className="px-4 py-3 text-right text-base font-bold text-indigo-700">{fmt(total)}</td></tr>
              </tfoot>
            </table>
          </div>
        </div>
        {order.notes&&<div className="bg-amber-50 border border-amber-100 rounded-xl p-3"><p className="text-xs font-semibold text-amber-700 mb-1">Note</p><p className="text-sm text-amber-800">{order.notes}</p></div>}
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// CLIENT DETAIL PANEL (slide-over)
// ═══════════════════════════════════════════════════════════════════════

function ClientDetailPanel({ client, orders, onClose, onSelectOrder }) {
  const clientOrders = orders.filter(o=>o.clientId===client.id).sort((a,b)=>b.id.localeCompare(a.id));
  const totalSpent = clientOrders.filter(o=>o.status!=="annulée").reduce((s,o)=>s+orderTotal(o),0);
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative bg-white w-full max-w-sm h-full flex flex-col shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h3 className="text-base font-semibold text-gray-900">Fiche client</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100"><X size={16}/></button>
        </div>
        <div className="p-5 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Avatar name={client.name} size="lg"/>
            <div><p className="text-base font-semibold text-gray-900">{client.name}</p><Badge className={clientTypeColors[client.type]||"bg-gray-100 text-gray-600"}>{client.type}</Badge></div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600"><Mail size={13} className="text-gray-400"/>{client.email}</div>
            <div className="flex items-center gap-2 text-sm text-gray-600"><Phone size={13} className="text-gray-400"/>{client.phone}</div>
            <div className="flex items-center gap-2 text-sm text-gray-600"><MapPin size={13} className="text-gray-400"/>{client.address}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 p-5 border-b border-gray-100">
          <div className="bg-indigo-50 rounded-xl p-3 text-center"><p className="text-xl font-semibold text-indigo-700">{clientOrders.length}</p><p className="text-xs text-indigo-500 mt-0.5">Commandes</p></div>
          <div className="bg-emerald-50 rounded-xl p-3 text-center"><p className="text-sm font-semibold text-emerald-700">{fmt(totalSpent)}</p><p className="text-xs text-emerald-500 mt-0.5">Dépensé</p></div>
        </div>
        <div className="flex-1 p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Historique</p>
          {clientOrders.length===0 ? <p className="text-sm text-gray-400 text-center py-8">Aucune commande</p> : (
            <div className="space-y-2">
              {clientOrders.map(o=>(
                <button key={o.id} onClick={()=>onSelectOrder(o)} className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/40 transition-all text-left group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2"><span className="text-xs font-mono font-semibold text-gray-700">{o.id}</span><OrderBadge status={o.status}/></div>
                    <p className="text-xs text-gray-400 mt-0.5">{o.date} · {o.items.length} article{o.items.length>1?"s":""}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{fmt(orderTotal(o))}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// PRODUCT MODAL
// ═══════════════════════════════════════════════════════════════════════

function ProductModal({ product, onSave, onClose }) {
  const blank = { name:"",sku:"",category:"Informatique",price:"",stock:"",minStock:"",supplier:"" };
  const [form,setForm] = useState(product||blank);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = () => {
    if (!form.name||!form.sku||!form.price||!form.stock) return;
    onSave({...form,id:product?.id||Date.now(),price:parseFloat(form.price),stock:parseInt(form.stock),minStock:parseInt(form.minStock)||0,lastUpdated:new Date().toISOString().split("T")[0]});
    onClose();
  };
  return (
    <Modal title={product?"Modifier le produit":"Ajouter un produit"} onClose={onClose}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2"><FormField label="Nom" required><input className={inputCls} value={form.name} onChange={e=>set("name",e.target.value)} placeholder='MacBook Pro 14"'/></FormField></div>
          <FormField label="SKU" required><input className={inputCls} value={form.sku} onChange={e=>set("sku",e.target.value)} placeholder="COMP-001"/></FormField>
          <FormField label="Catégorie"><select className={selectCls} value={form.category} onChange={e=>set("category",e.target.value)}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></FormField>
          <FormField label="Prix (€)" required><input className={inputCls} type="number" min="0" value={form.price} onChange={e=>set("price",e.target.value)} placeholder="0.00"/></FormField>
          <FormField label="Fournisseur"><input className={inputCls} value={form.supplier} onChange={e=>set("supplier",e.target.value)} placeholder="Fournisseur"/></FormField>
          <FormField label="Stock actuel" required><input className={inputCls} type="number" min="0" value={form.stock} onChange={e=>set("stock",e.target.value)} placeholder="0"/></FormField>
          <FormField label="Stock minimum"><input className={inputCls} type="number" min="0" value={form.minStock} onChange={e=>set("minStock",e.target.value)} placeholder="0"/></FormField>
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Annuler</button>
          <button onClick={submit} className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all">{product?"Enregistrer":"Ajouter"}</button>
        </div>
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MOVEMENT MODAL
// ═══════════════════════════════════════════════════════════════════════

function MovementModal({ products, onSave, onClose }) {
  const [form,setForm] = useState({productId:products[0]?.id,type:"entrée",quantity:"",reason:""});
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = () => {
    if (!form.quantity||!form.reason) return;
    const p = products.find(x=>x.id===parseInt(form.productId));
    onSave({id:Date.now(),productId:parseInt(form.productId),productName:p?.name||"",type:form.type,quantity:parseInt(form.quantity),reason:form.reason,date:new Date().toISOString().split("T")[0],user:"Marie D."});
    onClose();
  };
  return (
    <Modal title="Enregistrer un mouvement" onClose={onClose}>
      <div className="space-y-4">
        <FormField label="Produit" required><select className={selectCls} value={form.productId} onChange={e=>set("productId",e.target.value)}>{products.map(p=><option key={p.id} value={p.id}>{p.name} (stock: {p.stock})</option>)}</select></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Type">
            <div className="flex gap-2">
              {["entrée","sortie"].map(t=>(
                <button key={t} onClick={()=>set("type",t)} className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all ${form.type===t?t==="entrée"?"bg-emerald-50 border-emerald-300 text-emerald-700":"bg-red-50 border-red-300 text-red-700":"border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
                  {t==="entrée"?"↑ Entrée":"↓ Sortie"}
                </button>
              ))}
            </div>
          </FormField>
          <FormField label="Quantité" required><input className={inputCls} type="number" min="1" value={form.quantity} onChange={e=>set("quantity",e.target.value)} placeholder="0"/></FormField>
        </div>
        <FormField label="Motif" required><input className={inputCls} value={form.reason} onChange={e=>set("reason",e.target.value)} placeholder="Ex: Réapprovisionnement..."/></FormField>
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Annuler</button>
          <button onClick={submit} className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all">Enregistrer</button>
        </div>
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// CLIENT MODAL
// ═══════════════════════════════════════════════════════════════════════

function ClientModal({ client, onSave, onClose }) {
  const blank = { name:"",contact:"",email:"",phone:"",address:"",type:"Entreprise" };
  const [form,setForm] = useState(client||blank);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = () => {
    if (!form.name||!form.email) return;
    onSave({...form,id:client?.id||Date.now(),since:client?.since||new Date().toISOString().split("T")[0]});
    onClose();
  };
  return (
    <Modal title={client?"Modifier le client":"Ajouter un client"} onClose={onClose}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2"><FormField label="Nom / Société" required><input className={inputCls} value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Acme Corporation"/></FormField></div>
          <FormField label="Contact"><input className={inputCls} value={form.contact} onChange={e=>set("contact",e.target.value)} placeholder="Jean Dupont"/></FormField>
          <FormField label="Type"><select className={selectCls} value={form.type} onChange={e=>set("type",e.target.value)}>{["Entreprise","Particulier","Institution"].map(t=><option key={t}>{t}</option>)}</select></FormField>
          <FormField label="Email" required><input className={inputCls} type="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="contact@example.fr"/></FormField>
          <FormField label="Téléphone"><input className={inputCls} value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+33 1 23 45 67 89"/></FormField>
          <div className="col-span-2"><FormField label="Adresse"><input className={inputCls} value={form.address} onChange={e=>set("address",e.target.value)} placeholder="12 rue de la Paix, 75001 Paris"/></FormField></div>
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Annuler</button>
          <button onClick={submit} className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all">{client?"Enregistrer":"Ajouter"}</button>
        </div>
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════

function Dashboard({ products, movements, orders, clients, deliveries, onNavigate }) {
  const lowStock = products.filter(p=>p.stock<p.minStock).length;
  const totalRevenue = orders.filter(o=>o.status!=="annulée").reduce((s,o)=>s+orderTotal(o),0);
  const pendingOrders = orders.filter(o=>o.status==="en attente").length;
  const ongoingDeliveries = deliveries.filter(d=>d.status==="en cours").length;
  const recentOrders = [...orders].sort((a,b)=>b.id.localeCompare(a.id)).slice(0,5);
  const activeDeliveries = deliveries.filter(d=>d.status==="en cours");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Tableau de bord</h1>
        <p className="text-sm text-gray-500 mt-0.5">{new Date().toLocaleDateString("fr-FR",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Boxes} label="Produits" value={products.length} sub="références actives" color="bg-indigo-100 text-indigo-600"/>
        <StatCard icon={Users} label="Clients" value={clients.length} sub="comptes" color="bg-teal-100 text-teal-600"/>
        <StatCard icon={ShoppingCart} label="En attente" value={pendingOrders} sub="commandes" color={pendingOrders>0?"bg-amber-100 text-amber-600":"bg-gray-100 text-gray-400"}/>
        <StatCard icon={Truck} label="En livraison" value={ongoingDeliveries} sub="en transit" color="bg-sky-100 text-sky-600"/>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-5 text-white flex items-center justify-between">
          <div>
            <p className="text-indigo-200 text-sm font-medium mb-1">Chiffre d'affaires total</p>
            <p className="text-3xl font-semibold">{fmt(totalRevenue)}</p>
            <p className="text-indigo-200 text-xs mt-2 flex items-center gap-1"><TrendingUp size={11}/>{orders.filter(o=>o.status!=="annulée").length} commandes honorées</p>
          </div>
          <DollarSign size={48} className="text-indigo-400/40 flex-shrink-0"/>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Santé du stock</p>
          <div className="space-y-2.5">
            {[
              {label:"Normal",val:products.filter(p=>p.stock>=p.minStock*2).length,color:"bg-emerald-400"},
              {label:"Bas",val:products.filter(p=>p.stock>=p.minStock&&p.stock<p.minStock*2).length,color:"bg-yellow-400"},
              {label:"Critique",val:products.filter(p=>p.stock>0&&p.stock<p.minStock).length,color:"bg-orange-400"},
              {label:"Rupture",val:products.filter(p=>p.stock===0).length,color:"bg-red-400"},
            ].map(s=>(
              <div key={s.label} className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${s.color} flex-shrink-0`}/>
                <span className="text-sm text-gray-500 flex-1">{s.label}</span>
                <span className="text-sm font-semibold text-gray-800">{s.val}</span>
                <div className="w-16 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div className={`h-full ${s.color} rounded-full`} style={{width:`${(s.val/products.length)*100}%`}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h2 className="text-sm font-semibold text-gray-800">Dernières commandes</h2>
            <button onClick={()=>onNavigate("orders")} className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Voir tout →</button>
          </div>
          <div className="divide-y divide-gray-50">
            {recentOrders.map(o=>{
              const client = clients.find(c=>c.id===o.clientId);
              return (
                <div key={o.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/50 transition-colors">
                  <Avatar name={client?.name||"?"}/>
                  <div className="flex-1 min-w-0"><p className="text-sm font-mono font-semibold text-gray-700">{o.id}</p><p className="text-xs text-gray-400 truncate">{client?.name}</p></div>
                  <div className="text-right space-y-1"><OrderBadge status={o.status}/><p className="text-xs font-semibold text-gray-700">{fmt(orderTotal(o))}</p></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h2 className="text-sm font-semibold text-gray-800 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"/>Livraisons actives</h2>
            <button onClick={()=>onNavigate("deliveries")} className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">Voir tout →</button>
          </div>
          {activeDeliveries.length===0 ? (
            <div className="py-12 text-center"><Truck size={24} className="mx-auto mb-2 text-gray-200"/><p className="text-sm text-gray-400">Aucune livraison en cours</p></div>
          ) : (
            <div className="divide-y divide-gray-50">
              {activeDeliveries.map(d=>{
                const client = clients.find(c=>c.id===d.clientId);
                return (
                  <div key={d.id} className="px-5 py-3.5 hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-semibold text-gray-700">{d.id}</span>
                      <DeliveryBadge status={d.status}/>
                    </div>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><Users size={10} className="text-gray-300"/>{client?.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1"><MapPin size={10}/>{d.address}</p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1"><Calendar size={10}/>Prévu le {d.scheduledDate} · {d.carrier}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// PRODUCTS VIEW
// ═══════════════════════════════════════════════════════════════════════

function Products({ products, onAdd, onEdit, onDelete }) {
  const [search,setSearch] = useState("");
  const [catFilter,setCatFilter] = useState("Toutes");
  const [page,setPage] = useState(1);
  const [sortBy,setSortBy] = useState("name");
  const [sortDir,setSortDir] = useState("asc");
  const PER_PAGE = 7;

  const filtered = useMemo(()=>{
    let r = products.filter(p=>{
      const q=search.toLowerCase();
      if (q&&!p.name.toLowerCase().includes(q)&&!p.sku.toLowerCase().includes(q)) return false;
      if (catFilter!=="Toutes"&&p.category!==catFilter) return false;
      return true;
    });
    return r.sort((a,b)=>{ let av=a[sortBy],bv=b[sortBy]; if(typeof av==="string"){av=av.toLowerCase();bv=bv.toLowerCase();} return sortDir==="asc"?(av>bv?1:-1):(av<bv?1:-1); });
  },[products,search,catFilter,sortBy,sortDir]);

  const pages = Math.ceil(filtered.length/PER_PAGE);
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);
  const toggleSort = (col)=>{ if(sortBy===col)setSortDir(d=>d==="asc"?"desc":"asc"); else{setSortBy(col);setSortDir("asc");} setPage(1); };

  return (
    <div className="space-y-5">
      <PageHeader title="Produits" subtitle={`${filtered.length} produit${filtered.length!==1?"s":""} trouvé${filtered.length!==1?"s":""}`} action={<PrimaryBtn onClick={onAdd}><Plus size={15}/>Nouveau produit</PrimaryBtn>}/>
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} placeholder="Nom ou SKU..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all"/></div>
        <select value={catFilter} onChange={e=>{setCatFilter(e.target.value);setPage(1);}} className="border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer"><option value="Toutes">Toutes catégories</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50/60">
              {[["name","Produit"],["sku","SKU"],["category","Catégorie"],["stock","Stock"],["price","Prix"],["lastUpdated","Mis à jour"]].map(([col,label])=>(
                <th key={col} onClick={()=>toggleSort(col)} className="text-left px-4 py-3 font-medium text-gray-500 cursor-pointer select-none hover:text-gray-700 whitespace-nowrap">
                  <span className="flex items-center gap-1.5">{label}<ChevronDown size={13} className={sortBy===col?"text-indigo-500":"text-gray-300"}/></span>
                </th>
              ))}
              <th className="px-4 py-3 font-medium text-gray-500">Statut</th><th className="px-4 py-3"/>
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(p=>{
                const s=stockStatus(p);
                return (
                  <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-4 py-3.5"><p className="font-medium text-gray-900">{p.name}</p><p className="text-xs text-gray-400">{p.supplier}</p></td>
                    <td className="px-4 py-3.5 font-mono text-xs text-gray-500">{p.sku}</td>
                    <td className="px-4 py-3.5"><Badge className={categoryColors[p.category]||categoryColors["Autre"]}>{p.category}</Badge></td>
                    <td className="px-4 py-3.5"><p className="font-semibold text-gray-900">{p.stock}</p><p className="text-xs text-gray-400">min. {p.minStock}</p></td>
                    <td className="px-4 py-3.5 font-medium text-gray-800">{fmt(p.price)}</td>
                    <td className="px-4 py-3.5 text-gray-400 text-xs">{p.lastUpdated}</td>
                    <td className="px-4 py-3.5"><Badge className={s.cls}>{s.label}</Badge></td>
                    <td className="px-4 py-3.5"><div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={()=>onEdit(p)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"><Edit2 size={14}/></button><button onClick={()=>onDelete(p.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"><Trash2 size={14}/></button></div></td>
                  </tr>
                );
              })}
              {paginated.length===0&&<tr><td colSpan={8} className="px-4 py-12 text-center text-gray-400 text-sm">Aucun produit trouvé</td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} setPage={setPage}/>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MOVEMENTS VIEW
// ═══════════════════════════════════════════════════════════════════════

function Movements({ movements, products, onAdd }) {
  const [typeFilter,setTypeFilter] = useState("Tous");
  const [page,setPage] = useState(1);
  const PER_PAGE = 8;
  const filtered = movements.filter(m=>typeFilter==="Tous"||m.type===typeFilter.toLowerCase());
  const sorted = [...filtered].sort((a,b)=>b.id-a.id);
  const pages = Math.ceil(sorted.length/PER_PAGE);
  const paginated = sorted.slice((page-1)*PER_PAGE,page*PER_PAGE);
  const totalIn=movements.filter(m=>m.type==="entrée").reduce((s,m)=>s+m.quantity,0);
  const totalOut=movements.filter(m=>m.type==="sortie").reduce((s,m)=>s+m.quantity,0);
  return (
    <div className="space-y-5">
      <PageHeader title="Mouvements de stock" subtitle="Historique des entrées et sorties" action={<PrimaryBtn onClick={onAdd}><Plus size={15}/>Enregistrer</PrimaryBtn>}/>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600"><ArrowUp size={18}/></div><div><p className="text-xs text-gray-500 font-medium">Total entrées</p><p className="text-xl font-semibold text-gray-900">+{totalIn} unités</p></div></div>
        <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-500"><ArrowDown size={18}/></div><div><p className="text-xs text-gray-500 font-medium">Total sorties</p><p className="text-xl font-semibold text-gray-900">-{totalOut} unités</p></div></div>
      </div>
      <div className="flex gap-2">{["Tous","Entrée","Sortie"].map(f=><button key={f} onClick={()=>{setTypeFilter(f);setPage(1);}} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${typeFilter===f?"bg-indigo-600 text-white shadow-sm":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{f}</button>)}</div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-100 bg-gray-50/60">{["Type","Produit","Quantité","Motif","Responsable","Date"].map(h=><th key={h} className="text-left px-4 py-3 font-medium text-gray-500 whitespace-nowrap">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map(m=>(
              <tr key={m.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3.5"><div className={`w-8 h-8 rounded-lg flex items-center justify-center ${m.type==="entrée"?"bg-emerald-100 text-emerald-600":"bg-red-100 text-red-500"}`}>{m.type==="entrée"?<ArrowUp size={14}/>:<ArrowDown size={14}/>}</div></td>
                <td className="px-4 py-3.5 font-medium text-gray-800">{m.productName}</td>
                <td className="px-4 py-3.5"><span className={`font-semibold ${m.type==="entrée"?"text-emerald-600":"text-red-500"}`}>{m.type==="entrée"?"+":"-"}{m.quantity}</span></td>
                <td className="px-4 py-3.5 text-gray-500">{m.reason}</td>
                <td className="px-4 py-3.5"><div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-[10px] font-semibold">{initials(m.user)}</div><span className="text-gray-600 text-xs">{m.user}</span></div></td>
                <td className="px-4 py-3.5 text-gray-400 text-xs">{m.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination page={page} pages={pages} setPage={setPage}/>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// CLIENTS VIEW
// ═══════════════════════════════════════════════════════════════════════

function Clients({ clients, orders, onAdd, onEdit, onDelete }) {
  const [search,setSearch] = useState("");
  const [typeFilter,setTypeFilter] = useState("Tous");
  const [selectedClient,setSelectedClient] = useState(null);
  const [selectedOrder,setSelectedOrder] = useState(null);
  const [page,setPage] = useState(1);
  const PER_PAGE = 6;

  const filtered = useMemo(()=>clients.filter(c=>{
    if (search&&!c.name.toLowerCase().includes(search.toLowerCase())&&!c.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter!=="Tous"&&c.type!==typeFilter) return false;
    return true;
  }),[clients,search,typeFilter]);

  const pages = Math.ceil(filtered.length/PER_PAGE);
  const paginated = filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  return (
    <div className="space-y-5">
      <PageHeader title="Clients" subtitle={`${clients.length} client${clients.length!==1?"s":""} enregistré${clients.length!==1?"s":""}`} action={<PrimaryBtn onClick={onAdd}><Plus size={15}/>Nouveau client</PrimaryBtn>}/>
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} placeholder="Nom ou email..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all"/></div>
        {["Tous","Entreprise","Particulier","Institution"].map(t=><button key={t} onClick={()=>{setTypeFilter(t);setPage(1);}} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${typeFilter===t?"bg-indigo-600 text-white shadow-sm":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{t}</button>)}
      </div>
      <div className="grid gap-3">
        {paginated.map(c=>{
          const clientOrders = orders.filter(o=>o.clientId===c.id);
          const spent = clientOrders.filter(o=>o.status!=="annulée").reduce((s,o)=>s+orderTotal(o),0);
          return (
            <div key={c.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 hover:border-indigo-200 hover:shadow-sm transition-all group">
              <Avatar name={c.name}/>
              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                <div><div className="flex items-center gap-2 flex-wrap"><p className="text-sm font-semibold text-gray-900">{c.name}</p><Badge className={clientTypeColors[c.type]||"bg-gray-100 text-gray-600"}>{c.type}</Badge></div><p className="text-xs text-gray-400 mt-0.5">depuis {c.since}</p></div>
                <div className="space-y-0.5"><p className="text-xs text-gray-500 flex items-center gap-1.5"><Mail size={11} className="text-gray-300"/>{c.email}</p><p className="text-xs text-gray-500 flex items-center gap-1.5"><Phone size={11} className="text-gray-300"/>{c.phone}</p></div>
                <div className="flex items-center gap-6 sm:justify-end"><div className="text-center"><p className="text-sm font-semibold text-gray-900">{clientOrders.length}</p><p className="text-xs text-gray-400">Commandes</p></div><div className="text-center"><p className="text-sm font-semibold text-indigo-600">{fmt(spent)}</p><p className="text-xs text-gray-400">Dépensé</p></div></div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                <button onClick={()=>setSelectedClient(c)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"><Eye size={14}/></button>
                <button onClick={()=>onEdit(c)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"><Edit2 size={14}/></button>
                <button onClick={()=>onDelete(c.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"><Trash2 size={14}/></button>
              </div>
            </div>
          );
        })}
        {paginated.length===0&&<div className="bg-white rounded-2xl border border-gray-100 py-16 text-center text-gray-400 text-sm">Aucun client trouvé</div>}
      </div>
      <Pagination page={page} pages={pages} setPage={setPage}/>
      {selectedClient&&<ClientDetailPanel client={selectedClient} orders={orders} onClose={()=>setSelectedClient(null)} onSelectOrder={o=>{setSelectedOrder(o);}}/>}
      {selectedOrder&&<OrderDetailModal order={selectedOrder} clients={clients} onClose={()=>setSelectedOrder(null)}/>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// ORDERS VIEW
// ═══════════════════════════════════════════════════════════════════════

function Orders({ orders, clients }) {
  const [search,setSearch] = useState("");
  const [statusFilter,setStatusFilter] = useState("Tous");
  const [selectedOrder,setSelectedOrder] = useState(null);
  const [page,setPage] = useState(1);
  const PER_PAGE = 8;

  const filtered = useMemo(()=>orders.filter(o=>{
    const client=clients.find(c=>c.id===o.clientId);
    if (search&&!o.id.toLowerCase().includes(search.toLowerCase())&&!client?.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter!=="Tous"&&o.status!==statusFilter) return false;
    return true;
  }).sort((a,b)=>b.id.localeCompare(a.id)),[orders,search,statusFilter,clients]);

  const pages = Math.ceil(filtered.length/PER_PAGE);
  const paginated = filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  return (
    <div className="space-y-5">
      <PageHeader title="Commandes" subtitle={`${orders.length} commande${orders.length!==1?"s":""} au total`}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(orderStatusCfg).map(([status,cfg])=>{
          const count=orders.filter(o=>o.status===status).length;
          return (
            <button key={status} onClick={()=>{setStatusFilter(statusFilter===status?"Tous":status);setPage(1);}}
              className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all text-left ${statusFilter===status?"border-indigo-300 bg-indigo-50":"bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm"}`}>
              <div className={`w-8 h-8 rounded-lg ${cfg.cls} flex items-center justify-center flex-shrink-0`}><cfg.Icon size={15}/></div>
              <div><p className="text-xl font-semibold text-gray-900">{count}</p><p className="text-xs text-gray-500">{cfg.label}</p></div>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} placeholder="N° commande ou client..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all"/></div>
        {statusFilter!=="Tous"&&<button onClick={()=>setStatusFilter("Tous")} className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 hover:bg-gray-50 transition-colors"><X size={12}/>Effacer filtre</button>}
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-gray-100 bg-gray-50/60">{["N° Commande","Client","Date","Articles","Total","Statut",""].map(h=><th key={h} className="text-left px-4 py-3 font-medium text-gray-500 whitespace-nowrap">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(o=>{
                const client=clients.find(c=>c.id===o.clientId);
                return (
                  <tr key={o.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-indigo-700">{o.id}</td>
                    <td className="px-4 py-3.5"><div className="flex items-center gap-2"><Avatar name={client?.name||"?"}/><div><p className="text-sm font-medium text-gray-800">{client?.name}</p><p className="text-xs text-gray-400">{client?.type}</p></div></div></td>
                    <td className="px-4 py-3.5 text-gray-500 text-xs">{o.date}</td>
                    <td className="px-4 py-3.5 text-gray-600">{o.items.length} article{o.items.length>1?"s":""}</td>
                    <td className="px-4 py-3.5 font-semibold text-gray-900">{fmt(orderTotal(o))}</td>
                    <td className="px-4 py-3.5"><OrderBadge status={o.status}/></td>
                    <td className="px-4 py-3.5"><button onClick={()=>setSelectedOrder(o)} className="p-1.5 rounded-lg text-gray-300 hover:text-indigo-600 hover:bg-indigo-50 opacity-0 group-hover:opacity-100 transition-all"><Eye size={14}/></button></td>
                  </tr>
                );
              })}
              {paginated.length===0&&<tr><td colSpan={7} className="px-4 py-12 text-center text-gray-400 text-sm">Aucune commande trouvée</td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pages={pages} setPage={setPage}/>
      </div>
      {selectedOrder&&<OrderDetailModal order={selectedOrder} clients={clients} onClose={()=>setSelectedOrder(null)}/>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// DELIVERIES VIEW
// ═══════════════════════════════════════════════════════════════════════

function Deliveries({ deliveries, orders, clients }) {
  const [statusFilter,setStatusFilter] = useState("Tous");
  const [search,setSearch] = useState("");
  const [selectedOrder,setSelectedOrder] = useState(null);
  const [page,setPage] = useState(1);
  const PER_PAGE = 6;

  const filtered = useMemo(()=>deliveries.filter(d=>{
    if (statusFilter!=="Tous"&&d.status!==statusFilter) return false;
    if (search&&!d.id.toLowerCase().includes(search.toLowerCase())&&!d.orderId.toLowerCase().includes(search.toLowerCase())&&!d.carrier.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a,b)=>b.id.localeCompare(a.id)),[deliveries,statusFilter,search]);

  const pages = Math.ceil(filtered.length/PER_PAGE);
  const paginated = filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  return (
    <div className="space-y-5">
      <PageHeader title="Livraisons" subtitle={`${deliveries.length} livraison${deliveries.length!==1?"s":""} enregistrée${deliveries.length!==1?"s":""}`}/>
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(deliveryStatusCfg).map(([status,cfg])=>{
          const count=deliveries.filter(d=>d.status===status).length;
          return (
            <button key={status} onClick={()=>{setStatusFilter(statusFilter===status?"Tous":status);setPage(1);}}
              className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all text-left ${statusFilter===status?"border-indigo-300 bg-indigo-50":"bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm"}`}>
              <span className={`w-3 h-3 rounded-full ${cfg.dot} flex-shrink-0`}/>
              <div><p className="text-xl font-semibold text-gray-900">{count}</p><p className="text-xs text-gray-500">{cfg.label}</p></div>
            </button>
          );
        })}
      </div>
      <div className="relative"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} placeholder="N° livraison, commande ou transporteur..." className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-all"/></div>
      <div className="space-y-3">
        {paginated.map(d=>{
          const client=clients.find(c=>c.id===d.clientId);
          const order=orders.find(o=>o.id===d.orderId);
          return (
            <div key={d.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-gray-200 hover:shadow-sm transition-all">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${d.status==="livrée"?"bg-emerald-100 text-emerald-600":d.status==="en cours"?"bg-sky-100 text-sky-600":"bg-red-100 text-red-500"}`}><Truck size={18}/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="font-mono text-xs font-semibold text-gray-700">{d.id}</span>
                    <DeliveryBadge status={d.status}/>
                    <span className="text-xs text-gray-400">→</span>
                    <button onClick={()=>setSelectedOrder(order)} className="font-mono text-xs font-semibold text-indigo-600 hover:underline cursor-pointer">{d.orderId}</button>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500"><Users size={11} className="text-gray-300 flex-shrink-0"/><span className="truncate">{client?.name}</span></div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500"><MapPin size={11} className="text-gray-300 flex-shrink-0"/><span className="truncate">{d.address}</span></div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500"><Truck size={11} className="text-gray-300 flex-shrink-0"/>{d.carrier}</div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500"><Calendar size={11} className="text-gray-300 flex-shrink-0"/>{d.status==="livrée"?`Livré le ${d.deliveredDate}`:`Prévu le ${d.scheduledDate}`}</div>
                  </div>
                  {d.trackingNo&&<div className="mt-2 flex items-center gap-2"><span className="text-xs text-gray-400">Suivi :</span><code className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg font-mono">{d.trackingNo}</code></div>}
                  {d.notes&&<div className="mt-2 text-xs text-amber-700 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-100">{d.notes}</div>}
                </div>
              </div>
            </div>
          );
        })}
        {paginated.length===0&&<div className="bg-white rounded-2xl border border-gray-100 py-16 text-center text-gray-400 text-sm">Aucune livraison trouvée</div>}
      </div>
      <Pagination page={page} pages={pages} setPage={setPage}/>
      {selectedOrder&&<OrderDetailModal order={selectedOrder} clients={clients} onClose={()=>setSelectedOrder(null)}/>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════

export default function StockApp() {
  const [view,setView] = useState("dashboard");
  const [products,setProducts] = useState(INITIAL_PRODUCTS);
  const [movements,setMovements] = useState(INITIAL_MOVEMENTS);
  const [clients,setClients] = useState(INITIAL_CLIENTS);
  const [orders] = useState(INITIAL_ORDERS);
  const [deliveries] = useState(INITIAL_DELIVERIES);
  const [modal,setModal] = useState(null);
  const [editProduct,setEditProduct] = useState(null);
  const [editClient,setEditClient] = useState(null);
  const [sidebarOpen,setSidebarOpen] = useState(false);

  const saveProduct = p => setProducts(prev=>{ const e=prev.find(x=>x.id===p.id); return e?prev.map(x=>x.id===p.id?p:x):[...prev,p]; });
  const deleteProduct = id => setProducts(prev=>prev.filter(p=>p.id!==id));
  const saveMovement = m => {
    setMovements(prev=>[m,...prev]);
    setProducts(prev=>prev.map(p=>{ if(p.id!==m.productId) return p; const d=m.type==="entrée"?m.quantity:-m.quantity; return {...p,stock:Math.max(0,p.stock+d),lastUpdated:m.date}; }));
  };
  const saveClient = c => setClients(prev=>{ const e=prev.find(x=>x.id===c.id); return e?prev.map(x=>x.id===c.id?c:x):[...prev,c]; });
  const deleteClient = id => setClients(prev=>prev.filter(c=>c.id!==id));

  const lowStockCount = products.filter(p=>p.stock<p.minStock).length;
  const pendingOrdersCount = orders.filter(o=>o.status==="en attente").length;
  const ongoingDeliveries = deliveries.filter(d=>d.status==="en cours").length;

  const navGroups = [
    { label:"Stock", items:[
      { id:"dashboard", label:"Tableau de bord", icon:LayoutDashboard },
      { id:"products",  label:"Produits",         icon:Package,     badge:lowStockCount,       badgeCls:"bg-orange-100 text-orange-600" },
      { id:"movements", label:"Mouvements",        icon:ArrowUpDown },
    ]},
    { label:"Commerce", items:[
      { id:"clients",    label:"Clients",    icon:Users },
      { id:"orders",     label:"Commandes",  icon:ShoppingCart, badge:pendingOrdersCount, badgeCls:"bg-amber-100 text-amber-700" },
      { id:"deliveries", label:"Livraisons", icon:Truck,        badge:ongoingDeliveries,  badgeCls:"bg-sky-100 text-sky-700" },
    ]},
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex">
      {sidebarOpen&&<div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={()=>setSidebarOpen(false)}/>}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-60 bg-white border-r border-gray-100 flex flex-col z-40 transition-transform duration-300 ${sidebarOpen?"translate-x-0":"-translate-x-full lg:translate-x-0"}`}>
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-gray-100 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center"><Boxes size={16} className="text-white"/></div>
          <span className="font-semibold text-gray-900 text-sm">StockManager</span>
          <span className="ml-auto text-[10px] font-bold bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-md tracking-wide">PRO</span>
        </div>
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-6">
          {navGroups.map(group=>(
            <div key={group.label}>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-1.5">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map(({id,label,icon:Icon,badge,badgeCls})=>(
                  <button key={id} onClick={()=>{setView(id);setSidebarOpen(false);}}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${view===id?"bg-indigo-50 text-indigo-700":"text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}>
                    <Icon size={17}/>
                    {label}
                    {badge>0&&<span className={`ml-auto text-xs font-semibold px-1.5 py-0.5 rounded-full ${badgeCls}`}>{badge}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-semibold">MD</div>
            <div className="flex-1 min-w-0"><p className="text-sm font-medium text-gray-900 truncate">Marie Dupont</p><p className="text-xs text-gray-400">Administrateur</p></div>
            <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors"><LogOut size={14}/></button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-gray-100 flex items-center px-4 lg:px-6 gap-4">
          <button onClick={()=>setSidebarOpen(s=>!s)} className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"><Menu size={18}/></button>
          <div className="flex-1"/>
          <button className="relative p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <Bell size={17}/>
            {(lowStockCount+pendingOrdersCount)>0&&<span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-400 rounded-full animate-pulse"/>}
          </button>
          <div className="flex items-center gap-2.5 pl-2 border-l border-gray-100">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-semibold">MD</div>
            <div className="hidden sm:block"><p className="text-sm font-medium text-gray-900">Marie Dupont</p><p className="text-xs text-gray-400">Administrateur</p></div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">
          {view==="dashboard"  && <Dashboard products={products} movements={movements} orders={orders} clients={clients} deliveries={deliveries} onNavigate={setView}/>}
          {view==="products"   && <Products products={products} onAdd={()=>{setEditProduct(null);setModal("product");}} onEdit={p=>{setEditProduct(p);setModal("product");}} onDelete={deleteProduct}/>}
          {view==="movements"  && <Movements movements={movements} products={products} onAdd={()=>setModal("movement")}/>}
          {view==="clients"    && <Clients clients={clients} orders={orders} onAdd={()=>{setEditClient(null);setModal("client");}} onEdit={c=>{setEditClient(c);setModal("client");}} onDelete={deleteClient}/>}
          {view==="orders"     && <Orders orders={orders} clients={clients}/>}
          {view==="deliveries" && <Deliveries deliveries={deliveries} orders={orders} clients={clients}/>}
        </main>
      </div>

      {modal==="product"  && <ProductModal  product={editProduct} onSave={saveProduct}  onClose={()=>setModal(null)}/>}
      {modal==="movement" && <MovementModal products={products}   onSave={saveMovement} onClose={()=>setModal(null)}/>}
      {modal==="client"   && <ClientModal   client={editClient}   onSave={saveClient}   onClose={()=>setModal(null)}/>}
    </div>
  );
}
