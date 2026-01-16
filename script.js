// --- 數據定義 ---
const CATEGORIES = [
    { id: 'health', name: '保健養身', icon: 'fa-heart-pulse' },
    { id: 'beauty', name: '美妝保養', icon: 'fa-sparkles' },
    { id: 'home', name: '居家生活', icon: 'fa-house-chimney' },
    { id: 'tech', name: '3C 好物', icon: 'fa-laptop' },
    { id: 'kitchen', name: '廚房選品', icon: 'fa-kitchen-set' },
    { id: 'outdoor', name: '外出用品', icon: 'fa-suitcase-rolling' },
    { id: 'new', name: '熱門新品', icon: 'fa-fire' },
    { id: 'editor', name: '編輯推薦', icon: 'fa-award' }
];

const PRODUCTS = [
    { id: 1, name: '極簡北歐風陶瓷香薰加濕器 - 質感白', price: 1280, rating: 4.9, category: 'home', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 2, name: '日本限定植萃舒緩沐浴組 - 薰衣草限定版', price: 850, rating: 4.8, category: 'beauty', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 3, name: '人體工學美姿調整坐墊 - 辦公室必備', price: 1580, rating: 4.7, category: 'health', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 4, name: '莫蘭迪色系氮化鎵快充頭 - 65W 超小體積', price: 990, rating: 4.9, category: 'tech', image: 'https://images.unsplash.com/photo-1614032134305-6a15a770732e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 5, name: '手工鍛造防沾大馬士革鋼廚刀 - 精裝盒版', price: 3200, rating: 4.8, category: 'kitchen', image: 'https://images.unsplash.com/photo-1593611664162-efca64338753?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 6, name: '輕量化防撥水摺疊旅行收納袋 - 三件組', price: 450, rating: 4.6, category: 'outdoor', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 7, name: '智能溫控微波爐專用加熱碗 - 陶瓷塗層', price: 680, rating: 4.5, category: 'kitchen', image: 'https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 8, name: '法式極簡棉麻桌巾 - 奶油色系 (140x180cm)', price: 420, rating: 4.9, category: 'home', image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 9, name: '無線藍牙降噪耳機 - 皮革質感限定款', price: 2980, rating: 4.8, category: 'tech', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 10, name: '有機冷壓初榨印加果油 - 250ml 玻璃瓶裝', price: 790, rating: 4.7, category: 'health', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbad8a0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 11, name: '專業級抗UV輕量口袋自動傘 - 防曬黑膠', price: 580, rating: 4.9, category: 'outdoor', image: 'https://images.unsplash.com/photo-1534065646193-41a4a4413e61?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 12, name: '深層活膚玻尿酸精華液 - 醫美術後可用', price: 1200, rating: 4.8, category: 'beauty', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
];

// --- 狀態管理 ---
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'default';

// --- DOM 元素選取 ---
const categoryGrid = document.getElementById('category-grid');
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const resetBtn = document.getElementById('reset-btn');
const emptyState = document.getElementById('empty-state');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const currentYearSpan = document.getElementById('current-year');

// --- 初始化 ---
function init() {
    renderCategories();
    renderProducts();
    setupEventListeners();
    currentYearSpan.textContent = new Date().getFullYear();
}

// --- 渲染分類 ---
function renderCategories() {
    categoryGrid.innerHTML = '';
    
    CATEGORIES.forEach(cat => {
        const card = document.createElement('div');
        card.className = `category-card ${currentFilter === cat.id ? 'active' : ''}`;
        card.innerHTML = `
            <i class="fa-solid ${cat.icon}"></i>
            <h4>${cat.name}</h4>
        `;
        card.onclick = () => {
            currentFilter = currentFilter === cat.id ? 'all' : cat.id;
            renderCategories();
            renderProducts();
        };
        categoryGrid.appendChild(card);
    });
}

// --- 渲染商品 ---
function renderProducts() {
    // 1. 過濾
    let filteredProducts = PRODUCTS.filter(p => {
        const matchesCategory = currentFilter === 'all' || p.category === currentFilter;
        const matchesSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // 2. 排序
    if (currentSort === 'low-high') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'high-low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    // 3. 畫面顯示
    productGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        filteredProducts.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                </div>
                <div class="product-info">
                    <div class="product-rating">
                        ${generateStars(p.rating)}
                    </div>
                    <h3 class="product-name">${p.name}</h3>
                    <div class="product-footer">
                        <span class="product-price">$${p.price.toLocaleString()}</span>
                        <button class="btn-check">查看好物</button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }
}

// --- 生成星等 ---
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fa-solid fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            stars += '<i class="fa-regular fa-star"></i>';
        }
    }
    return stars;
}

// --- 事件監聽 ---
function setupEventListeners() {
    // 搜尋輸入
    searchInput.oninput = (e) => {
        currentSearch = e.target.value;
        renderProducts();
    };

    // 排序選擇
    sortSelect.onchange = (e) => {
        currentSort = e.target.value;
        renderProducts();
    };

    // 重設按鈕
    resetBtn.onclick = () => {
        currentFilter = 'all';
        currentSearch = '';
        currentSort = 'default';
        searchInput.value = '';
        sortSelect.value = 'default';
        renderCategories();
        renderProducts();
    };

    // 手機版選單切換
    mobileMenuBtn.onclick = () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    };
}

// 啟動應用
document.addEventListener('DOMContentLoaded', init);
