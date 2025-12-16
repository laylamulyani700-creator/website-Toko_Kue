

// Fungsi untuk menghitung diskon (Fungsi Function)
const hitungDiskon = function(hargaAsli, persentaseDiskon) {
    return (hargaAsli * (1 - persentaseDiskon)).toFixed(2);
};

// Cart helper: get and save cart in localStorage
function getCart() {
    try {
        const raw = localStorage.getItem('cart');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Transaction helpers: get and save transactions in localStorage
function getTransactions() {
    try {
        const raw = localStorage.getItem('transactions');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveTransactions(txns) {
    localStorage.setItem('transactions', JSON.stringify(txns));
}

function addTransaction(tx) {
    const txns = getTransactions();
    txns.push(tx);
    saveTransactions(txns);
}

function addToCart(product, quantity, variant) {
    const cart = getCart();
    const existing = cart.find(item => item.id === product.id && item.variant === variant);
    const qty = Math.max(1, Number(quantity) || 1);
    if (existing) {
        existing.quantity = Math.min(existing.quantity + qty, product.stok);
    } else {
        cart.push({
            id: product.id,
            nama: product.nama,
            harga: product.harga,
            hargaDiskon: Number(hitungDiskon(product.harga, 0.10)),
            gambar: product.gambar,
            variant: variant || null,
            quantity: Math.min(qty, product.stok)
        });
    }
    saveCart(cart);
    // Catat transaksi saat menambahkan ke keranjang
    try {
        const unitPrice = Number(hitungDiskon(product.harga, 0.10));
        const total = unitPrice * Math.min(qty, product.stok);
        const txn = {
            transactionId: Date.now(),
            productId: product.id,
            nama: product.nama,
            variant: variant || null,
            unitPrice: unitPrice,
            quantity: Math.min(qty, product.stok),
            total: total,
            type: 'add_to_cart',
            timestamp: new Date().toISOString()
        };
        addTransaction(txn);
    } catch (e) {
        console.error('Gagal mencatat transaksi', e);
    }
}

// Fungsi Utama: Mengambil ID dari URL dan Menampilkan Detail
function tampilkanDetailProduk() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const detailContainer = document.getElementById('product-detail-container');
    const diskon = 0.10; // 10%

    // Cek apakah ID ada
    if (!productId) {
        detailContainer.innerHTML = '<h2>Error: ID Produk tidak valid.</h2><p>Silakan <a href="index.html">kembali ke halaman utama</a>.</p>';
        return;
    }

    // Cari produk dalam array daftarProduk 
    const produkDetail = daftarProduk.find(p => p.id === productId);
    if (produkDetail) {
        // Ganti Judul Halaman
        document.getElementById('page-title').textContent = produkDetail.nama + " | Toko Roti Mama";

        // Hitung harga diskon (Penggunaan Fungsi dan Perhitungan Number)
        const hargaDiskon = hitungDiskon(produkDetail.harga, diskon);
        
        // Pengecekan Stok
        let statusStok;
        if (produkDetail.stok > 0) {
            statusStok = `<span style="color: green;"><i class="fas fa-check-circle"></i> Tersedia (${produkDetail.stok} pcs)</span>`;
        } else {
            statusStok = `<span style="color: red;"><i class="fas fa-times-circle"></i> Habis</span>`;
        }
        
        // Buat daftar varian sebagai <select> sehingga user harus memilihnya
        const varianOptions = ['<option value="">Pilih varian</option>']
            .concat(produkDetail.varian.map(v => `<option value="${v}">${v}</option>`))
            .join('');

        // 3. Suntikkan HTML detail produk ke container
        detailContainer.innerHTML = `
            <div class="product-image-area">
                <img src="${produkDetail.gambar}" alt="${produkDetail.nama}">
            </div>
            <div class="product-info-area">
                <p class="category">${produkDetail.kategori.toUpperCase()}</p>
                <h1>${produkDetail.nama}</h1>
                <div class="price-section">
                    <span class="discounted-price">Harga Spesial: **$${hargaDiskon}**</span>
                    <span class="original-price"><del>$${produkDetail.harga}</del></span>
                    <span class="discount-badge">SAVE 10%</span>
                </div>
                
                <p class="description">${produkDetail.deskripsiLengkap}</p>
                
                <div class="stock-info">
                    <strong>Status Stok:</strong> ${statusStok}
                </div>

                <div class="variant-info">
                    <strong>Pilihan Varian:</strong>
                    <select class="variant-select">${varianOptions}</select>
                    <div class="variant-error" style="color: red; display: none; font-size: 0.9em; margin-top:4px;"></div>
                </div>

                <div class="actions">
                    <input type="number" value="1" min="1" max="${produkDetail.stok > 0 ? produkDetail.stok : 1}" ${produkDetail.stok === 0 ? 'disabled' : ''} class="quantity-input">
                    <button class="btn btn-primary" ${produkDetail.stok === 0 ? 'disabled' : ''}>TAMBAH KE KERANJANG</button>
                    <button class="btn btn-success checkout-btn" ${produkDetail.stok === 0 ? 'disabled' : ''}>CHECKOUT</button>
                </div>
                
                
            </div>
            
        `;
        // Pasang event listener untuk tombol "TAMBAH KE KERANJANG"
        const qtyInput = detailContainer.querySelector('.quantity-input');
        const variantSelect = detailContainer.querySelector('.variant-select');
        const variantError = detailContainer.querySelector('.variant-error');
        const addBtn = detailContainer.querySelector('.actions .btn-primary');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                if (produkDetail.stok === 0) return;
                const qty = parseInt(qtyInput.value, 10) || 1;
                const selectedVariant = variantSelect ? variantSelect.value : '';
                if (!selectedVariant) {
                    if (variantError) {
                        variantError.textContent = 'Silakan pilih varian terlebih dahulu.';
                        variantError.style.display = 'block';
                    } else {
                        alert('Silakan pilih varian terlebih dahulu.');
                    }
                    return;
                }
                // Reset error jika ada
                if (variantError) {
                    variantError.textContent = '';
                    variantError.style.display = 'none';
                }
                addToCart(produkDetail, qty, selectedVariant);
                window.location.href = 'keranjang.html';
            });
        }
        // Tombol Checkout: tambahkan ke keranjang lalu arahkan ke halaman checkout di keranjang
        const checkoutBtn = detailContainer.querySelector('.actions .checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (produkDetail.stok === 0) return;
                const qty = parseInt(qtyInput.value, 10) || 1;
                const selectedVariant = variantSelect ? variantSelect.value : '';
                if (!selectedVariant) {
                    if (variantError) {
                        variantError.textContent = 'Silakan pilih varian terlebih dahulu.';
                        variantError.style.display = 'block';
                    } else {
                        alert('Silakan pilih varian terlebih dahulu.');
                    }
                    return;
                }
                if (variantError) {
                    variantError.textContent = '';
                    variantError.style.display = 'none';
                }
                // Tambahkan ke keranjang terlebih dahulu
                addToCart(produkDetail, qty, selectedVariant);

                // PROSES CHECKOUT LANGSUNG: buat record penjualan (sale), kurangi stok, bersihkan cart
                try {
                    const unitPrice = Number(hitungDiskon(produkDetail.harga, 0.10));
                    const soldQty = Math.min(qty, produkDetail.stok);
                    const subtotal = unitPrice * soldQty;
                    const sale = {
                        saleId: 'sale-' + Date.now(),
                        items: [{
                            productId: produkDetail.id,
                            nama: produkDetail.nama,
                            variant: selectedVariant || null,
                            unitPrice: unitPrice,
                            quantity: soldQty
                        }],
                        subtotal: subtotal,
                        buyer: { name: 'Guest', phone: '' },
                        timestamp: new Date().toISOString()
                    };

                    // Simpan transaksi tipe 'sale'
                    const tx = {
                        transactionId: Date.now(),
                        type: 'sale',
                        sale: sale,
                        timestamp: new Date().toISOString()
                    };
                    addTransaction(tx);

                    // Kurangi stok di localStorage.daftarProduk jika tersedia, atau pada window.daftarProduk
                    try {
                        let produkList = JSON.parse(localStorage.getItem('daftarProduk')) || null;
                        if (!produkList && window.daftarProduk) {
                            produkList = window.daftarProduk.map(p => Object.assign({}, p));
                        }
                        if (produkList) {
                            const p = produkList.find(pp => pp.id == produkDetail.id);
                            if (p) {
                                p.stok = Math.max(0, (p.stok || 0) - soldQty);
                            }
                            localStorage.setItem('daftarProduk', JSON.stringify(produkList));
                        }
                    } catch (e) {
                        console.error('Gagal mengurangi stok pada checkout langsung', e);
                    }
                    localStorage.removeItem('cart');
                    localStorage.removeItem('shoppingCart');

                    // Arahkan ke halaman transaksi/struk
                    window.location.href = 'transactions.html?receipt=' + encodeURIComponent(sale.saleId);
                } catch (e) {
                    console.error('Gagal menyelesaikan checkout langsung', e);
                    alert('Terjadi kesalahan saat checkout. Silakan coba lagi.');
                }
            });
        }
    } else {
        detailContainer.innerHTML = '<h2>Produk Tidak Ditemukan</h2><p>Silakan pilih produk lain di <a href="index.html">Beranda</a>.</p>';
    }
}

document.addEventListener('DOMContentLoaded', tampilkanDetailProduk);
