document.addEventListener('DOMContentLoaded', () => {
    const orderSummaryContainer = document.getElementById('order-summary');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryDiscount = document.getElementById('summary-discount');
    const summaryTotal = document.getElementById('summary-total');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Tải dữ liệu sản phẩm để lấy thông tin chi tiết
    fetch('data/products.json')
        .then(response => response.json())
        .then(products => {
            displayOrderSummary(products);
            updateTotals(products);
        })
        .catch(error => console.error('Lỗi khi tải sản phẩm:', error));

    function displayOrderSummary(products) {
        orderSummaryContainer.innerHTML = '';
        cart.forEach(cartItem => {
            const product = products.find(p => p.id === cartItem.id);
            if (product) {
                const summaryItem = document.createElement('div');
                summaryItem.className = 'flex items-center gap-4';
                summaryItem.innerHTML = `
                    <div class="relative">
                        <img class="h-16 w-16 rounded object-cover" src="${product.image}" alt="${product.name}">
                        <span class="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-600 text-xs font-bold text-white">${cartItem.quantity}</span>
                    </div>
                    <div class="flex-1">
                        <p class="font-medium text-gray-800 dark:text-gray-200">${product.name}</p>
                        <p class="text-sm text-gray-500 dark:text-gray-400">Size: ${product.size}</p>
                    </div>
                    <p class="font-medium text-gray-800 dark:text-gray-200">${formatPrice(product.price * cartItem.quantity)}</p>
                `;
                orderSummaryContainer.appendChild(summaryItem);
            }
        });
    }

    function updateTotals(products) {
        const subtotal = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);
        const shipping = subtotal > 0 ? 40000 : 0;
        const discount = subtotal > 0 ? 100000 : 0; // Giả sử giảm giá cố định
        const total = subtotal + shipping - discount;

        summarySubtotal.textContent = formatPrice(subtotal);
        summaryShipping.textContent = formatPrice(shipping);
        summaryDiscount.textContent = `-${formatPrice(discount)}`;
        summaryTotal.textContent = formatPrice(total);
    }

    function formatPrice(price) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    }
});
