document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('subtotal');
    const shippingFeeElement = document.getElementById('shipping-fee');
    const totalPriceElement = document.getElementById('total-price');
    const cartCountElement = document.getElementById('cart-count');
    const cartItemCountElement = document.getElementById('cart-item-count');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Tải dữ liệu sản phẩm để lấy thông tin chi tiết
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            displayCartItems(products);
            updateCartSummary(products);
        })
        .catch(error => console.error('Lỗi khi tải sản phẩm:', error));

    function displayCartItems(products) {
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-white/60">Giỏ hàng của bạn đang trống.</p>';
            return;
        }

        cart.forEach(cartItem => {
            const product = products.find(p => p.id === cartItem.id);
            if (product) {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'grid grid-cols-1 sm:grid-cols-6 items-center gap-4 py-2 border-b border-primary/20 last:border-b-0';
                cartItemElement.innerHTML = `
                    <div class="flex items-center gap-4 col-span-1 sm:col-span-3">
                        <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-16 shrink-0" style='background-image: url("${product.image}");'></div>
                        <div class="flex flex-col justify-center">
                            <p class="text-gray-900 dark:text-white text-base font-medium leading-normal line-clamp-1">${product.name}</p>
                            <p class="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2">Màu: Cam cháy, Kích cỡ: 42</p>
                        </div>
                    </div>
                    <div class="text-left sm:text-right text-gray-700 dark:text-gray-300">${formatPrice(product.price)}</div>
                    <div class="shrink-0 flex items-center justify-start sm:justify-center">
                        <div class="flex items-center gap-2 text-gray-900 dark:text-white bg-gray-200 dark:bg-primary/20 rounded-full px-1">
                            <button class="quantity-change text-base font-medium leading-normal flex h-7 w-7 items-center justify-center rounded-full hover:bg-gray-300 dark:hover:bg-primary/30 cursor-pointer" data-id="${product.id}" data-change="-1">-</button>
                            <input class="quantity-input text-base font-medium leading-normal w-6 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 focus:border-none border-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" type="number" value="${cartItem.quantity}" data-id="${product.id}">
                            <button class="quantity-change text-base font-medium leading-normal flex h-7 w-7 items-center justify-center rounded-full hover:bg-gray-300 dark:hover:bg-primary/30 cursor-pointer" data-id="${product.id}" data-change="1">+</button>
                        </div>
                    </div>
                    <div class="text-left sm:text-right font-semibold text-gray-900 dark:text-white">${formatPrice(product.price * cartItem.quantity)}</div>
                    <div class="col-span-full sm:col-span-1 flex justify-end">
                        <button class="remove-item text-red-500 hover:text-red-700 dark:hover:text-red-400" data-id="${product.id}">
                            <span class="material-symbols-outlined">delete</span>
                        </button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            }
        });
    }

    function updateCartSummary(products) {
        const subtotal = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);
        const shippingFee = subtotal > 0 ? 30000 : 0;
        const total = subtotal + shippingFee;

        subtotalElement.textContent = formatPrice(subtotal);
        shippingFeeElement.textContent = formatPrice(shippingFee);
        totalPriceElement.textContent = formatPrice(total);

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        cartItemCountElement.textContent = totalItems;
    }

    function formatPrice(price) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    }
});
