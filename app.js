/* ==========================================================================
   VERDANT — Complete E-Commerce Storefront Logic
   Includes: Catalog, Currency Toggle (USD/PKR), Subscribe & Save, Quiz,
   Bundle Builder, Ingredients Explorer, Reviews, Cart Drawer & 3-Step Checkout
   ========================================================================== */

(() => {
  'use strict';

  const PKR_RATE = 278;
  const FREE_SHIPPING_USD = 50;
  const SUB_DISCOUNT = 0.20;

  // --- Product Data ---
  const PRODUCTS = [
    {
      id: 'dream-berry',
      name: 'Dream Berry',
      category: 'sleep',
      categoryLabel: 'Deep Sleep',
      tag: 'Bestseller',
      tagStyle: 'berry',
      flavor: 'Wild Blackberry & Chamomile',
      price: 34,
      rating: 4.9,
      reviewsCount: 4120,
      image: 'assets/sleep-jar.jpg',
      shortBenefit: 'Wind down faster and wake up refreshed — zero morning grogginess.',
      servings: '60 Vegan Gummies · 30-Day Supply',
      dosage: 'Chew 2 gummies 30 minutes before bedtime.',
      highlights: [
        '100mg L-Theanine + 200mg Tart Cherry Extract',
        '50mg Organic Chamomile & 2mg Plant Melatonin',
        '100% Vegan Pectin · Zero Gelatin · 2g Sugar'
      ],
      facts: [
        ['Tart Cherry Extract (Montmorency)', '200 mg'],
        ['L-Theanine (Suntheanine®)', '100 mg'],
        ['Organic Chamomile Flower', '50 mg'],
        ['Magnesium Citrate', '40 mg'],
        ['Plant-Derived Melatonin', '2 mg']
      ]
    },
    {
      id: 'daily-spark',
      name: 'Daily Spark',
      category: 'energy',
      categoryLabel: 'Clean Energy',
      tag: 'Morning Ritual',
      tagStyle: 'default',
      flavor: 'Zesty Lime & Blood Orange',
      price: 32,
      rating: 4.9,
      reviewsCount: 3290,
      image: 'assets/energy-jar.jpg',
      shortBenefit: 'Steady, crash-free focus and cellular energy without the coffee jitters.',
      servings: '60 Vegan Gummies · 30-Day Supply',
      dosage: 'Chew 2 gummies with breakfast or before your midday slump.',
      highlights: [
        '500mcg Methylated Vitamin B12 + Full B-Complex',
        '60mg Organic Green Tea L-Theanine',
        '150mg CoQ10 & Korean Ginseng Extract'
      ],
      facts: [
        ['Vitamin B12 (Methylcobalamin)', '500 mcg'],
        ['Vitamin B6 (P-5-P)', '4 mg'],
        ['CoQ10 (Ubiquinone)', '100 mg'],
        ['Organic Matcha Leaf Extract', '60 mg'],
        ['Panax Ginseng Root', '50 mg']
      ]
    },
    {
      id: 'gut-glow',
      name: 'Gut Glow',
      category: 'gut',
      categoryLabel: 'Gut Health',
      tag: 'Top Rated',
      tagStyle: 'default',
      flavor: 'Crisp Green Apple & Mint',
      price: 34,
      rating: 4.8,
      reviewsCount: 2840,
      image: 'assets/gut-jar.jpg',
      shortBenefit: 'Ease daily bloating and nourish a balanced microbiome with raw ACV.',
      servings: '60 Vegan Gummies · 30-Day Supply',
      dosage: 'Chew 2 gummies before your largest meal of the day.',
      highlights: [
        '1000mg Unfiltered Apple Cider Vinegar ("The Mother")',
        '2 Billion CFU Bacillus Coagulans Probiotics',
        '100mg Organic Ginger Root & Chicory Prebiotic'
      ],
      facts: [
        ['Raw Apple Cider Vinegar (5% Acetic)', '1,000 mg'],
        ['Bacillus Coagulans Probiotic', '2 Billion CFU'],
        ['Organic Chicory Root Inulin', '250 mg'],
        ['Ginger Root Extract', '100 mg'],
        ['Vitamin B9 (Folate)', '200 mcg']
      ]
    },
    {
      id: 'shield-up',
      name: 'Shield Up',
      category: 'immunity',
      categoryLabel: 'Immunity',
      tag: 'Year-Round',
      tagStyle: 'berry',
      flavor: 'Ruby Elderberry & Hibiscus',
      price: 30,
      rating: 4.9,
      reviewsCount: 2232,
      image: 'assets/immunity-jar.jpg',
      shortBenefit: 'Antioxidant-packed elderberry, zinc, and vitamin C for resilient defense.',
      servings: '60 Vegan Gummies · 30-Day Supply',
      dosage: 'Chew 2 gummies daily, any time of day.',
      highlights: [
        '300mg Black Elderberry Concentrate (64:1)',
        '180mg Acerola Cherry Vitamin C',
        '11mg Chelated Zinc + 1000 IU Vegan Vitamin D3'
      ],
      facts: [
        ['Black Elderberry (Sambucus Nigra)', '300 mg'],
        ['Vitamin C (Organic Acerola)', '180 mg'],
        ['Zinc Citrate (Chelated)', '11 mg'],
        ['Vegan Vitamin D3 (Lichen)', '1,000 IU'],
        ['Organic Hibiscus Flower', '50 mg']
      ]
    }
  ];

  // --- Botanical Ingredient Explorer Data ---
  const INGREDIENTS = [
    {
      id: 'pectin',
      label: 'Organic Pectin',
      dose: '100% Plant-Based Base',
      title: 'Citrus Pectin — Zero Animal Gelatin',
      desc: 'Instead of boiling animal collagen like pharmacy gummies, we craft our glossy bounce using organic citrus peel pectin. It is 100% vegan, halal-friendly, heat-stable, and melts cleanly with real fruit flavor.',
      meta: 'Sourced from Mediterranean Citrus · Non-GMO · Allergen-Free'
    },
    {
      id: 'theanine',
      label: 'L-Theanine & Cherry',
      dose: '100mg + 200mg per serving',
      title: 'Calm Nervous System Support',
      desc: 'Suntheanine® L-Theanine promotes relaxing alpha brain waves while Montmorency tart cherry naturally supports your body’s own melatonin rhythm for deep, uninterrupted rest.',
      meta: 'Found in Dream Berry · Third-Party Purity Verified'
    },
    {
      id: 'b12',
      label: 'Methylated B12',
      dose: '500mcg Bioavailable',
      title: 'Active Energy Your Cells Can Use Immediately',
      desc: 'We never use cheap cyanocobalamin. Our active methylcobalamin B12 pairs with CoQ10 and green tea polyphenols to fuel steady mental clarity without afternoon crashes.',
      meta: 'Found in Daily Spark · Zero Synthetic Caffeine'
    },
    {
      id: 'acv',
      label: 'Raw ACV + Probiotics',
      dose: '1,000mg + 2B CFU',
      title: 'All the Benefits of ACV, None of the Burn',
      desc: 'Unfiltered apple cider vinegar with "the Mother" combined with heat-resistant Bacillus Coagulans probiotics that actually survive stomach acid to reach your gut.',
      meta: 'Found in Gut Glow · Gentle on Tooth Enamel'
    },
    {
      id: 'elderberry',
      label: 'Black Elderberry',
      dose: '300mg (64:1 Extract)',
      title: 'Concentrated Anthocyanin Defense',
      desc: 'Cold-pressed European Sambucus Nigra elderberries paired with organic acerola cherry vitamin C and lichen-sourced vegan D3 for daily immune resilience.',
      meta: 'Found in Shield Up · Lab Tested for Heavy Metals'
    }
  ];

  // --- Initial Verified Reviews ---
  const INITIAL_REVIEWS = [
    {
      id: 'r1',
      product: 'dream-berry',
      productName: 'Dream Berry',
      name: 'Zara M.',
      location: 'Lahore',
      rating: 5,
      title: 'First vitamin jar I have ever finished!',
      text: 'Usually my vitamins sit half-empty for months. Dream Berry tastes like real blackberry jam and I fall asleep in 25 minutes without feeling heavy the next morning.',
      date: '2 days ago'
    },
    {
      id: 'r2',
      product: 'daily-spark',
      productName: 'Daily Spark',
      name: 'Daniel R.',
      location: 'Austin, TX',
      rating: 5,
      title: 'Replaced my second afternoon coffee',
      text: 'The lime & blood orange flavor is unreal. Gives me clean focus through 3pm meetings with zero jitters. Already on my third subscription refill.',
      date: '5 days ago'
    },
    {
      id: 'r3',
      product: 'gut-glow',
      productName: 'Gut Glow',
      name: 'Sana T.',
      location: 'Karachi',
      rating: 5,
      title: 'Zero vinegar burn, huge difference in bloating',
      text: 'I hated drinking liquid ACV. These green apple gummies taste like a crisp treat and my post-lunch bloating dropped noticeably in week two. Love that they are 100% vegan pectin.',
      date: '1 week ago'
    },
    {
      id: 'r4',
      product: 'shield-up',
      productName: 'Shield Up',
      name: 'Hannah K.',
      location: 'London',
      rating: 5,
      title: 'Whole household is hooked on Shield Up',
      text: 'The ruby elderberry & hibiscus flavor is tart, not overly sweet. Knowing every batch is third-party lab tested gives me total peace of mind.',
      date: '2 weeks ago'
    },
    {
      id: 'r5',
      product: 'dream-berry',
      productName: 'Dream Berry',
      name: 'Bilal A.',
      location: 'Islamabad',
      rating: 5,
      title: 'Subtle, restful sleep every single night',
      text: 'Packaging looks gorgeous on my nightstand and the subscribe & save 20% deal is super easy to manage. Highly recommend the Sleep + Energy bundle.',
      date: '2 weeks ago'
    },
    {
      id: 'r6',
      product: 'daily-spark',
      productName: 'Daily Spark',
      name: 'Maya P.',
      location: 'Toronto',
      rating: 4,
      title: 'Delicious and genuinely effective',
      text: 'Love the clean ingredient panel and low sugar. Only wish the jar came in a 90-day jumbo size because I look forward to taking them every morning.',
      date: '3 weeks ago'
    }
  ];

  // --- FAQ Data ---
  const FAQS = [
    {
      q: 'Are Verdant gummies 100% vegan and halal-friendly?',
      a: 'Yes! Every Verdant formula is crafted with 100% plant-based organic citrus pectin — zero pork or beef gelatin, zero animal derivatives, and zero alcohol-based extracts.'
    },
    {
      q: 'How does Subscribe & Save 20% work?',
      a: 'When you choose Subscribe & Save, you immediately get 20% off every jar and automatic refills every 30, 45, or 60 days. There are no contracts — you can pause, skip a month, swap flavors, or cancel anytime in one click.'
    },
    {
      q: 'What is the 30-Day Empty-Jar Taste Guarantee?',
      a: 'Try your gummies for a full 30 days. If you don’t love the taste or notice a difference in your daily ritual, email us for a 100% refund — even if the jar is empty.'
    },
    {
      q: 'Can I take multiple Verdant gummies together?',
      a: 'Absolutely! Our formulas are specifically designed to stack safely. Most customers take Daily Spark + Gut Glow in the morning, Shield Up midday, and Dream Berry 30 minutes before sleep.'
    },
    {
      q: 'Do you offer Cash on Delivery and international shipping?',
      a: 'Yes — we offer fast tracked shipping worldwide plus Cash on Delivery (COD) and local digital wallets for orders in Pakistan. Orders over $50 (Rs. 13,900) ship completely free.'
    }
  ];

  // --- Application State ---
  const state = {
    currency: localStorage.getItem('verdant_currency') || 'USD',
    filter: 'all',
    search: '',
    cardPlans: {}, // productId -> 'subscribe' | 'onetime'
    cart: JSON.parse(localStorage.getItem('verdant_cart') || '[]'),
    promoCode: localStorage.getItem('verdant_promo') || '',
    bundleSelection: ['dream-berry', 'daily-spark'],
    quizStep: 0,
    quizAnswers: {
      goals: ['sleep', 'energy'],
      timing: 'morning',
      flavor: 'berry'
    },
    activeIngredient: 'pectin',
    reviewFilter: 'all',
    reviews: JSON.parse(localStorage.getItem('verdant_reviews') || 'null') || INITIAL_REVIEWS,
    orders: JSON.parse(localStorage.getItem('verdant_orders') || '[]'),
    checkoutStep: 1,
    checkoutData: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postal: '',
      country: 'Pakistan',
      delivery: 'standard',
      payment: 'cod'
    }
  };

  PRODUCTS.forEach(p => {
    state.cardPlans[p.id] = 'subscribe'; // Subscribe & Save default
  });

  // --- Currency & Formatting Helpers ---
  function formatMoney(usdAmount) {
    if (state.currency === 'PKR') {
      const pkr = Math.round(usdAmount * PKR_RATE);
      return `Rs. ${pkr.toLocaleString('en-US')}`;
    }
    return `$${usdAmount.toFixed(2)}`;
  }

  function getUnitPrice(product, plan) {
    if (plan === 'subscribe') return +(product.price * (1 - SUB_DISCOUNT)).toFixed(2);
    if (plan === 'bundle25') return +(product.price * 0.75).toFixed(2);
    if (plan === 'bundle15') return +(product.price * 0.85).toFixed(2);
    return product.price;
  }

  function saveCart() {
    localStorage.setItem('verdant_cart', JSON.stringify(state.cart));
    localStorage.setItem('verdant_promo', state.promoCode);
  }

  // --- Toast Notification ---
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3000);
  }

  // --- Render Product Catalog ---
  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    const q = state.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter(p => {
      const matchesCat = state.filter === 'all' || p.category === state.filter;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.flavor.toLowerCase().includes(q) ||
        p.shortBenefit.toLowerCase().includes(q) ||
        p.highlights.some(h => h.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px 16px; color:var(--muted);">No gummies matched "${state.search}". Try searching "sleep", "B12", or "elderberry".</div>`;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const plan = state.cardPlans[p.id] || 'subscribe';
      const activePrice = getUnitPrice(p, plan);
      const isSub = plan === 'subscribe';
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-card__media" data-open-pdp="${p.id}">
            <img src="${p.image}" alt="${p.name} — ${p.flavor} vegan gummies" loading="lazy" />
            <span class="product-tag ${p.tagStyle === 'berry' ? 'product-tag--berry' : ''}">${p.tag}</span>
            <button type="button" class="quick-view-btn" data-open-pdp="${p.id}">Quick View</button>
          </div>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span>${p.categoryLabel} · ${p.flavor}</span>
              <span class="product-card__rating">★ ${p.rating}</span>
            </div>
            <h3 class="product-card__title" data-open-pdp="${p.id}">${p.name}</h3>
            <p class="product-card__benefit">${p.shortBenefit}</p>

            <div class="plan-toggle" role="group" aria-label="Purchase plan for ${p.name}">
              <button type="button" class="plan-option ${isSub ? 'is-active' : ''}" data-set-plan="${p.id}:subscribe">
                Subscribe
                <small>Save 20%</small>
              </button>
              <button type="button" class="plan-option ${!isSub ? 'is-active' : ''}" data-set-plan="${p.id}:onetime">
                One-Time
                <small style="color:var(--muted);">30-day jar</small>
              </button>
            </div>

            <div class="product-card__footer">
              <div class="price-block">
                <span class="price-current">${formatMoney(activePrice)}</span>
                ${isSub ? `<span class="price-compare">${formatMoney(p.price)}</span>` : `<span style="font-size:0.75rem;color:var(--muted);">60 gummies</span>`}
              </div>
              <button type="button" class="btn btn--primary btn--sm" data-add-card="${p.id}">
                Add to Bag
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // --- Cart Operations ---
  function addToCart(productId, plan = 'subscribe', qty = 1, frequency = 'Every 30 days') {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(item => item.productId === productId && item.plan === plan);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        productId,
        plan,
        frequency: plan === 'subscribe' ? frequency : '',
        qty
      });
    }
    saveCart();
    renderCart();
    openCart();
    showToast(`Added ${product.name} to your bag`);
  }

  function updateCartQty(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveCart();
    renderCart();
  }

  function toggleCartItemPlan(index) {
    const item = state.cart[index];
    if (!item) return;
    item.plan = item.plan === 'subscribe' ? 'onetime' : 'subscribe';
    item.frequency = item.plan === 'subscribe' ? 'Every 30 days' : '';
    saveCart();
    renderCart();
    showToast(item.plan === 'subscribe' ? 'Switched to Subscribe & Save 20%!' : 'Switched to One-Time Purchase');
  }

  function getCartMetrics() {
    let rawSubtotal = 0;
    let subtotal = 0;
    let count = 0;

    state.cart.forEach(item => {
      const p = PRODUCTS.find(x => x.id === item.productId);
      if (!p) return;
      rawSubtotal += p.price * item.qty;
      subtotal += getUnitPrice(p, item.plan) * item.qty;
      count += item.qty;
    });

    let promoDiscount = 0;
    const code = state.promoCode.trim().toUpperCase();
    if (code === 'VERDANT20') promoDiscount = +(subtotal * 0.20).toFixed(2);
    else if (code === 'WELCOME15') promoDiscount = +(subtotal * 0.15).toFixed(2);

    const afterPromo = Math.max(0, +(subtotal - promoDiscount).toFixed(2));
    const freeShippingUnlocked = afterPromo >= FREE_SHIPPING_USD;
    const shipping = count === 0 ? 0 : (freeShippingUnlocked ? 0 : 6);
    const totalSavings = +(rawSubtotal - afterPromo).toFixed(2);

    return {
      count,
      rawSubtotal,
      subtotal: +subtotal.toFixed(2),
      promoDiscount,
      afterPromo,
      shipping,
      total: +(afterPromo + shipping).toFixed(2),
      freeShippingUnlocked,
      remainingForFreeShip: Math.max(0, +(FREE_SHIPPING_USD - afterPromo).toFixed(2)),
      totalSavings
    };
  }

  function renderCart() {
    const m = getCartMetrics();
    document.getElementById('header-cart-count').textContent = m.count;
    document.getElementById('drawer-cart-count').textContent = m.count;

    // Free Shipping Bar
    const fillPct = Math.min(100, (m.afterPromo / FREE_SHIPPING_USD) * 100);
    document.getElementById('shipping-bar-fill').style.width = `${fillPct}%`;
    document.getElementById('shipping-bar-text').textContent = m.freeShippingUnlocked
      ? '✓ You unlocked FREE tracked shipping!'
      : `Add ${formatMoney(m.remainingForFreeShip)} more for FREE shipping`;

    // Items
    const container = document.getElementById('cart-items-container');
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <p style="font-size:1.1rem; color:var(--leaf); font-weight:700; margin-bottom:8px;">Your bag is empty</p>
          <p style="margin-bottom:20px;">Start with our bestselling Dream Berry or take the 30-second quiz to find your match.</p>
          <button type="button" class="btn btn--primary btn--sm" id="empty-cart-shop-btn">Browse Gummies</button>
        </div>
      `;
    } else {
      const itemsHtml = state.cart.map((item, idx) => {
        const p = PRODUCTS.find(x => x.id === item.productId);
        if (!p) return '';
        const unit = getUnitPrice(p, item.plan);
        const lineTotal = unit * item.qty;
        const planLabel =
          item.plan === 'subscribe' ? 'Subscribe & Save 20%' :
          item.plan === 'bundle25' ? 'Custom Bundle (25% Off)' :
          item.plan === 'bundle15' ? 'Custom Bundle (15% Off)' : 'One-Time Purchase';

        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div class="cart-item__top">
                <span class="cart-item__title">${p.name}</span>
                <button type="button" class="cart-item__remove" data-remove-cart="${idx}">Remove</button>
              </div>
              <div style="font-size:0.78rem; color:var(--muted);">${p.flavor}</div>
              <div class="cart-item__plan">
                <span style="font-weight:700; color:var(--berry);">${planLabel}</span>
                ${item.plan === 'onetime' ? `<button type="button" class="sub-switch-btn" data-toggle-cart-plan="${idx}">Save 20%</button>` : ''}
                ${item.plan === 'subscribe' ? `<button type="button" class="cart-item__remove" data-toggle-cart-plan="${idx}">One-time</button>` : ''}
              </div>
              <div class="cart-item__bottom">
                <div class="qty-control">
                  <button type="button" data-qty-cart="${idx}:-1" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-cart="${idx}:1" aria-label="Increase quantity">+</button>
                </div>
                <strong style="color:var(--leaf);">${formatMoney(lineTotal)}</strong>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Quick upsell for any product not in cart
      const missing = PRODUCTS.find(p => !state.cart.some(c => c.productId === p.id));
      const upsellHtml = missing ? `
        <div style="margin-top:20px; padding:14px; border-radius:12px; background:var(--cream); border:1px solid var(--border);">
          <div style="font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--berry); margin-bottom:8px;">Pair With Your Ritual</div>
          <div style="display:flex; align-items:center; gap:12px;">
            <img src="${missing.image}" alt="${missing.name}" style="width:52px; height:52px; border-radius:8px; object-fit:cover;" />
            <div style="flex:1;">
              <div style="font-weight:700; font-size:0.9rem; color:var(--leaf);">${missing.name}</div>
              <div style="font-size:0.78rem; color:var(--muted);">${missing.categoryLabel} · ${formatMoney(getUnitPrice(missing, 'subscribe'))}</div>
            </div>
            <button type="button" class="btn btn--outline btn--sm" data-upsell-add="${missing.id}">+ Add</button>
          </div>
        </div>
      ` : '';

      container.innerHTML = itemsHtml + upsellHtml;
    }

    // Totals
    const totalsEl = document.getElementById('cart-totals-container');
    totalsEl.innerHTML = `
      <div class="summary-line">
        <span>Subtotal</span>
        <span>${formatMoney(m.subtotal)}</span>
      </div>
      ${m.promoDiscount > 0 ? `
        <div class="summary-line" style="color:var(--berry); font-weight:700;">
          <span>Promo (${state.promoCode.toUpperCase()})</span>
          <span>−${formatMoney(m.promoDiscount)}</span>
        </div>
      ` : ''}
      <div class="summary-line">
        <span>Shipping</span>
        <span>${m.count === 0 ? formatMoney(0) : (m.shipping === 0 ? 'FREE' : formatMoney(m.shipping))}</span>
      </div>
      ${m.totalSavings > 0 ? `
        <div class="summary-line" style="color:var(--leaf); font-weight:700; font-size:0.84rem;">
          <span>Total You Save</span>
          <span>${formatMoney(m.totalSavings)}</span>
        </div>
      ` : ''}
      <div class="summary-line summary-line--total">
        <span>Estimated Total</span>
        <span>${formatMoney(m.total)}</span>
      </div>
    `;

    const checkoutBtn = document.getElementById('checkout-open-btn');
    checkoutBtn.disabled = m.count === 0;
  }

  // --- Interactive 3-Step Quiz ---
  function renderQuiz() {
    const el = document.getElementById('quiz-container');
    const step = state.quizStep;

    if (step === 0) {
      const goals = [
        { id: 'sleep', title: 'Deeper, Restful Sleep', sub: 'Fall asleep calmly and wake refreshed' },
        { id: 'energy', title: 'Clean Daily Energy', sub: 'Steady focus without afternoon crashes' },
        { id: 'gut', title: 'Calm Gut & Less Bloating', sub: 'Daily prebiotic & raw ACV support' },
        { id: 'immunity', title: 'Year-Round Immunity', sub: 'Antioxidant elderberry + vitamin C' }
      ];
      el.innerHTML = `
        <div class="quiz-progress">
          <div class="quiz-steps-indicator">
            <div class="quiz-bar is-filled"></div>
            <div class="quiz-bar"></div>
            <div class="quiz-bar"></div>
          </div>
          <span class="quiz-step-label">Step 1 of 3</span>
        </div>
        <h3 class="quiz-question">What are your top wellness goals right now?</h3>
        <p class="quiz-hint">Select 1 to 3 goals so we can tailor your daily stack.</p>
        <div class="quiz-options">
          ${goals.map(g => `
            <button type="button" class="quiz-option ${state.quizAnswers.goals.includes(g.id) ? 'is-selected' : ''}" data-quiz-goal="${g.id}">
              <strong>${g.title}</strong>
              <span>${g.sub}</span>
            </button>
          `).join('')}
        </div>
        <div class="quiz-nav">
          <span style="font-size:0.85rem; color:var(--muted);">${state.quizAnswers.goals.length} goal(s) selected</span>
          <button type="button" class="btn btn--primary" id="quiz-next-btn">Next Step →</button>
        </div>
      `;
    } else if (step === 1) {
      const timings = [
        { id: 'morning', title: 'Morning Coffee / Matcha Ritual', sub: 'I like taking vitamins with breakfast' },
        { id: 'midday', title: 'Midday Desk Reset', sub: 'Right after lunch for an afternoon lift' },
        { id: 'evening', title: 'Nightstand Wind-Down', sub: '30 minutes before bed' },
        { id: 'allday', title: 'Morning + Evening Split', sub: 'Energize early, unwind at night' }
      ];
      el.innerHTML = `
        <div class="quiz-progress">
          <div class="quiz-steps-indicator">
            <div class="quiz-bar is-filled"></div>
            <div class="quiz-bar is-filled"></div>
            <div class="quiz-bar"></div>
          </div>
          <span class="quiz-step-label">Step 2 of 3</span>
        </div>
        <h3 class="quiz-question">When are you most consistent with a daily habit?</h3>
        <p class="quiz-hint">We match your routine timing so your jars never sit half-finished.</p>
        <div class="quiz-options">
          ${timings.map(t => `
            <button type="button" class="quiz-option ${state.quizAnswers.timing === t.id ? 'is-selected' : ''}" data-quiz-timing="${t.id}">
              <strong>${t.title}</strong>
              <span>${t.sub}</span>
            </button>
          `).join('')}
        </div>
        <div class="quiz-nav">
          <button type="button" class="btn btn--ghost" id="quiz-prev-btn">← Back</button>
          <button type="button" class="btn btn--primary" id="quiz-next-btn">Next Step →</button>
        </div>
      `;
    } else if (step === 2) {
      const flavors = [
        { id: 'berry', title: 'Rich Wild Berries', sub: 'Blackberry, elderberry & hibiscus notes' },
        { id: 'citrus', title: 'Bright Zesty Citrus', sub: 'Fresh lime & blood orange sparkle' },
        { id: 'apple', title: 'Crisp Orchard Fruit', sub: 'Green apple & cooling garden mint' },
        { id: 'mix', title: 'Mix It Up!', sub: 'I love variety across my routine' }
      ];
      el.innerHTML = `
        <div class="quiz-progress">
          <div class="quiz-steps-indicator">
            <div class="quiz-bar is-filled"></div>
            <div class="quiz-bar is-filled"></div>
            <div class="quiz-bar is-filled"></div>
          </div>
          <span class="quiz-step-label">Step 3 of 3</span>
        </div>
        <h3 class="quiz-question">Which fruit flavor profile sounds most like a treat?</h3>
        <p class="quiz-hint">Every jar uses real fruit juice and botanical extracts.</p>
        <div class="quiz-options">
          ${flavors.map(f => `
            <button type="button" class="quiz-option ${state.quizAnswers.flavor === f.id ? 'is-selected' : ''}" data-quiz-flavor="${f.id}">
              <strong>${f.title}</strong>
              <span>${f.sub}</span>
            </button>
          `).join('')}
        </div>
        <div class="quiz-nav">
          <button type="button" class="btn btn--ghost" id="quiz-prev-btn">← Back</button>
          <button type="button" class="btn btn--berry" id="quiz-next-btn">See My Custom Routine →</button>
        </div>
      `;
    } else {
      // Results Step
      const chosenGoals = state.quizAnswers.goals.length ? state.quizAnswers.goals : ['sleep', 'energy'];
      const recs = PRODUCTS.filter(p => chosenGoals.includes(p.category)).slice(0, 3);
      const rawTotal = recs.reduce((s, p) => s + p.price, 0);
      const bundlePrice = +(rawTotal * 0.75).toFixed(2);

      el.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <span class="eyebrow" style="margin:0;">Your Personalized Verdant Stack</span>
          <button type="button" class="btn btn--ghost btn--sm" id="quiz-restart-btn">Retake Quiz</button>
        </div>
        <h3 class="quiz-question">We matched ${recs.length} ${recs.length === 1 ? 'formula' : 'formulas'} for your daily ritual</h3>
        <p class="quiz-hint">Bundle all ${recs.length} together and unlock <strong>25% off</strong> + our 30-day taste guarantee.</p>

        <div class="quiz-results-grid">
          ${recs.map(p => `
            <div class="quiz-rec-item">
              <img src="${p.image}" alt="${p.name}" />
              <div style="font-size:0.75rem; font-weight:700; color:var(--berry);">${p.categoryLabel}</div>
              <h4>${p.name}</h4>
              <p>${p.shortBenefit}</p>
              <div style="margin-top:auto; font-size:0.85rem; font-weight:700; color:var(--leaf);">
                ${formatMoney(p.price * 0.75)} <span style="text-decoration:line-through; color:var(--muted); font-weight:500;">${formatMoney(p.price)}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="quiz-bundle-bar">
          <div>
            <div style="font-size:0.82rem; color:var(--lime); font-weight:700;">QUIZ EXCLUSIVE · SAVE 25%</div>
            <div style="font-family:var(--font-serif); font-size:1.5rem;">
              ${formatMoney(bundlePrice)} <span style="font-size:0.95rem; text-decoration:line-through; opacity:0.65;">${formatMoney(rawTotal)}</span>
            </div>
          </div>
          <button type="button" class="btn btn--lime" id="quiz-add-all-btn">
            Add My Routine to Bag →
          </button>
        </div>
      `;
    }
  }

  // --- Bundle Builder ---
  function renderBundleBuilder() {
    const picker = document.getElementById('bundle-picker-grid');
    picker.innerHTML = PRODUCTS.map(p => {
      const selected = state.bundleSelection.includes(p.id);
      return `
        <div class="bundle-item ${selected ? 'is-selected' : ''}">
          <img src="${p.image}" alt="${p.name}" />
          <div class="bundle-item__info">
            <h4>${p.name}</h4>
            <p>${p.categoryLabel} · ${formatMoney(p.price)}</p>
            <button type="button" class="btn ${selected ? 'btn--primary' : 'btn--outline'} btn--sm" data-bundle-toggle="${p.id}">
              ${selected ? '✓ In Stack' : '+ Add to Stack'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    const count = state.bundleSelection.length;
    const discountRate = count >= 3 ? 0.25 : count === 2 ? 0.15 : 0;
    const pct = Math.min(100, (count / 3) * 100);

    document.getElementById('bundle-meter-fill').style.width = `${pct}%`;
    document.getElementById('bundle-meter-label').textContent =
      count >= 3
        ? '✓ Max Savings Unlocked: 25% OFF + Free Priority Shipping!'
        : count === 2
          ? '15% OFF Unlocked! Add 1 more jar for 25% OFF'
          : `Add ${2 - count} more ${2 - count === 1 ? 'jar' : 'jars'} to unlock 15% OFF`;

    const slotsEl = document.getElementById('bundle-slots');
    const items = state.bundleSelection.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    let slotsHtml = items.map(p => `
      <div class="bundle-slot">
        <span><strong>${p.name}</strong> (${p.categoryLabel})</span>
        <button type="button" class="cart-item__remove" data-bundle-toggle="${p.id}">Remove</button>
      </div>
    `).join('');

    for (let i = items.length; i < 3; i++) {
      slotsHtml += `<div class="bundle-slot bundle-slot--empty">Slot ${i + 1} — Pick a gummy jar</div>`;
    }
    slotsEl.innerHTML = slotsHtml;

    const raw = items.reduce((s, p) => s + p.price, 0);
    const saved = +(raw * discountRate).toFixed(2);
    const final = +(raw - saved).toFixed(2);

    document.getElementById('bundle-totals').innerHTML = `
      <div class="bundle-totals__row">
        <span>Jars Selected (${count})</span>
        <span>${formatMoney(raw)}</span>
      </div>
      <div class="bundle-totals__row" style="color:var(--berry); font-weight:700;">
        <span>Bundle Savings (${Math.round(discountRate * 100)}%)</span>
        <span>−${formatMoney(saved)}</span>
      </div>
      <div class="bundle-totals__row bundle-totals__row--final">
        <span>Bundle Total</span>
        <span>${formatMoney(final)}</span>
      </div>
    `;

    const addBtn = document.getElementById('add-bundle-btn');
    addBtn.disabled = count < 2;
    addBtn.textContent = count < 2 ? 'Select at least 2 jars' : `Add ${count}-Jar Bundle (${formatMoney(final)})`;
  }

  // --- Ingredient Explorer ---
  function renderIngredients() {
    const tabsEl = document.getElementById('ingredient-tabs');
    const panelEl = document.getElementById('ingredient-panel');
    const active = INGREDIENTS.find(i => i.id === state.activeIngredient) || INGREDIENTS[0];

    tabsEl.innerHTML = INGREDIENTS.map(i => `
      <button type="button" class="ingredient-tab ${i.id === active.id ? 'is-active' : ''}" data-ingredient="${i.id}">
        ${i.label}
      </button>
    `).join('');

    panelEl.innerHTML = `
      <span class="ingredient-panel__dose">${active.dose}</span>
      <h3>${active.title}</h3>
      <p>${active.desc}</p>
      <div class="ingredient-panel__meta">✦ ${active.meta}</div>
    `;
  }

  // --- Reviews ---
  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    const list = state.reviewFilter === 'all'
      ? state.reviews
      : state.reviews.filter(r => r.product === state.reviewFilter);

    const totalCount = 12476 + state.reviews.length;
    document.getElementById('review-count-label').textContent = `Based on ${totalCount.toLocaleString('en-US')} verified reviews`;

    grid.innerHTML = list.map(r => `
      <article class="review-card">
        <div class="review-card__top">
          <span class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
          <span class="verified-pill">✓ Verified Buyer</span>
        </div>
        <h4>${r.title}</h4>
        <p>“${r.text}”</p>
        <div class="review-card__author">
          <span><strong>${r.name}</strong>${r.location ? ` · ${r.location}` : ''}</span>
          <span>${r.productName} · ${r.date}</span>
        </div>
      </article>
    `).join('');
  }

  // --- FAQ ---
  function renderFaq() {
    const list = document.getElementById('faq-list');
    list.innerHTML = FAQS.map((item, i) => `
      <div class="faq-item ${i === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span>${item.q}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-content">${item.a}</div>
      </div>
    `).join('');
  }

  // --- Product Detail Modal (PDP) ---
  function openPdpModal(productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;

    let selectedPlan = 'subscribe';
    let qty = 1;
    let frequency = 'Every 30 days';

    document.getElementById('pdp-title').textContent = `${p.name} — ${p.categoryLabel}`;
    const body = document.getElementById('pdp-body');

    function drawPdp() {
      const subPrice = getUnitPrice(p, 'subscribe');
      const activePrice = selectedPlan === 'subscribe' ? subPrice : p.price;

      body.innerHTML = `
        <div class="pdp-grid">
          <div class="pdp-media">
            <img src="${p.image}" alt="${p.name}" />
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="eyebrow" style="margin:0;">${p.flavor}</span>
              <span class="stars">★★★★★ <small style="color:var(--muted);">(${p.reviewsCount.toLocaleString()})</small></span>
            </div>
            <h2 style="font-size:2rem; margin-bottom:10px;">${p.name}</h2>
            <p style="margin:0 0 16px; color:var(--ink-soft); font-size:0.95rem;">${p.shortBenefit}</p>

            <ul style="margin-bottom:18px; font-size:0.88rem; color:var(--leaf); display:flex; flex-direction:column; gap:6px;">
              ${p.highlights.map(h => `<li>✓ ${h}</li>`).join('')}
            </ul>

            <div class="pdp-plan-card ${selectedPlan === 'subscribe' ? 'is-selected' : ''}" id="pdp-opt-sub">
              <div class="pdp-plan-card__head">
                <span>● Subscribe &amp; Save 20%</span>
                <span>${formatMoney(subPrice)} <small style="text-decoration:line-through; color:var(--muted);">${formatMoney(p.price)}</small></span>
              </div>
              <div style="font-size:0.8rem; color:var(--muted); margin-top:4px;">Pause, skip, or cancel anytime. 30-day taste guarantee.</div>
              ${selectedPlan === 'subscribe' ? `
                <select id="pdp-freq" style="margin-top:10px; width:100%; padding:8px 10px; border-radius:8px; border:1px solid var(--border); background:#fff; font-size:0.84rem;">
                  <option ${frequency === 'Every 30 days' ? 'selected' : ''}>Every 30 days</option>
                  <option ${frequency === 'Every 45 days' ? 'selected' : ''}>Every 45 days</option>
                  <option ${frequency === 'Every 60 days' ? 'selected' : ''}>Every 60 days</option>
                </select>
              ` : ''}
            </div>

            <div class="pdp-plan-card ${selectedPlan === 'onetime' ? 'is-selected' : ''}" id="pdp-opt-once">
              <div class="pdp-plan-card__head">
                <span>○ One-Time Purchase</span>
                <span>${formatMoney(p.price)}</span>
              </div>
              <div style="font-size:0.8rem; color:var(--muted); margin-top:4px;">${p.servings}</div>
            </div>

            <div style="display:flex; gap:12px; align-items:center; margin-top:16px;">
              <div class="qty-control" style="height:46px;">
                <button type="button" id="pdp-qty-minus" style="height:100%; width:38px;">−</button>
                <span style="min-width:34px;">${qty}</span>
                <button type="button" id="pdp-qty-plus" style="height:100%; width:38px;">+</button>
              </div>
              <button type="button" class="btn btn--primary" style="flex:1;" id="pdp-add-btn">
                Add to Bag · ${formatMoney(activePrice * qty)}
              </button>
            </div>

            <div class="pdp-facts">
              <strong>Supplement Facts</strong> <span style="color:var(--muted);">(${p.dosage})</span>
              <table class="facts-table">
                ${p.facts.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
              </table>
            </div>
          </div>
        </div>
      `;

      body.querySelector('#pdp-opt-sub').addEventListener('click', (e) => {
        if (e.target.id === 'pdp-freq') return;
        selectedPlan = 'subscribe';
        drawPdp();
      });
      body.querySelector('#pdp-opt-once').addEventListener('click', () => {
        selectedPlan = 'onetime';
        drawPdp();
      });
      const freqEl = body.querySelector('#pdp-freq');
      if (freqEl) {
        freqEl.addEventListener('change', () => { frequency = freqEl.value; });
      }
      body.querySelector('#pdp-qty-minus').addEventListener('click', () => {
        qty = Math.max(1, qty - 1);
        drawPdp();
      });
      body.querySelector('#pdp-qty-plus').addEventListener('click', () => {
        qty += 1;
        drawPdp();
      });
      body.querySelector('#pdp-add-btn').addEventListener('click', () => {
        closeAllOverlays();
        addToCart(p.id, selectedPlan, qty, frequency);
      });
    }

    drawPdp();
    openModal('pdp-modal');
  }

  // --- 3-Step Working Checkout Flow ---
  function renderCheckout() {
    const body = document.getElementById('checkout-body');
    const m = getCartMetrics();
    const d = state.checkoutData;
    const step = state.checkoutStep;
    const expressFee = d.delivery === 'express' ? 8 : 0;
    const finalTotal = +(m.total + expressFee).toFixed(2);

    const stepBar = step <= 3 ? `
      <div class="checkout-steps">
        <div class="checkout-step-pill ${step === 1 ? 'is-active' : step > 1 ? 'is-done' : ''}">1. Shipping</div>
        <div class="checkout-step-pill ${step === 2 ? 'is-active' : step > 2 ? 'is-done' : ''}">2. Delivery</div>
        <div class="checkout-step-pill ${step === 3 ? 'is-active' : ''}">3. Payment</div>
      </div>
    ` : '';

    if (step === 1) {
      body.innerHTML = `
        ${stepBar}
        <form id="checkout-step1-form">
          <div class="form-grid">
            <div class="form-field">
              <label for="co-name">Full Name</label>
              <input id="co-name" type="text" required value="${d.fullName}" placeholder="e.g. Ali Hassan" />
            </div>
            <div class="form-field">
              <label for="co-email">Email Address</label>
              <input id="co-email" type="email" required value="${d.email}" placeholder="you@example.com" />
            </div>
            <div class="form-field">
              <label for="co-phone">Phone / WhatsApp</label>
              <input id="co-phone" type="tel" required value="${d.phone}" placeholder="+92 300 1234567" />
            </div>
            <div class="form-field">
              <label for="co-country">Country</label>
              <select id="co-country">
                <option ${d.country === 'Pakistan' ? 'selected' : ''}>Pakistan</option>
                <option ${d.country === 'United States' ? 'selected' : ''}>United States</option>
                <option ${d.country === 'United Kingdom' ? 'selected' : ''}>United Kingdom</option>
                <option ${d.country === 'United Arab Emirates' ? 'selected' : ''}>United Arab Emirates</option>
                <option ${d.country === 'Canada' ? 'selected' : ''}>Canada</option>
              </select>
            </div>
            <div class="form-field form-field--full">
              <label for="co-address">Street Address</label>
              <input id="co-address" type="text" required value="${d.address}" placeholder="House #, Street, Area" />
            </div>
            <div class="form-field">
              <label for="co-city">City</label>
              <input id="co-city" type="text" required value="${d.city}" placeholder="Lahore / Karachi / Islamabad" />
            </div>
            <div class="form-field">
              <label for="co-postal">Postal Code</label>
              <input id="co-postal" type="text" required value="${d.postal}" placeholder="54000" />
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
            <strong style="color:var(--leaf);">Total: ${formatMoney(m.total)}</strong>
            <button type="submit" class="btn btn--primary">Continue to Delivery →</button>
          </div>
        </form>
      `;

      body.querySelector('#checkout-step1-form').addEventListener('submit', (e) => {
        e.preventDefault();
        d.fullName = body.querySelector('#co-name').value.trim();
        d.email = body.querySelector('#co-email').value.trim();
        d.phone = body.querySelector('#co-phone').value.trim();
        d.country = body.querySelector('#co-country').value;
        d.address = body.querySelector('#co-address').value.trim();
        d.city = body.querySelector('#co-city').value.trim();
        d.postal = body.querySelector('#co-postal').value.trim();
        state.checkoutStep = 2;
        renderCheckout();
      });
    } else if (step === 2) {
      body.innerHTML = `
        ${stepBar}
        <h4 style="font-size:1.2rem; margin-bottom:14px;">Choose your delivery speed</h4>
        <div class="radio-card ${d.delivery === 'standard' ? 'is-selected' : ''}" data-co-delivery="standard">
          <div>
            <strong>Tracked Standard Shipping</strong>
            <div style="font-size:0.84rem; color:var(--muted);">3–5 business days · Temperature-protected mailer</div>
          </div>
          <strong>${m.shipping === 0 ? 'FREE' : formatMoney(m.shipping)}</strong>
        </div>

        <div class="radio-card ${d.delivery === 'express' ? 'is-selected' : ''}" data-co-delivery="express">
          <div>
            <strong>Express Priority Courier</strong>
            <div style="font-size:0.84rem; color:var(--muted);">1–2 business days · Priority dispatch</div>
          </div>
          <strong>+${formatMoney(8)}</strong>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:24px;">
          <button type="button" class="btn btn--ghost" id="co-back-1">← Back</button>
          <button type="button" class="btn btn--primary" id="co-next-3">Continue to Payment →</button>
        </div>
      `;

      body.querySelectorAll('[data-co-delivery]').forEach(card => {
        card.addEventListener('click', () => {
          d.delivery = card.dataset.coDelivery;
          renderCheckout();
        });
      });
      body.querySelector('#co-back-1').addEventListener('click', () => {
        state.checkoutStep = 1;
        renderCheckout();
      });
      body.querySelector('#co-next-3').addEventListener('click', () => {
        state.checkoutStep = 3;
        renderCheckout();
      });
    } else if (step === 3) {
      body.innerHTML = `
        ${stepBar}
        <h4 style="font-size:1.2rem; margin-bottom:14px;">Select Payment Method</h4>
        <div class="radio-card ${d.payment === 'cod' ? 'is-selected' : ''}" data-co-pay="cod">
          <div>
            <strong>Cash on Delivery (COD)</strong>
            <div style="font-size:0.84rem; color:var(--muted);">Pay in cash when your parcel arrives at your doorstep</div>
          </div>
          <span>💵</span>
        </div>

        <div class="radio-card ${d.payment === 'card' ? 'is-selected' : ''}" data-co-pay="card">
          <div>
            <strong>Credit / Debit Card (Demo)</strong>
            <div style="font-size:0.84rem; color:var(--muted);">Visa, Mastercard, or UnionPay</div>
          </div>
          <span>💳</span>
        </div>

        <div class="radio-card ${d.payment === 'wallet' ? 'is-selected' : ''}" data-co-pay="wallet">
          <div>
            <strong>EasyPaisa / JazzCash / Apple Pay (Demo)</strong>
            <div style="font-size:0.84rem; color:var(--muted);">Instant mobile wallet checkout</div>
          </div>
          <span>📱</span>
        </div>

        <div class="order-receipt">
          <div style="font-weight:700; color:var(--leaf); margin-bottom:8px;">Order Summary (${m.count} items)</div>
          <div class="summary-line"><span>Ship to:</span><span>${d.fullName}, ${d.city}</span></div>
          <div class="summary-line"><span>Items Subtotal:</span><span>${formatMoney(m.afterPromo)}</span></div>
          <div class="summary-line"><span>Shipping:</span><span>${(m.shipping + expressFee) === 0 ? 'FREE' : formatMoney(m.shipping + expressFee)}</span></div>
          <div class="summary-line summary-line--total" style="margin-bottom:0;">
            <span>Total Due:</span>
            <span>${formatMoney(finalTotal)}</span>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px;">
          <button type="button" class="btn btn--ghost" id="co-back-2">← Back</button>
          <button type="button" class="btn btn--berry" id="co-place-order">Place Order · ${formatMoney(finalTotal)}</button>
        </div>
      `;

      body.querySelectorAll('[data-co-pay]').forEach(card => {
        card.addEventListener('click', () => {
          d.payment = card.dataset.coPay;
          renderCheckout();
        });
      });
      body.querySelector('#co-back-2').addEventListener('click', () => {
        state.checkoutStep = 2;
        renderCheckout();
      });
      body.querySelector('#co-place-order').addEventListener('click', () => {
        const orderId = 'VRD-' + Math.floor(100000 + Math.random() * 900000);
        const orderRecord = {
          id: orderId,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          customer: d.fullName,
          city: `${d.city}, ${d.country}`,
          payment: d.payment.toUpperCase(),
          totalUsd: finalTotal,
          items: state.cart.map(ci => {
            const p = PRODUCTS.find(x => x.id === ci.productId);
            return { name: p ? p.name : ci.productId, qty: ci.qty, plan: ci.plan };
          })
        };
        state.orders.unshift(orderRecord);
        localStorage.setItem('verdant_orders', JSON.stringify(state.orders));
        state.cart = [];
        state.promoCode = '';
        saveCart();
        renderCart();
        state.lastOrder = orderRecord;
        state.checkoutStep = 4;
        renderCheckout();
        showToast(`Order ${orderId} confirmed!`);
      });
    } else {
      const ord = state.lastOrder;
      body.innerHTML = `
        <div class="order-confirm-box">
          <div class="order-check">✓</div>
          <h2 style="font-size:2rem; margin-bottom:8px;">Thank you, ${ord.customer}!</h2>
          <p style="color:var(--muted); margin:0 0 18px;">Your Verdant gummies are being freshly packed. Confirmation sent to <strong>${state.checkoutData.email}</strong>.</p>
          <div class="order-receipt">
            <div class="summary-line"><span>Order Number:</span><strong>${ord.id}</strong></div>
            <div class="summary-line"><span>Date:</span><span>${ord.date}</span></div>
            <div class="summary-line"><span>Destination:</span><span>${ord.city}</span></div>
            <div class="summary-line"><span>Payment:</span><span>${ord.payment}</span></div>
            <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border);">
              ${ord.items.map(i => `<div class="summary-line"><span>${i.qty}× ${i.name}</span><span style="color:var(--muted);">${i.plan}</span></div>`).join('')}
            </div>
            <div class="summary-line summary-line--total" style="margin-bottom:0;">
              <span>Total Paid / Due</span>
              <span>${formatMoney(ord.totalUsd)}</span>
            </div>
          </div>
          <button type="button" class="btn btn--primary" data-close-modal="checkout-modal">Continue Shopping</button>
        </div>
      `;
    }
  }

  // --- Orders History Modal ---
  function renderOrdersModal() {
    const body = document.getElementById('orders-body');
    if (!state.orders.length) {
      body.innerHTML = `
        <div style="text-align:center; padding:32px 12px; color:var(--muted);">
          <p style="font-weight:700; color:var(--leaf); margin-bottom:6px;">No orders placed yet</p>
          <p style="margin:0;">Once you complete checkout, your order receipts and tracking IDs will appear right here.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = state.orders.map(o => `
      <div class="order-receipt" style="margin:0 0 14px;">
        <div class="summary-line">
          <strong>${o.id}</strong>
          <span class="verified-pill">Confirmed</span>
        </div>
        <div style="font-size:0.82rem; color:var(--muted); margin-bottom:8px;">${o.date} · ${o.city} · ${o.payment}</div>
        ${o.items.map(i => `<div style="font-size:0.86rem;">• ${i.qty}× ${i.name}</div>`).join('')}
        <div style="margin-top:8px; font-weight:800; color:var(--leaf);">Total: ${formatMoney(o.totalUsd)}</div>
      </div>
    `).join('');
  }

  // --- Overlay / Modal Helpers ---
  const overlay = document.getElementById('overlay');
  const cartDrawer = document.getElementById('cart-drawer');

  function openCart() {
    closeAllModalsOnly();
    overlay.classList.add('is-open');
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  function openModal(id) {
    closeCart();
    closeAllModalsOnly();
    overlay.classList.add('is-open');
    document.getElementById(id).classList.add('is-open');
  }

  function closeAllModalsOnly() {
    document.querySelectorAll('.modal.is-open').forEach(m => m.classList.remove('is-open'));
  }

  function closeAllOverlays() {
    closeCart();
    closeAllModalsOnly();
    overlay.classList.remove('is-open');
  }

  // --- Sync Currency Everywhere ---
  function updateCurrencyUI() {
    localStorage.setItem('verdant_currency', state.currency);
    document.querySelectorAll('.currency-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.currency === state.currency);
    });
    document.querySelectorAll('[data-free-ship-threshold]').forEach(el => {
      el.textContent = formatMoney(FREE_SHIPPING_USD);
    });
    renderCatalog();
    renderBundleBuilder();
    renderQuiz();
    renderCart();
  }

  // --- Global Event Delegation ---
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Currency buttons
    const currBtn = target.closest('.currency-btn');
    if (currBtn) {
      state.currency = currBtn.dataset.currency;
      updateCurrencyUI();
      showToast(`Prices switched to ${state.currency}`);
      return;
    }

    // Mobile Menu
    if (target.closest('#mobile-menu-btn')) {
      const nav = document.getElementById('mobile-nav');
      const isOpen = nav.classList.toggle('is-open');
      target.closest('#mobile-menu-btn').setAttribute('aria-expanded', String(isOpen));
      return;
    }
    if (target.closest('#mobile-nav a')) {
      document.getElementById('mobile-nav').classList.remove('is-open');
    }

    // Filter tabs (Catalog)
    const filterBtn = target.closest('.filter-tab[data-filter]');
    if (filterBtn) {
      state.filter = filterBtn.dataset.filter;
      document.querySelectorAll('.filter-tab[data-filter]').forEach(b => b.classList.remove('is-active'));
      filterBtn.classList.add('is-active');
      renderCatalog();
      return;
    }

    // Card Plan Toggle
    const planBtn = target.closest('[data-set-plan]');
    if (planBtn) {
      const [id, plan] = planBtn.dataset.setPlan.split(':');
      state.cardPlans[id] = plan;
      renderCatalog();
      return;
    }

    // Card Add to Bag
    const addCardBtn = target.closest('[data-add-card]');
    if (addCardBtn) {
      const id = addCardBtn.dataset.addCard;
      addToCart(id, state.cardPlans[id] || 'subscribe', 1);
      return;
    }

    // Open PDP Modal
    const pdpTrigger = target.closest('[data-open-pdp]');
    if (pdpTrigger) {
      openPdpModal(pdpTrigger.dataset.openPdp);
      return;
    }

    // Quiz Interactions
    const quizGoal = target.closest('[data-quiz-goal]');
    if (quizGoal) {
      const g = quizGoal.dataset.quizGoal;
      if (state.quizAnswers.goals.includes(g)) {
        if (state.quizAnswers.goals.length > 1) {
          state.quizAnswers.goals = state.quizAnswers.goals.filter(x => x !== g);
        }
      } else if (state.quizAnswers.goals.length < 3) {
        state.quizAnswers.goals.push(g);
      }
      renderQuiz();
      return;
    }
    const quizTiming = target.closest('[data-quiz-timing]');
    if (quizTiming) {
      state.quizAnswers.timing = quizTiming.dataset.quizTiming;
      renderQuiz();
      return;
    }
    const quizFlavor = target.closest('[data-quiz-flavor]');
    if (quizFlavor) {
      state.quizAnswers.flavor = quizFlavor.dataset.quizFlavor;
      renderQuiz();
      return;
    }
    if (target.closest('#quiz-next-btn')) {
      state.quizStep = Math.min(3, state.quizStep + 1);
      renderQuiz();
      return;
    }
    if (target.closest('#quiz-prev-btn')) {
      state.quizStep = Math.max(0, state.quizStep - 1);
      renderQuiz();
      return;
    }
    if (target.closest('#quiz-restart-btn')) {
      state.quizStep = 0;
      renderQuiz();
      return;
    }
    if (target.closest('#quiz-add-all-btn')) {
      const recs = PRODUCTS.filter(p => state.quizAnswers.goals.includes(p.category)).slice(0, 3);
      recs.forEach(p => {
        const existing = state.cart.find(c => c.productId === p.id && c.plan === 'bundle25');
        if (existing) existing.qty += 1;
        else state.cart.push({ productId: p.id, plan: 'bundle25', qty: 1, frequency: '' });
      });
      saveCart();
      renderCart();
      openCart();
      showToast('Custom Quiz Routine added with 25% OFF!');
      return;
    }

    // Bundle Builder Toggle & Add
    const bundleToggle = target.closest('[data-bundle-toggle]');
    if (bundleToggle) {
      const id = bundleToggle.dataset.bundleToggle;
      if (state.bundleSelection.includes(id)) {
        state.bundleSelection = state.bundleSelection.filter(x => x !== id);
      } else {
        state.bundleSelection.push(id);
      }
      renderBundleBuilder();
      return;
    }
    if (target.closest('#add-bundle-btn')) {
      const plan = state.bundleSelection.length >= 3 ? 'bundle25' : 'bundle15';
      state.bundleSelection.forEach(id => {
        const existing = state.cart.find(c => c.productId === id && c.plan === plan);
        if (existing) existing.qty += 1;
        else state.cart.push({ productId: id, plan, qty: 1, frequency: '' });
      });
      saveCart();
      renderCart();
      openCart();
      showToast('Custom Bundle added to your bag!');
      return;
    }

    // Ingredient Tabs
    const ingTab = target.closest('[data-ingredient]');
    if (ingTab) {
      state.activeIngredient = ingTab.dataset.ingredient;
      renderIngredients();
      return;
    }

    // Review Filters
    const revFilter = target.closest('[data-review-filter]');
    if (revFilter) {
      state.reviewFilter = revFilter.dataset.reviewFilter;
      document.querySelectorAll('[data-review-filter]').forEach(b => b.classList.remove('is-active'));
      revFilter.classList.add('is-active');
      renderReviews();
      return;
    }
    if (target.closest('#write-review-btn')) {
      openModal('review-modal');
      return;
    }

    // FAQ Accordion
    const faqBtn = target.closest('.faq-trigger');
    if (faqBtn) {
      const item = faqBtn.closest('.faq-item');
      const isOpen = item.classList.toggle('is-open');
      faqBtn.setAttribute('aria-expanded', String(isOpen));
      return;
    }

    // Cart Drawer Controls
    if (target.closest('#cart-open-btn')) {
      openCart();
      return;
    }
    if (target.closest('#cart-close-btn') || target === overlay) {
      closeAllOverlays();
      return;
    }
    if (target.closest('#empty-cart-shop-btn')) {
      closeAllOverlays();
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const qtyBtn = target.closest('[data-qty-cart]');
    if (qtyBtn) {
      const [idx, delta] = qtyBtn.dataset.qtyCart.split(':').map(Number);
      updateCartQty(idx, delta);
      return;
    }
    const remBtn = target.closest('[data-remove-cart]');
    if (remBtn) {
      state.cart.splice(Number(remBtn.dataset.removeCart), 1);
      saveCart();
      renderCart();
      return;
    }
    const togglePlanBtn = target.closest('[data-toggle-cart-plan]');
    if (togglePlanBtn) {
      toggleCartItemPlan(Number(togglePlanBtn.dataset.toggleCartPlan));
      return;
    }
    const upsellBtn = target.closest('[data-upsell-add]');
    if (upsellBtn) {
      addToCart(upsellBtn.dataset.upsellAdd, 'subscribe', 1);
      return;
    }

    // Checkout & Orders Modals
    if (target.closest('#checkout-open-btn')) {
      state.checkoutStep = 1;
      renderCheckout();
      openModal('checkout-modal');
      return;
    }
    if (target.closest('#orders-btn')) {
      renderOrdersModal();
      openModal('orders-modal');
      return;
    }
    const closeModalBtn = target.closest('[data-close-modal]');
    if (closeModalBtn) {
      closeAllOverlays();
      return;
    }
  });

  // Search Input
  document.getElementById('product-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  // Promo Code Form
  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('promo-input');
    const code = input.value.trim().toUpperCase();
    const fb = document.getElementById('promo-feedback');
    if (code === 'VERDANT20' || code === 'WELCOME15') {
      state.promoCode = code;
      saveCart();
      renderCart();
      fb.textContent = `✓ Code ${code} applied!`;
      fb.style.color = 'var(--leaf)';
    } else {
      fb.textContent = 'Invalid code. Try VERDANT20 or WELCOME15.';
      fb.style.color = 'var(--berry)';
    }
  });

  // Write a Review Form
  document.getElementById('review-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const prodId = document.getElementById('rev-product').value;
    const prod = PRODUCTS.find(p => p.id === prodId);
    const newRev = {
      id: 'r-' + Date.now(),
      product: prodId,
      productName: prod ? prod.name : 'Verdant',
      name: document.getElementById('rev-name').value.trim(),
      location: 'Verified Customer',
      rating: Number(document.getElementById('rev-rating').value),
      title: document.getElementById('rev-title').value.trim(),
      text: document.getElementById('rev-text').value.trim(),
      date: 'Just now'
    };
    state.reviews.unshift(newRev);
    localStorage.setItem('verdant_reviews', JSON.stringify(state.reviews));
    e.target.reset();
    closeAllOverlays();
    renderReviews();
    showToast('Thank you! Your review is now live.');
  });

  // Newsletter Signup
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('newsletter-msg');
    msg.textContent = '✓ Welcome! Use code WELCOME15 at checkout for 15% off.';
    e.target.reset();
  });

  // Escape Key closes modals/drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // --- Initial Render ---
  updateCurrencyUI();
  renderIngredients();
  renderReviews();
  renderFaq();
})();
