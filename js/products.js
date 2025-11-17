document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');

    // Tải sản phẩm từ tệp JSON
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            displayProducts(products);
        })
        .catch(error => console.error('Lỗi khi tải sản phẩm:', error));

    // Hiển thị sản phẩm trên trang
    function displayProducts(products) {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'group relative flex flex-col overflow-hidden rounded-lg bg-white/5 border border-white/10 transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20';
            productCard.innerHTML = `
                <div class="relative overflow-hidden bg-gray-800 p-4">
                    <img class="w-full h-48 object-contain transition-transform duration-300 group-hover:scale-110" src="${product.image}" alt="${product.name}">
                    ${product.original_price ? `<span class="absolute top-4 left-4 bg-primary text-background-dark text-xs font-bold px-2 py-1 rounded-full">-20%</span>` : ''}
                </div>
                <div class="flex flex-col p-4 flex-grow">
                    <h4 class="text-white font-bold text-lg">${product.name}</h4>
                    <p class="text-white/60 text-sm mb-4">${product.category}</p>
                    <div class="flex items-baseline gap-2 mt-auto">
                        <p class="text-primary font-bold text-2xl">${formatPrice(product.price)}</p>
                        ${product.original_price ? `<p class="text-white/40 line-through text-lg">${formatPrice(product.original_price)}</p>` : ''}
                    </div>
                </div>
                <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark/80 to-transparent flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
                    <button class="add-to-cart-btn flex-grow py-3 px-4 bg-primary text-background-dark font-bold rounded-full text-sm" data-id="${product.id}">Thêm vào giỏ</button>
                    <button class="p-3 bg-white/10 text-white rounded-full"><span class="material-symbols-outlined">visibility</span></button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // Định dạng giá tiền
    function formatPrice(price) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    }
});
