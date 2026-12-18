// Adapter Axios in-memory dengan data dummy untuk seluruh endpoint frontend.

const now = new Date();
const daysAgo = (d) => new Date(now.getTime() - d * 86400000).toISOString();

let products = [
  { id: 1, sku: '8998866200011', barcode: '8998866200011', name: 'Indomie Goreng Original 85g', category: 'Makanan Instan', price: 3200, cost_price: 2700, stock: 145, stock_alfiamart1: 85, stock_alfiamart2: 60, unit: 'pcs', is_active: true },
  { id: 2, sku: '8996001301012', barcode: '8996001301012', name: 'Beras Ramos Setra 5kg', category: 'Sembako', price: 74500, cost_price: 68000, stock: 28, stock_alfiamart1: 16, stock_alfiamart2: 12, unit: 'sak', is_active: true },
  { id: 3, sku: '8992761112013', barcode: '8992761112013', name: 'Minyak Goreng Bimoli 2L', category: 'Sembako', price: 37500, cost_price: 34000, stock: 42, stock_alfiamart1: 24, stock_alfiamart2: 18, unit: 'pouch', is_active: true },
  { id: 4, sku: '8993175551014', barcode: '8993175551014', name: 'Gula Pasir Gulaku 1kg', category: 'Sembako', price: 17500, cost_price: 15500, stock: 54, stock_alfiamart1: 30, stock_alfiamart2: 24, unit: 'pcs', is_active: true },
  { id: 5, sku: '8996001600015', barcode: '8996001600015', name: 'Aqua Air Mineral 600ml', category: 'Minuman', price: 3500, cost_price: 2500, stock: 190, stock_alfiamart1: 110, stock_alfiamart2: 80, unit: 'botol', is_active: true },
  { id: 6, sku: '8992745123016', barcode: '8992745123016', name: 'Teh Botol Sosro Kotak 250ml', category: 'Minuman', price: 4500, cost_price: 3600, stock: 96, stock_alfiamart1: 56, stock_alfiamart2: 40, unit: 'pcs', is_active: true },
  { id: 7, sku: '8991002101017', barcode: '8991002101017', name: 'Kopi Kapal Api Special 165g', category: 'Minuman', price: 16500, cost_price: 14200, stock: 38, stock_alfiamart1: 20, stock_alfiamart2: 18, unit: 'pcs', is_active: true },
  { id: 8, sku: '8998009010018', barcode: '8998009010018', name: 'Susu Ultra Milk Coklat 1L', category: 'Minuman', price: 19800, cost_price: 17200, stock: 32, stock_alfiamart1: 18, stock_alfiamart2: 14, unit: 'kotak', is_active: true },
  { id: 9, sku: '8999999001019', barcode: '8999999001019', name: 'Sabun Mandi Lifebuoy Merah 110g', category: 'Perawatan Diri', price: 4800, cost_price: 3900, stock: 65, stock_alfiamart1: 35, stock_alfiamart2: 30, unit: 'pcs', is_active: true },
  { id: 10, sku: '8999999002020', barcode: '8999999002020', name: 'Deterjen Rinso Anti Noda 770g', category: 'Kebutuhan Rumah', price: 24500, cost_price: 21000, stock: 26, stock_alfiamart1: 14, stock_alfiamart2: 12, unit: 'pcs', is_active: true },
  { id: 11, sku: '8991234003021', barcode: '8991234003021', name: 'Telur Ayam Negeri 1kg', category: 'Sembako', price: 29000, cost_price: 26000, stock: 18, stock_alfiamart1: 10, stock_alfiamart2: 8, unit: 'kg', is_active: true },
  { id: 12, sku: '8998989004022', barcode: '8998989004022', name: 'Chitato Sapi Panggang 68g', category: 'Snack', price: 11500, cost_price: 9500, stock: 44, stock_alfiamart1: 24, stock_alfiamart2: 20, unit: 'pcs', is_active: true },
];

let transactions = [
  {
    id: 101,
    client_id: 'TX-20261218-001',
    invoice_number: 'INV-20261218-001',
    branch: 'alfiamart1',
    cashier: 'Kasir Alfiamart 1',
    cashier_name: 'Kasir Alfiamart 1',
    payment_method: 'cash',
    total: 118400,
    total_amount: 118400,
    cash_received: 120000,
    paid_amount: 120000,
    change_amount: 1600,
    occurred_at: daysAgo(0),
    created_at: daysAgo(0),
    items: [
      { product_id: 2, product_name: 'Beras Ramos Setra 5kg', qty: 1, unit_price: 74500, price: 74500, subtotal: 74500 },
      { product_id: 3, product_name: 'Minyak Goreng Bimoli 2L', qty: 1, unit_price: 37500, price: 37500, subtotal: 37500 },
      { product_id: 1, product_name: 'Indomie Goreng Original 85g', qty: 2, unit_price: 3200, price: 3200, subtotal: 6400 },
    ],
  },
  {
    id: 102,
    client_id: 'TX-20261218-002',
    invoice_number: 'INV-20261218-002',
    branch: 'alfiamart2',
    cashier: 'Kasir Alfiamart 2',
    cashier_name: 'Kasir Alfiamart 2',
    payment_method: 'qris',
    total: 55800,
    total_amount: 55800,
    cash_received: 55800,
    paid_amount: 55800,
    change_amount: 0,
    occurred_at: daysAgo(0),
    created_at: daysAgo(0),
    items: [
      { product_id: 8, product_name: 'Susu Ultra Milk Coklat 1L', qty: 2, unit_price: 19800, price: 19800, subtotal: 39600 },
      { product_id: 7, product_name: 'Kopi Kapal Api Special 165g', qty: 1, unit_price: 16500, price: 16500, subtotal: 16500 },
    ],
  },
  {
    id: 103,
    client_id: 'TX-20261217-003',
    invoice_number: 'INV-20261217-003',
    branch: 'alfiamart1',
    cashier: 'Kasir Alfiamart 1',
    cashier_name: 'Kasir Alfiamart 1',
    payment_method: 'transfer',
    bank_name: 'BRI',
    total: 71000,
    total_amount: 71000,
    cash_received: 71000,
    paid_amount: 71000,
    change_amount: 0,
    occurred_at: daysAgo(1),
    created_at: daysAgo(1),
    items: [
      { product_id: 4, product_name: 'Gula Pasir Gulaku 1kg', qty: 2, unit_price: 17500, price: 17500, subtotal: 35000 },
      { product_id: 10, product_name: 'Deterjen Rinso Anti Noda 770g', qty: 1, unit_price: 24500, price: 24500, subtotal: 24500 },
      { product_id: 12, product_name: 'Chitato Sapi Panggang 68g', qty: 1, unit_price: 11500, price: 11500, subtotal: 11500 },
    ],
  },
  {
    id: 104,
    client_id: 'TX-20261216-004',
    invoice_number: 'INV-20261216-004',
    branch: 'alfiamart2',
    cashier: 'Kasir Alfiamart 2',
    cashier_name: 'Kasir Alfiamart 2',
    payment_method: 'cash',
    total: 43500,
    total_amount: 43500,
    cash_received: 50000,
    paid_amount: 50000,
    change_amount: 6500,
    occurred_at: daysAgo(2),
    created_at: daysAgo(2),
    items: [
      { product_id: 11, product_name: 'Telur Ayam Negeri 1kg', qty: 1, unit_price: 29000, price: 29000, subtotal: 29000 },
      { product_id: 5, product_name: 'Aqua Air Mineral 600ml', qty: 2, unit_price: 3500, price: 3500, subtotal: 7000 },
      { product_id: 6, product_name: 'Teh Botol Sosro Kotak 250ml', qty: 1, unit_price: 4500, price: 4500, subtotal: 4500 },
    ],
  },
];

let paymentSettings = {
  cash: true,
  qris: true,
  transfer: true,
  qris_image_url: '',
};

let users = [
  { id: 1, name: 'Owner SRC Alfiamart', username: 'owner', role: 'owner', branch: 'all' },
  { id: 2, name: 'Kasir Alfiamart 1', username: 'alfiamartsatu', role: 'kasir', branch: 'alfiamart1' },
  { id: 3, name: 'Kasir Alfiamart 2', username: 'alfiamartdua', role: 'kasir', branch: 'alfiamart2' },
];

let banners = [
  { id: 1, title: 'Promo Sembako Hemat', subtitle: 'Stok lengkap harga selalu sama dengan kasir', active: true },
  { id: 2, title: 'Belanja Praktis di SRC Alfiamart', subtitle: 'Tersedia pembayaran Tunai, QRIS, dan Transfer', active: true },
];

function ok(config, data, status = 200, meta) {
  return Promise.resolve({
    data: meta ? { success: true, data, meta } : { success: true, data },
    status,
    statusText: 'OK',
    headers: {},
    config,
  });
}

function parseBody(config) {
  if (!config.data) return {};
  if (typeof config.data === 'string') {
    try { return JSON.parse(config.data); } catch { return {}; }
  }
  return config.data;
}

export function dummyAdapter(config) {
  const method = (config.method || 'get').toLowerCase();
  const rawUrl = (config.url || '').split('?')[0];
  const path = rawUrl.replace(/^\/api\/v1/, '');
  const params = config.params || {};
  const body = parseBody(config);

  // Auth
  if (path === '/auth/me' || path === '/auth/login') {
    return ok(config, { user: users[0], token: 'dummy-owner-token', ...users[0] });
  }

  // Catalog categories
  if (path === '/catalog/categories') {
    const cats = [...new Set(products.map((p) => p.category))].map((category) => ({
      category,
      count: products.filter((p) => p.category === category).length,
    }));
    return ok(config, cats);
  }

  // Products & Catalog
  if (path === '/products' || path === '/catalog') {
    if (method === 'get') {
      let list = [...products];
      if (params.q) {
        const q = String(params.q).toLowerCase();
        list = list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
      }
      if (params.category) {
        list = list.filter((p) => p.category === params.category);
      }
      const page = Number(params.page) || 1;
      const limit = Number(params.limit) || 50;
      const total = list.length;
      const items = list.slice((page - 1) * limit, page * limit);
      return ok(config, items, 200, {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      });
    }
    if (method === 'post') {
      const nextId = Math.max(0, ...products.map((p) => p.id)) + 1;
      const created = { id: nextId, is_active: true, stock: 0, stock_alfiamart1: 0, stock_alfiamart2: 0, ...body };
      products = [created, ...products];
      return ok(config, created, 201);
    }
  }

  if (path === '/products/import' && method === 'post') {
    const rows = Array.isArray(body.rows) ? body.rows : [];
    return ok(config, { imported: rows.length });
  }

  const productPriceHistoryMatch = path.match(/^\/products\/(\d+)\/price-history$/);
  if (productPriceHistoryMatch) {
    const pid = Number(productPriceHistoryMatch[1]);
    const prod = products.find((p) => p.id === pid) || products[0];
    return ok(config, [
      { id: 1, product_id: pid, old_price: prod.price - 500, new_price: prod.price, changed_at: daysAgo(3), changed_by: 'Owner' },
    ]);
  }

  if (path.match(/^\/price-history\/\d+\/revert$/) && method === 'post') {
    return ok(config, { reverted: true });
  }

  const productIdMatch = path.match(/^\/products\/(\d+)$/);
  if (productIdMatch) {
    const pid = Number(productIdMatch[1]);
    if (method === 'patch' || method === 'put') {
      products = products.map((p) => (p.id === pid ? { ...p, ...body } : p));
      return ok(config, products.find((p) => p.id === pid));
    }
    if (method === 'delete') {
      products = products.filter((p) => p.id !== pid);
      return ok(config, { deleted: true });
    }
  }

  // Transactions
  if (path === '/transactions' && method === 'get') {
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 20;
    const items = transactions.slice((page - 1) * limit, page * limit);
    return ok(config, items, 200, {
      page,
      limit,
      total: transactions.length,
      totalPages: Math.max(1, Math.ceil(transactions.length / limit)),
    });
  }

  if (path === '/transactions/batch' && method === 'post') {
    const incoming = Array.isArray(body.transactions) ? body.transactions : [];
    const created = incoming.map((t, idx) => ({
      id: Date.now() + idx,
      invoice_number: `INV-DUMMY-${Date.now() + idx}`,
      created_at: new Date().toISOString(),
      ...t,
    }));
    transactions = [...created, ...transactions];
    return ok(config, { synced: created.length, transactions: created });
  }

  if (path === '/transactions/export') {
    return ok(config, transactions);
  }

  const txIdMatch = path.match(/^\/transactions\/(\d+)$/);
  if (txIdMatch) {
    const tid = Number(txIdMatch[1]);
    if (method === 'get') return ok(config, transactions.find((t) => t.id === tid) || transactions[0]);
    if (method === 'put' || method === 'patch') {
      transactions = transactions.map((t) => (t.id === tid ? { ...t, ...body } : t));
      return ok(config, transactions.find((t) => t.id === tid));
    }
    if (method === 'delete') {
      transactions = transactions.filter((t) => t.id !== tid);
      return ok(config, { deleted: true });
    }
  }

  // Summaries / Analytics
  if (path === '/summaries') {
    const totalRevenue = transactions.reduce((sum, t) => sum + (t.total_amount || 0), 0);
    return ok(config, {
      period: params.period || 'hari_ini',
      generated_at: new Date().toISOString(),
      summary: 'Penjualan hari ini menunjukkan performa positif dengan peningkatan omzet sebesar 12,5% dibanding periode sebelumnya. Kategori Sembako dan Minuman menjadi kontributor utama transaksi di Alfiamart 1 dan Alfiamart 2.',
      facts: {
        transactions: 48,
        total_items: 164,
        revenue: totalRevenue + 2598300,
        revenue_change_pct: 12.5,
        top_products: products.slice(0, 5).map((p, i) => ({
          sku: p.sku,
          name: p.name,
          qty: 45 - i * 7,
        })),
      },
      total_revenue: totalRevenue,
      total_transactions: transactions.length,
      total_profit: Math.round(totalRevenue * 0.18),
      total_products: products.length,
      low_stock_count: products.filter((p) => p.stock < 30).length,
      daily_sales: [
        { date: daysAgo(4).slice(0, 10), revenue: 420000, transactions: 12 },
        { date: daysAgo(3).slice(0, 10), revenue: 515000, transactions: 15 },
        { date: daysAgo(2).slice(0, 10), revenue: 389000, transactions: 11 },
        { date: daysAgo(1).slice(0, 10), revenue: 642000, transactions: 19 },
        { date: daysAgo(0).slice(0, 10), revenue: totalRevenue, transactions: transactions.length },
      ],
      top_products: products.slice(0, 5).map((p, i) => ({
        id: p.id,
        name: p.name,
        qty_sold: 45 - i * 7,
        revenue: (45 - i * 7) * p.price,
      })),
    });
  }

  // AI Assistant
  if (path === '/chat' && method === 'post') {
    const answerText = `Berdasarkan data toko saat ini, terdapat ${products.length} produk aktif dengan ${transactions.length} transaksi terbaru. Produk terlaris adalah Indomie Goreng Original 85g dan Beras Ramos Setra 5kg.`;
    return ok(config, {
      answer: answerText,
      reply: answerText,
      message: { role: 'assistant', content: answerText },
      sources: [
        { id: 'sales-summary', title: 'Ringkasan Penjualan Hari Ini', type: 'analytics' },
        { id: 'product-catalog', title: 'Katalog Produk Aktif', type: 'database' },
      ],
      session_id: body.session_id || 'dummy-session',
    });
  }

  if (path.startsWith('/chat/sessions/')) {
    return ok(config, {
      messages: [
        {
          role: 'user',
          content: 'Bagaimana performa penjualan toko hari ini dan produk apa yang paling laris?',
        },
        {
          role: 'assistant',
          content: 'Penjualan hari ini berjalan sangat baik dengan total 48 transaksi dan omzet Rp 2.887.000 (+12,5%). Produk terlaris saat ini adalah Indomie Goreng Original 85g, Beras Ramos Setra 5kg, dan Minyak Goreng Bimoli 2L.',
          sources: [
            { id: 'sales-summary', title: 'Ringkasan Penjualan Hari Ini', type: 'analytics' },
            { id: 'inventory', title: 'Stok Cabang Alfiamart 1 & 2', type: 'database' },
          ],
        },
      ],
    });
  }

  // Payment settings
  if (path === '/payment-settings') {
    if (method === 'put') paymentSettings = { ...paymentSettings, ...body };
    return ok(config, paymentSettings);
  }

  // Banners
  if (path === '/banners') {
    if (method === 'put' && Array.isArray(body.banners)) banners = body.banners;
    return ok(config, banners);
  }

  // Users
  if (path === '/users') {
    return ok(config, users);
  }
  const userIdMatch = path.match(/^\/users\/(\d+)$/);
  if (userIdMatch && method === 'patch') {
    const uid = Number(userIdMatch[1]);
    users = users.map((u) => (u.id === uid ? { ...u, ...body } : u));
    return ok(config, users.find((u) => u.id === uid));
  }

  return ok(config, {});
}
