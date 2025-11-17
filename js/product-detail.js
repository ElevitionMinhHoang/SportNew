document.addEventListener('DOMContentLoaded', () => {
    const productDetailContainer = document.getElementById('product-detail-container');
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // Tải sản phẩm từ tệp JSON
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            const product = products.find(p => p.id === parseInt(productId));
            if (product) {
                displayProductDetails(product);
            } else {
                productDetailContainer.innerHTML = '<p class="text-white text-center">Không tìm thấy sản phẩm.</p>';
            }
        })
        .catch(error => console.error('Lỗi khi tải chi tiết sản phẩm:', error));

    // Hiển thị chi tiết sản phẩm
    function displayProductDetails(product) {
        productDetailContainer.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mt-6">
                <div class="flex flex-col-reverse md:flex-row gap-4">
                    <div class="flex md:flex-col gap-3 justify-center md:justify-start">
                        <img class="w-16 h-16 object-cover rounded-lg cursor-pointer border-2 border-primary" src="${product.image}" alt="Running shoe side view">
                        <img class="w-16 h-16 object-cover rounded-lg cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors" src="${product.image}" alt="Running shoe top view">
                        <img class="w-16 h-16 object-cover rounded-lg cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors" src="${product.image}" alt="Running shoe front view">
                        <img class="w-16 h-16 object-cover rounded-lg cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors" src="${product.image}" alt="Running shoe back view">
                    </div>
                    <div class="flex-1">
                        <div class="bg-cover bg-center flex flex-col justify-end overflow-hidden bg-neutral-200 dark:bg-white/5 rounded-xl aspect-square" style='background-image: url("${product.image}");'>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col py-4">
                    <h1 class="text-black dark:text-white tracking-tight text-[32px] font-bold leading-tight text-left">${product.name}</h1>
                    <p class="text-neutral-500 dark:text-neutral-400 mt-2">Bộ Sưu Tập Chạy Bộ Nam</p>
                    <h2 class="text-primary text-[28px] font-bold leading-tight tracking-[-0.015em] text-left pt-5">${formatPrice(product.price)}</h2>
                    <p class="text-neutral-600 dark:text-neutral-300 mt-4 text-base leading-relaxed">Trải nghiệm đỉnh cao của sự thoải mái và hiệu suất. Ultra Boost có đế giữa đàn hồi cho năng lượng bất tận và phần trên bằng vải dệt kim thoáng khí cho cảm giác vừa vặn hoàn hảo.</p>
                    <div class="mt-8">
                        <h3 class="text-black dark:text-white text-base font-semibold">Màu sắc</h3>
                        <div class="flex items-center gap-3 mt-3">
                            ${product.colors.map(color => `<button class="size-8 rounded-full bg-${color}-600 ring-2 ring-transparent hover:ring-primary/50 transition-all"></button>`).join('')}
                        </div>
                    </div>
                    <div class="mt-8">
                        <div class="flex justify-between items-center">
                            <h3 class="text-black dark:text-white text-base font-semibold">Kích thước</h3>
                            <a class="text-primary text-sm font-medium" href="#">Bảng kích thước</a>
                        </div>
                        <div class="grid grid-cols-4 sm:grid-cols-5 gap-3 mt-3">
                            <button class="flex items-center justify-center p-3 border border-neutral-300 dark:border-neutral-700 rounded-lg text-black dark:text-white hover:border-primary transition-colors">40</button>
                            <button class="flex items-center justify-center p-3 border border-neutral-300 dark:border-neutral-700 rounded-lg text-black dark:text-white hover:border-primary transition-colors">41</button>
                            <button class="flex items-center justify-center p-3 border-primary bg-primary/20 rounded-lg text-primary font-bold">42</button>
                            <button class="flex items-center justify-center p-3 border border-neutral-300 dark:border-neutral-700 rounded-lg text-black dark:text-white hover:border-primary transition-colors">43</button>
                            <button class="flex items-center justify-center p-3 border border-neutral-300 dark:border-neutral-700 rounded-lg text-neutral-400 dark:text-neutral-600 cursor-not-allowed relative overflow-hidden">44 <span class="absolute w-full h-px bg-neutral-400 dark:bg-neutral-600 rotate-[-45deg] scale-150"></span></button>
                        </div>
                    </div>
                    <div class="flex flex-col sm:flex-row gap-4 mt-10">
                        <button class="flex-1 flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-primary text-black gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:scale-105 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">
                            <span class="material-symbols-outlined">add_shopping_cart</span>
                            Thêm vào giỏ
                        </button>
                        <button class="flex-1 flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 bg-transparent text-primary border-2 border-primary gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/20 transition-colors">
                            Mua ngay
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Định dạng giá tiền
    function formatPrice(price) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    }
});
