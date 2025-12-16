(function (window) {
  'use strict';

  // Utility: format number to Rupiah
  function formatRupiah(amount) {
    return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
  }

  // Load cart supporting two keys for compatibility
  function loadCart() {
    try {
      const c1 = JSON.parse(localStorage.getItem('cart') || 'null');
      const c2 = JSON.parse(localStorage.getItem('shoppingCart') || 'null');
      if (Array.isArray(c1)) return c1;
      if (Array.isArray(c2))
        return c2.map(it => ({
          id: it.productId || it.id,
          nama: it.productName || it.name || it.nama,
          gambar: it.gambar || it.image || it.img,
          harga: it.harga || it.price || 0,
          hargaDiskon: it.hargaDiskon || it.harga || it.price || 0,
          variant: it.variant || null,
          quantity: it.quantity || it.qty || 1
        }));
    } catch (e) {
      console.error('loadCart error', e);
    }
    return [];
  }

  // Save canonical and legacy shapes
  function saveCartKey(cart) {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
      const legacy = cart.map(it => ({
        id: it.id,
        productId: it.id,
        name: it.nama || it.name,
        productName: it.nama || it.name,
        image: it.gambar || it.image,
        price: it.hargaDiskon || it.harga || it.price,
        quantity: it.quantity
      }));
      localStorage.setItem('shoppingCart', JSON.stringify(legacy));
    } catch (e) {
      console.error('saveCartKey error', e);
    }
  }

  // Render checkout form into .cart-summary aside
  function showCheckoutForm(subtotal) {
    const aside = document.querySelector('.cart-summary');
    if (!aside) return;
    aside.innerHTML = [
      '<h2>Checkout</h2>',
      `<div class="summary-row"><span>Subtotal</span><span id="cart-subtotal">${formatRupiah(subtotal)}</span></div>`,
      '<div class="summary-row"><span>Ongkos Kirim</span><span>Dihitung nanti</span></div>',
      `<div class="summary-row total"><span>Total</span><span id="cart-total">${formatRupiah(subtotal)}</span></div>`,
      '<h3>Informasi Pembeli</h3>',
      '<input type="text" id="buyer-name" placeholder="Nama Pembeli" style="width:100%;padding:8px;margin-bottom:8px;">',
      '<input type="text" id="buyer-phone" placeholder="No. Telp" style="width:100%;padding:8px;margin-bottom:8px;">',
      '<button id="confirm-sale" class="btn-checkout">Konfirmasi Penjualan</button>'
    ].join('');
    const btn = document.getElementById('confirm-sale');
    if (btn) btn.addEventListener('click', processSale);
  }

  // Process sale transaction, update stock, clear cart, save transaction
  function processSale() {
    try {
      const cart = loadCart();
      if (!cart || cart.length === 0) {
        alert('Keranjang kosong. Tidak ada yang dijual.');
        return;
      }
      const buyerName = (document.getElementById('buyer-name')?.value || '').trim();
      const buyerPhone = (document.getElementById('buyer-phone')?.value || '').trim();
      if (!buyerName) {
        alert('Masukkan nama pembeli.');
        return;
      }

      const subtotal = cart.reduce((s, it) => s + (Number(it.hargaDiskon || it.harga || it.price || 0) * Number(it.quantity || 0)), 0);
      const sale = {
        saleId: 'sale-' + Date.now(),
        items: cart.map(it => ({
          productId: it.id,
          nama: it.nama,
          variant: it.variant || null,
          unitPrice: Number(it.hargaDiskon || it.harga || it.price || 0),
          quantity: Number(it.quantity || 0)
        })),
        subtotal,
        buyer: { name: buyerName, phone: buyerPhone },
        timestamp: new Date().toISOString()
      };

      // Save transaction
      const txnsRaw = localStorage.getItem('transactions');
      const txns = txnsRaw ? JSON.parse(txnsRaw) : [];
      txns.push({
        transactionId: Date.now(),
        type: 'sale',
        sale,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('transactions', JSON.stringify(txns));

      // Reduce stock in daftarProduk if present
      let produkList = null;
      try {
        produkList = JSON.parse(localStorage.getItem('daftarProduk')) || null;
      } catch (e) {
        produkList = null;
      }
      if (!produkList && window.daftarProduk) {
        produkList = window.daftarProduk.map(p => Object.assign({}, p));
      }
      if (produkList) {
        sale.items.forEach(si => {
          const p = produkList.find(pp => pp.id == si.productId);
          if (p) p.stok = Math.max(0, (p.stok || 0) - si.quantity);
        });
        localStorage.setItem('daftarProduk', JSON.stringify(produkList));
      }

      // Clear cart
      localStorage.removeItem('cart');
      localStorage.removeItem('shoppingCart');

      alert('Penjualan berhasil dicatat. Terima kasih!');
      window.location.href = 'keranjang.html?receipt=' + encodeURIComponent(sale.saleId);
    } catch (e) {
      console.error('processSale error', e);
      alert('Terjadi kesalahan saat memproses penjualan.');
    }
  }

  window.checkout = {
    formatRupiah,
    loadCart,
    saveCartKey,
    showCheckoutForm,
    processSale
  };
})(window);