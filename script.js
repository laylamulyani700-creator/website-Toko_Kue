// Data Produk - Menggunakan Array of Objects (Variabel & Tipe Data)
const daftarProduk = [
    {
        id: 1,
        nama: "ECLAIR CUP",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 22,
        gambar: "images/kue7 (9).jpg",
        deskripsiLengkap: "Eclair Cup lezat dengan isian krim vanila lembut dan lapisan cokelat ganache mengkilap. Cocok untuk hidangan penutup spesial Anda.",
        stok: 15,
        varian: ["Original", "Hazelnut"],
    },
    {
        id: 2,
        nama: "CREAM COOKIES",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 18,
        gambar: "images/kue7 (8).jpg",
        deskripsiLengkap: "Cookies renyah dengan isian krim manis yang meleleh di mulut. Hadir dalam varian rasa klasik dan mocha.",
        stok: 20,
        varian: ["Classic", "Mocha"],
    },
    {
        id: 3,
        nama: "GINGER SNAP",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 15,
        gambar: "images/kueniserz3.jpg",
        deskripsiLengkap: "Biskuit jahe pedas manis yang autentik. Dibuat dengan rempah-rempah pilihan. Cocok dinikmati bersama teh hangat.",
        stok: 10,
        varian: ["Spicy", "Less Sugar"],
    },
    {
        id: 4,
        nama: "CHOCOCHIP COOKIE",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 14,
        gambar: "images/kue7 (4).jpg",
        deskripsiLengkap: "Cookie klasik dengan potongan cokelat chip melimpah. Tekstur renyah di luar, lembut di dalam. Favorit semua usia.",
        stok: 25,
        varian: ["Milk Chocolate", "Dark Chocolate"],
    },
    {
        id: 5,
        nama: "RASPBERRY BUN",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 18,
        
        gambar: "images/bluberi.jpg", 
        deskripsiLengkap: "Roti lembut dengan isian selai raspberry segar yang sedikit asam, menciptakan keseimbangan rasa yang sempurna dan menyegarkan.",
        stok: 0, // Contoh produk habis
        varian: ["Small", "Large"],
    },
    {
        id: 6,
        nama: "FRUIT TART",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 16,
        gambar: "images/maca.jpg",
        deskripsiLengkap: "Tart renyah dengan isian krim vanila ringan dan topping aneka buah segar musiman. Ringan dan cocok untuk segala acara.",
        stok: 8,
        varian: ["Strawberry", "Mixed Berries"],
    },
    {
        id: 7,
        nama: "CHOCOLATE CRUNCH",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 19,
        gambar: "images/bolu.jpg",
        deskripsiLengkap: "Kue cokelat kaya rasa dengan lapisan *crunchy* di atasnya. Kenikmatan cokelat sejati untuk pecinta manis sejati.",
        stok: 18,
        varian: ["Standard", "Double Chocolate"],
    },
    {
        id: 8,
        nama: "CUSTARD BUN",
        kategori: "Cupcakes, Truffles, Chocolate",
        harga: 17,
        gambar: "images/kue diserz.jpg",
        deskripsiLengkap: "Roti manis lembut dengan isian krim custard klasik yang lumer di mulut. Selalu menjadi pilihan terbaik!",
        stok: 15,
        varian: ["Vanilla Custard", "Lemon Custard"],
    },
];

// Fungsi Utama: Menampilkan Produk di Halaman Index (Fungsi Function & Loop)
function tampilkanProduk() {
    const productGrid = document.querySelector('.cups-of-cuteness .product-grid');
    if (!productGrid) return; 

    productGrid.innerHTML = ''; 

    // Menggunakan forEach loop untuk mengulang setiap produk
    daftarProduk.forEach(produk => {
        const item = document.createElement('div');
        item.classList.add('product-item');
        item.dataset.productId = produk.id; 
        
        let hargaDisplay = `$${produk.harga}`;
        let statusStok = `<span style="color: green;">In Stock</span>`;

        // Struktur Kontrol (if/else if/else) dan Gerbang Logika (AND: &&)
        if (produk.stok < 10 && produk.stok > 0) {
            // Low Stock: Gunakan gerbang logika AND
            statusStok = `<span style="color: orange;">Low Stock (${produk.stok})</span>`;
        } else if (produk.stok === 0) { 
            // Sold Out
            hargaDisplay = `<del>$${produk.harga}</del>`;
            statusStok = `<span style="color: red;">Sold Out</span>`;
        }

        item.innerHTML = `
            <img src="${produk.gambar}" alt="${produk.nama}">
            <h4 class="product-name">${produk.nama}</h4>
            <p class="product-desc">${produk.kategori}</p>
            <span class="product-price">${hargaDisplay}</span>
            <p class="product-stock">${statusStok}</p>
        `;

        // Event DOM: Ketika produk di klik, alihkan ke halaman detail
        item.addEventListener('click', function() {
            // Alihkan ke detail.html dan kirim ID produk melalui URL
            window.location.href = `detail.html?id=${produk.id}`;
        });

        productGrid.appendChild(item);
    });
}

// Panggil fungsi ketika halaman selesai dimuat
document.addEventListener('DOMContentLoaded', tampilkanProduk);
// --- Icon interactions: show/hide panels when icons are clicked ---
document.addEventListener('DOMContentLoaded', function() {
    const icons = document.querySelectorAll('.nav-icons i');
    const nav = document.querySelector('.main-nav');

    // Create simple panels: search, user menu, cart
    const searchBox = document.createElement('div');
    searchBox.className = 'header-panel search-panel';
    searchBox.innerHTML = '<input type="text" class="search-input" placeholder="Cari produk..."> <button class="close-panel">×</button>';
    searchBox.style.display = 'none';
    document.body.appendChild(searchBox);

    const userBox = document.createElement('div');
    userBox.className = 'header-panel user-panel';
    userBox.innerHTML = '<a href="#profile">Profil</a><br><a href="#orders">Pesanan</a><br><button class="close-panel">Tutup</button>';
    userBox.style.display = 'none';
    document.body.appendChild(userBox);

    const cartBox = document.createElement('div');
    cartBox.className = 'header-panel cart-panel';
    cartBox.innerHTML = '<p>Keranjang kosong</p><button class="close-panel">Tutup</button>';
    cartBox.style.display = 'none';
    document.body.appendChild(cartBox);

    // Helper to close all panels
    function closeAllPanels() {
        [searchBox, userBox, cartBox].forEach(p => p.style.display = 'none');
        if (nav) nav.classList.remove('open');
    }

    // Click handlers
    icons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            const cls = Array.from(this.classList).find(c => c.startsWith('fa-'));
            // Close other panels first
            if (cls === 'fa-search') {
                const visible = searchBox.style.display === 'block';
                closeAllPanels();
                searchBox.style.display = visible ? 'none' : 'block';
                if (!visible) searchBox.querySelector('.search-input').focus();
            } else if (cls === 'fa-user-circle') {
                const visible = userBox.style.display === 'block';
                closeAllPanels();
                userBox.style.display = visible ? 'none' : 'block';
            } else if (cls === 'fa-shopping-bag') {
                const visible = cartBox.style.display === 'block';
                closeAllPanels();
                cartBox.style.display = visible ? 'none' : 'block';
            } else if (cls === 'fa-bars') {
                // toggle mobile nav
                const isOpen = nav && nav.classList.contains('open');
                closeAllPanels();
                if (nav) nav.classList.toggle('open', !isOpen);
            }
            e.stopPropagation();
        });
    });

    // Close panels when clicking outside
    document.addEventListener('click', function() {
        closeAllPanels();
    });

    // Prevent clicks inside panels from closing them
    [searchBox, userBox, cartBox].forEach(panel => {
        panel.addEventListener('click', function(e) { e.stopPropagation(); });
        const closeBtn = panel.querySelector('.close-panel');
        if (closeBtn) closeBtn.addEventListener('click', function() { panel.style.display = 'none'; });
    });
});

//pencarian
// Asumsi elemen sudah diambil dari DOM:
const searchBox = document.querySelector('.search-box');
const searchInputField = document.getElementById('searchInputField');
const searchIcon = document.getElementById('searchIcon');

searchIcon.addEventListener('click', function(e) {
    const visible = searchBox.style.display === 'block';
    closeAllPanels(); // Panggil fungsi penutup panel lain
    searchBox.style.display = visible ? 'none' : 'block';
    if (!visible) searchInputField.focus(); // Fokus otomatis
    e.stopPropagation();
});

searchInputField.addEventListener('keypress', function(e) {
    // Cek apakah tombol yang ditekan adalah 'Enter' (kode 13 atau 'Enter')
    if (e.key === 'Enter') {
        const query = searchInputField.value.trim(); // Ambil teks pencarian
        if (query) {
            // LAKUKAN PENCARIAN
            
            // Opsi A: Arahkan ke halaman hasil pencarian (Paling umum)
            // Mengirim query sebagai parameter URL
            window.location.href = `pencarian.html?q=${encodeURIComponent(query)}`;
            
            // Opsi B: Jalankan fungsi pencarian AJAX/Filter (Pencarian "Instan" di halaman yang sama)
            // searchProducts(query); 
            
            // Tutup kotak pencarian setelah submit
            searchBox.style.display = 'none'; 
        }
    }
});


//TAMBAHKAN DIKERANJANG
// Ambil elemen dari DOM
const addToCartBtn = document.getElementById('addToCartBtn');
const quantityInput = document.getElementById('quantityInput'); 
const variantButtons = document.querySelectorAll('.variant-btn');

let selectedVariant = null; // Variabel global untuk melacak varian yang dipilih


// PILIHAN VARIAN
variantButtons.forEach(button => {
    button.addEventListener('click', function() {
        
        // 1. Hapus kelas 'selected' dari semua tombol varian (untuk deseleksi)
        variantButtons.forEach(btn => btn.classList.remove('selected'));
        
        // 2. Tambahkan kelas 'selected' ke tombol yang baru diklik
        this.classList.add('selected');
        
        // 3. Simpan nilai varian yang dipilih
        // Nilai diambil dari atribut data-variant="[nama varian]"
        selectedVariant = this.getAttribute('data-variant');
    });
});


// TAMBAH KE KERANJANG
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', function(e) {
        e.preventDefault(); // Mencegah aksi form submit standar
        
        // 1. Ambil Data
        const quantity = parseInt(quantityInput.value);

        // Data statis produk (Anda harus mengatur ini secara dinamis per halaman produk)
        const productData = {
            id: 'eclair-cup-1', 
            name: 'Eclair Cup Lezat',
            price: 19.80, // Harga Spesial
        };

        // 2. Validasi
        if (quantity <= 0 || isNaN(quantity)) {
            alert('Mohon masukkan jumlah produk yang valid (minimal 1).');
            return;
        }

        if (selectedVariant === null) {
            alert('Mohon pilih salah satu varian produk (Original atau Hazelnut).');
            return;
        }
        
        // 3. Persiapan Item Keranjang
        const cartItem = {
            productId: productData.id,
            productName: productData.name,
            variant: selectedVariant,
            price: productData.price,
            quantity: quantity
        };

        // 4. Perbarui Keranjang di Local Storage
        // Ambil keranjang yang sudah ada, atau buat array kosong jika belum ada
        let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

        // Cari apakah item dengan ID dan Varian yang sama sudah ada di keranjang
        const existingItemIndex = cart.findIndex(item => 
            item.productId === cartItem.productId && item.variant === cartItem.variant
        );

        if (existingItemIndex > -1) {
            // Jika DITEMUKAN, perbarui (tambahkan) kuantitas yang sudah ada
            cart[existingItemIndex].quantity += quantity;
        } else {
            // Jika TIDAK DITEMUKAN, tambahkan item baru
            cart.push(cartItem);
        }

        // Simpan keranjang yang sudah diperbarui kembali ke Local Storage
        localStorage.setItem('shoppingCart', JSON.stringify(cart));

        // 5. Umpan Balik Pengguna
        alert(`${quantity} ${cartItem.productName} (${selectedVariant}) berhasil ditambahkan ke keranjang!`);
        
        // Opsional: Reset input jumlah ke 1 setelah penambahan
        quantityInput.value = 1;
        
    });
}
