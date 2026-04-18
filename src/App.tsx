import { useState, useEffect } from 'react';

type Color = {
  name: string;
  hex: string;
  ring: string;
};

const COLORS: Color[] = [
  { name: 'Beige Clair', hex: '#D9C9A8', ring: 'ring-[#D9C9A8]' },
  { name: 'Beige Doré', hex: '#C2A781', ring: 'ring-[#C2A781]' },
  { name: 'Taupe', hex: '#9A8B73', ring: 'ring-[#9A8B73]' },
  { name: 'Blanc Ivoire', hex: '#F4F1EA', ring: 'ring-[#F4F1EA]' },
  { name: 'Rose Mauve', hex: '#9E7480', ring: 'ring-[#9E7480]' },
  { name: 'Bordeaux', hex: '#4B1D24', ring: 'ring-[#4B1D24]' },
  { name: 'Gris Perle', hex: '#A6A6A4', ring: 'ring-[#A6A6A4]' },
  { name: 'Noir Profond', hex: '#0F0F10', ring: 'ring-[#0F0F10]' },
];

const WILAYAS = [
  'Adrar','Chlef','Laghouat','Oum El Bouaghi','Batna','Béjaïa','Biskra','Béchar','Blida','Bouira',
  'Tamanrasset','Tébessa','Tlemcen','Tiaret','Tizi Ouzou','Alger','Djelfa','Jijel','Sétif','Saïda',
  'Skikda','Sidi Bel Abbès','Annaba','Guelma','Constantine','Médéa','Mostaganem','M\'Sila','Mascara','Ouargla',
  'Oran','El Bayadh','Illizi','Bordj Bou Arréridj','Boumerdès','El Tarf','Tindouf','Tissemsilt','El Oued','Khenchela',
  'Souk Ahras','Tipaza','Mila','Aïn Defla','Naâma','Aïn Témouchent','Ghardaïa','Relizane'
];

function App() {
  const [selectedColor, setSelectedColor] = useState<Color>(COLORS[0]);
  const [quantity, setQuantity] = useState(1);
  const [time, setTime] = useState({ h: 5, m: 42, s: 18 });
  const [stock] = useState(17);
  const [, setShowOrder] = useState(false);

  const unitPrice = 1300;
  const subtotal = unitPrice * quantity;
  // Quantity discount
  let discount = 0;
  if (quantity >= 3) discount = 600;
  else if (quantity === 2) discount = 200;
  const total = subtotal - discount;

  useEffect(() => {
    const t = setInterval(() => {
      setTime((p) => {
        let { h, m, s } = p;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 5; m = 42; s = 18; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const scrollToOrder = () => {
    document.getElementById('commander')?.scrollIntoView({ behavior: 'smooth' });
    setShowOrder(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-stone-800 font-sans">
      {/* Top promo bar */}
      <div className="bg-stone-900 text-stone-100 text-center text-xs sm:text-sm py-2 px-4 tracking-wide">
        ✨ LIVRAISON RAPIDE 58 WILAYAS • PAIEMENT À LA LIVRAISON • SATISFAIT OU REMBOURSÉ
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FBF8F3]/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-stone-900 flex items-center justify-center text-amber-100 font-serif text-lg">É</div>
            <div>
              <div className="font-serif text-lg leading-none tracking-wide">Élégance</div>
              <div className="text-[10px] tracking-[0.25em] text-stone-500 uppercase">Foulard Premium</div>
            </div>
          </div>
          <button
            onClick={scrollToOrder}
            className="hidden sm:inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium px-5 py-2.5 rounded-full transition"
          >
            Commander • 1300 DA
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium px-3 py-1.5 rounded-full mb-5">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Nouvelle Collection 2026
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-stone-900 mb-5">
              Le Foulard Premium qui se met en <span className="italic text-amber-800">3 secondes</span>.
            </h1>
            <p className="text-stone-600 text-lg leading-relaxed mb-7 max-w-lg">
              Précousu, prêt à enfiler. Un tissu luxe qui respire, ne glisse pas et reste impeccable toute la journée.
              Conçu pour la femme moderne qui ne veut plus perdre de temps le matin.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 text-sm text-stone-700"><span className="text-emerald-600">✓</span> Précousu</div>
              <div className="flex items-center gap-2 text-sm text-stone-700"><span className="text-emerald-600">✓</span> Tissu premium respirant</div>
              <div className="flex items-center gap-2 text-sm text-stone-700"><span className="text-emerald-600">✓</span> Ne glisse pas</div>
              <div className="flex items-center gap-2 text-sm text-stone-700"><span className="text-emerald-600">✓</span> 8 couleurs élégantes</div>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-serif text-stone-900">1 300 DA</span>
              <span className="text-stone-400 line-through">1 800 DA</span>
              <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded">-28%</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={scrollToOrder}
                className="group bg-stone-900 hover:bg-stone-800 text-white font-medium px-8 py-4 rounded-full transition shadow-lg shadow-stone-900/20 flex items-center justify-center gap-2"
              >
                Commander maintenant
                <span className="group-hover:translate-x-1 transition">→</span>
              </button>
              <a
                href="#details"
                className="border border-stone-300 hover:border-stone-900 text-stone-900 font-medium px-8 py-4 rounded-full transition flex items-center justify-center"
              >
                Découvrir le tissu
              </a>
            </div>

            <div className="flex items-center gap-4 mt-8 text-sm text-stone-600">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#FBF8F3]" style={{
                    background: ['#D9C9A8','#9E7480','#4B1D24','#A6A6A4'][i-1]
                  }}></div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {'★★★★★'.split('').map((s,i)=><span key={i}>{s}</span>)}
                  <span className="text-stone-700 font-medium ml-1">4.9/5</span>
                </div>
                <div className="text-xs text-stone-500">+ 2 400 clientes satisfaites</div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 relative">
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-amber-100 rounded-full blur-3xl opacity-60"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-rose-100 rounded-full blur-3xl opacity-60"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/20 border border-stone-200">
              <img src="/images/hero-model.jpg" alt="Foulard Premium Précousu" className="w-full h-auto object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 hidden sm:block border border-stone-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">⚡</div>
                <div>
                  <div className="text-xs text-stone-500">Prêt en</div>
                  <div className="font-serif text-stone-900">3 secondes</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 hidden sm:block border border-stone-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">💎</div>
                <div>
                  <div className="text-xs text-stone-500">Tissu</div>
                  <div className="font-serif text-stone-900">Premium</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '🚚', t: 'Livraison 58 wilayas', s: '24h à 72h' },
            { icon: '💵', t: 'Paiement à la livraison', s: 'Aucun risque' },
            { icon: '🔄', t: 'Échange facile', s: 'Sous 7 jours' },
            { icon: '🛡️', t: 'Qualité garantie', s: 'Tissu premium' },
          ].map((b, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className="text-2xl">{b.icon}</div>
              <div className="font-medium text-stone-900 text-sm">{b.t}</div>
              <div className="text-xs text-stone-500">{b.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs tracking-[0.3em] text-amber-800 uppercase mb-3">Pourquoi nous choisir</div>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-4">L'élégance sans effort, chaque matin.</h2>
          <p className="text-stone-600">Fini les épingles, les ajustements interminables et les foulards qui glissent. Notre foulard précousu vous offre un confort inégalé et un rendu impeccable.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '⚡',
              title: 'Prêt à enfiler',
              desc: 'Précousu sur mesure. Vous l\'enfilez comme un bonnet, en moins de 3 secondes. Aucune épingle nécessaire.'
            },
            {
              icon: '🌬️',
              title: 'Tissu respirant',
              desc: 'Une étoffe luxe à la texture quadrillée subtile, douce sur la peau, légère et idéale pour toutes les saisons.'
            },
            {
              icon: '💫',
              title: 'Tenue parfaite',
              desc: 'Drapé naturel, ne glisse pas, ne se froisse pas. Reste impeccable du matin au soir.'
            },
            {
              icon: '🎨',
              title: '8 couleurs intemporelles',
              desc: 'Une palette pensée pour s\'accorder à toutes vos tenues, du quotidien aux grandes occasions.'
            },
            {
              icon: '🧵',
              title: 'Couture invisible',
              desc: 'Finitions soignées par nos artisans. Aucun fil apparent, pour un rendu haut de gamme.'
            },
            {
              icon: '🌿',
              title: 'Facile à entretenir',
              desc: 'Lavable en machine à 30°C. Garde sa forme et ses couleurs lavage après lavage.'
            },
          ].map((f, i) => (
            <div key={i} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg hover:border-stone-300 transition">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-serif text-xl text-stone-900 mb-2">{f.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DETAIL DU TISSU */}
      <section id="details" className="bg-gradient-to-b from-[#F5EFE4] to-[#FBF8F3] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img src="/images/model-beige.jpg" alt="Détail tissu beige" className="w-full h-auto" />
            </div>
            <div>
              <div className="text-xs tracking-[0.3em] text-amber-800 uppercase mb-3">Le Tissu</div>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-5">
                Une étoffe sélectionnée avec exigence.
              </h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Notre foulard est confectionné dans un tissu premium au tissage quadrillé délicat, qui apporte du relief, de la profondeur et un tombé luxueux. Doux comme une caresse, opaque sans être lourd.
              </p>

              <ul className="space-y-3">
                {[
                  ['Composition', 'Mélange coton & viscose haute qualité'],
                  ['Texture', 'Tissage quadrillé subtil, effet luxe'],
                  ['Opacité', '100% non transparent'],
                  ['Dimensions', 'Taille universelle ajustée'],
                  ['Poids', 'Léger et respirant (~95g)'],
                ].map(([k, v], i) => (
                  <li key={i} className="flex items-start gap-3 border-b border-stone-200 pb-3">
                    <span className="text-amber-700 mt-1">◆</span>
                    <div>
                      <div className="text-sm text-stone-500">{k}</div>
                      <div className="font-medium text-stone-900">{v}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COULEURS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs tracking-[0.3em] text-amber-800 uppercase mb-3">8 Coloris Disponibles</div>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-4">Trouvez votre teinte signature.</h2>
          <p className="text-stone-600">Une palette intemporelle pensée pour mettre en valeur tous les teints.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => { setSelectedColor(c); scrollToOrder(); }}
              className={`group relative rounded-2xl overflow-hidden border-2 transition ${
                selectedColor.name === c.name ? 'border-stone-900 shadow-lg' : 'border-stone-200 hover:border-stone-400'
              }`}
            >
              <div
                className="aspect-square w-full relative"
                style={{
                  backgroundColor: c.hex,
                  backgroundImage: `repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 14px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 14px)`
                }}
              >
                {selectedColor.name === c.name && (
                  <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white flex items-center justify-center text-stone-900 text-sm font-bold shadow">✓</div>
                )}
              </div>
              <div className="p-3 bg-white text-left">
                <div className="font-medium text-stone-900 text-sm">{c.name}</div>
                <div className="text-xs text-stone-500">Disponible</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* TEMOIGNAGES */}
      <section className="bg-stone-900 text-stone-100 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs tracking-[0.3em] text-amber-400 uppercase mb-3">Avis Clientes</div>
            <h2 className="font-serif text-3xl sm:text-4xl mb-4">Elles l'ont adopté.</h2>
            <div className="flex items-center justify-center gap-2 text-amber-400 text-xl">
              ★★★★★ <span className="text-stone-300 text-sm ml-2">4.9 sur 5 — basé sur 312 avis</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: 'Amina K.', v: 'Alger', t: 'Franchement le meilleur foulard que j\'ai acheté. La matière est incroyable, ne glisse pas du tout. Je le mets en 2 secondes le matin avant le travail.' },
              { n: 'Sarah B.', v: 'Oran', t: 'J\'en ai pris 3 couleurs, livré en 2 jours à Oran. Les couleurs sont exactement comme sur les photos, le tissu est vraiment haut de gamme. Je recommande.' },
              { n: 'Lina M.', v: 'Constantine', t: 'Parfait pour les femmes pressées comme moi ! Plus besoin d\'épingles, ça tient super bien toute la journée. Le bordeaux est magnifique 😍' },
              { n: 'Yasmine D.', v: 'Sétif', t: 'Très belle qualité, le tissu respire bien même par temps chaud. Service client très réactif, je recommande à 100%.' },
              { n: 'Hadjer R.', v: 'Annaba', t: 'Le rendu est élégant et discret en même temps. Mon mari adore aussi ! J\'ai déjà commandé pour ma sœur.' },
              { n: 'Nour S.', v: 'Blida', t: 'Enfin un foulard pratique sans sacrifier l\'élégance. Le beige clair est parfait avec toutes mes tenues. Bravo !' },
            ].map((r, i) => (
              <div key={i} className="bg-stone-800 rounded-2xl p-6 border border-stone-700">
                <div className="text-amber-400 mb-3">★★★★★</div>
                <p className="text-stone-200 leading-relaxed mb-5 text-sm">"{r.t}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-200 text-stone-900 flex items-center justify-center font-serif">{r.n[0]}</div>
                  <div>
                    <div className="font-medium text-sm">{r.n}</div>
                    <div className="text-xs text-stone-400">{r.v} • Achat vérifié ✓</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMENT PORTER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="text-xs tracking-[0.3em] text-amber-800 uppercase mb-3">Mode d'emploi</div>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-6">
              3 étapes. 3 secondes. C'est tout.
            </h2>

            <div className="space-y-5">
              {[
                ['Enfilez', 'Comme un bonnet, par le haut. Le bandeau intégré épouse parfaitement votre tête.'],
                ['Ajustez', 'Tirez doucement sur les pans pour positionner le foulard à votre convenance.'],
                ['Profitez', 'Le drapé est instantané, élégant, et tient toute la journée sans bouger.'],
              ].map(([t, d], i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-stone-900 text-amber-100 flex items-center justify-center font-serif text-lg">{i+1}</div>
                  <div>
                    <div className="font-serif text-xl text-stone-900 mb-1">{t}</div>
                    <p className="text-stone-600 text-sm">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-xl">
            <img src="/images/model-burgundy.jpg" alt="Comment porter le foulard" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* OFFRE & TIMER */}
      <section className="bg-gradient-to-br from-amber-50 via-rose-50 to-amber-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-rose-600 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            🔥 Offre Limitée
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-4">
            Promotion se termine dans :
          </h2>
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
            {[['Heures', time.h], ['Min', time.m], ['Sec', time.s]].map(([l, v], i) => (
              <div key={i} className="bg-stone-900 text-white rounded-2xl px-4 py-3 sm:px-6 sm:py-4 min-w-[80px]">
                <div className="font-serif text-3xl sm:text-4xl">{String(v).padStart(2,'0')}</div>
                <div className="text-[10px] tracking-widest text-stone-400 uppercase">{l}</div>
              </div>
            ))}
          </div>
          <p className="text-stone-700 mb-2">⚠️ Plus que <span className="font-bold text-rose-700">{stock} pièces</span> disponibles à ce prix !</p>
          <button onClick={scrollToOrder} className="mt-4 bg-stone-900 hover:bg-stone-800 text-white font-medium px-8 py-4 rounded-full transition shadow-lg">
            J'en profite maintenant →
          </button>
        </div>
      </section>

      {/* FORMULAIRE COMMANDE */}
      <section id="commander" className="py-16 sm:py-24 bg-[#FBF8F3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="text-xs tracking-[0.3em] text-amber-800 uppercase mb-3">Passer commande</div>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 mb-3">Commandez en 1 minute</h2>
            <p className="text-stone-600">Remplissez le formulaire — Nous vous appellerons pour confirmer.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
            {/* Récap */}
            <div className="md:col-span-2 bg-gradient-to-br from-stone-900 to-stone-800 text-stone-100 p-8">
              <h3 className="font-serif text-2xl mb-6">Récapitulatif</h3>
              <div className="rounded-2xl overflow-hidden mb-5 border border-stone-700">
                <img src="/images/lifestyle.jpg" alt="" className="w-full h-40 object-cover" />
              </div>

              <div className="flex justify-between items-center mb-3">
                <div>
                  <div className="font-medium">Foulard Premium Précousu</div>
                  <div className="text-xs text-stone-400">Couleur : {selectedColor.name}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full border-2 border-stone-400" style={{ backgroundColor: selectedColor.hex }}></div>
                </div>
              </div>

              <div className="flex justify-between text-sm mb-2 text-stone-300"><span>Prix unitaire</span><span>{unitPrice} DA</span></div>
              <div className="flex justify-between text-sm mb-2 text-stone-300"><span>Quantité</span><span>× {quantity}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-sm mb-2 text-emerald-400"><span>Remise quantité</span><span>- {discount} DA</span></div>
              )}
              <div className="flex justify-between text-sm mb-4 text-stone-300"><span>Livraison</span><span>À calculer</span></div>
              <div className="border-t border-stone-700 pt-4 flex justify-between items-baseline">
                <span className="text-stone-300">Total</span>
                <span className="font-serif text-3xl text-amber-200">{total} DA</span>
              </div>

              <div className="mt-6 space-y-2 text-xs text-stone-400">
                <div className="flex items-center gap-2"><span className="text-emerald-400">✓</span> Paiement à la livraison</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400">✓</span> Livraison sous 24h-72h</div>
                <div className="flex items-center gap-2"><span className="text-emerald-400">✓</span> Échange gratuit sous 7 jours</div>
              </div>

              <div className="mt-6 p-3 bg-amber-900/30 border border-amber-700/40 rounded-xl text-xs text-amber-100">
                💡 Astuce : Commandez 2 pièces et économisez 200 DA, ou 3 pièces pour 600 DA de remise !
              </div>
            </div>

            {/* Form */}
            <form
              className="md:col-span-3 p-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Merci ! Votre commande a été reçue. Nous vous appellerons sous peu pour confirmer.');
              }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Nom complet *</label>
                  <input required type="text" placeholder="Ex : Amina Belkacem" className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Téléphone *</label>
                  <input required type="tel" placeholder="0X XX XX XX XX" className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Wilaya *</label>
                  <select required className="w-full px-4 py-3 border border-stone-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-stone-900">
                    <option value="">Choisir une wilaya...</option>
                    {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Commune / Ville *</label>
                  <input required type="text" placeholder="Ex : Bab Ezzouar" className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">Adresse complète</label>
                <input type="text" placeholder="Rue, numéro, point de repère..." className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-900" />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Mode de livraison *</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 border border-stone-300 rounded-xl px-4 py-3 cursor-pointer hover:border-stone-900">
                    <input type="radio" name="livraison" defaultChecked className="accent-stone-900" />
                    <div>
                      <div className="font-medium text-sm">À domicile</div>
                      <div className="text-xs text-stone-500">+ 400 à 800 DA</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 border border-stone-300 rounded-xl px-4 py-3 cursor-pointer hover:border-stone-900">
                    <input type="radio" name="livraison" className="accent-stone-900" />
                    <div>
                      <div className="font-medium text-sm">Bureau Yalidine</div>
                      <div className="text-xs text-stone-500">+ 350 à 600 DA</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Couleur sélectionnée</label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map(c => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      title={c.name}
                      className={`w-10 h-10 rounded-full border-2 transition ${
                        selectedColor.name === c.name ? 'border-stone-900 scale-110 ring-2 ring-offset-2 ring-stone-900' : 'border-stone-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
                <div className="text-xs text-stone-500 mt-2">Sélectionné : <span className="font-medium text-stone-800">{selectedColor.name}</span></div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Quantité</label>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity-1))} className="w-10 h-10 rounded-full border border-stone-300 hover:bg-stone-100 font-bold">−</button>
                  <span className="w-12 text-center font-serif text-xl">{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity+1)} className="w-10 h-10 rounded-full border border-stone-300 hover:bg-stone-100 font-bold">+</button>
                  <span className="text-xs text-stone-500 ml-2">{quantity >= 3 ? '✨ -600 DA appliqués !' : quantity === 2 ? '✨ -200 DA appliqués !' : 'Achetez 2 et économisez 200 DA'}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 hover:bg-stone-800 text-white font-medium py-4 rounded-full transition shadow-lg shadow-stone-900/20 text-lg flex items-center justify-center gap-2"
              >
                Confirmer ma commande • {total} DA
                <span>→</span>
              </button>

              <p className="text-xs text-stone-500 text-center">
                🔒 Vos informations sont confidentielles. Vous ne payez qu'à la livraison.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center mb-10">
          <div className="text-xs tracking-[0.3em] text-amber-800 uppercase mb-3">FAQ</div>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900">Questions fréquentes</h2>
        </div>

        <div className="space-y-3">
          {[
            ['Comment puis-je payer ?', 'Vous payez en espèces directement au livreur lors de la réception de votre commande. Aucun paiement à l\'avance n\'est requis.'],
            ['Quels sont les délais de livraison ?', 'Nous livrons partout en Algérie sous 24h à 72h selon votre wilaya. Vous serez contactée pour confirmer votre commande avant l\'expédition.'],
            ['Le foulard convient-il à toutes les morphologies ?', 'Oui, le bandeau intégré est élastique et s\'adapte à toutes les tailles de tête (taille universelle).'],
            ['Puis-je échanger si la couleur ne me plaît pas ?', 'Bien sûr. Vous disposez de 7 jours pour échanger votre foulard contre une autre couleur ou un remboursement, à condition qu\'il soit dans son état d\'origine.'],
            ['Comment laver le foulard ?', 'Lavage en machine à 30°C maximum, séchage à l\'air libre. Évitez le sèche-linge pour préserver la qualité du tissu.'],
            ['Le tissu est-il transparent ?', 'Non, le tissu est totalement opaque grâce à son tissage quadrillé dense, tout en restant respirant et léger.'],
          ].map(([q, a], i) => (
            <details key={i} className="group bg-white border border-stone-200 rounded-2xl p-5 hover:border-stone-300">
              <summary className="flex justify-between items-center cursor-pointer font-medium text-stone-900 list-none">
                <span>{q}</span>
                <span className="text-stone-400 group-open:rotate-45 transition text-2xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-stone-600 text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl mb-4">Prête à simplifier vos matins ?</h2>
          <p className="text-stone-400 mb-8 max-w-xl mx-auto">Rejoignez les milliers de femmes qui ont adopté le foulard premium précousu. Élégance, confort et facilité — chaque jour.</p>
          <button onClick={scrollToOrder} className="bg-amber-200 hover:bg-amber-300 text-stone-900 font-medium px-10 py-4 rounded-full transition text-lg">
            Commander mon foulard • 1300 DA
          </button>
          <div className="mt-6 text-sm text-stone-400">📞 Service client : 0560 00 00 00 • 7j/7</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-8 text-center text-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="font-serif text-xl text-stone-200 mb-2">Élégance</div>
          <p>© 2026 Élégance — Foulard Premium. Tous droits réservés. Fabriqué avec ❤️ pour la femme algérienne.</p>
        </div>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-3 sm:hidden z-50 shadow-2xl">
        <button onClick={scrollToOrder} className="w-full bg-stone-900 text-white font-medium py-3.5 rounded-full">
          Commander • 1300 DA →
        </button>
      </div>
    </div>
  );
}

export default App;
