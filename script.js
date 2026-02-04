const itemsSection = document.getElementById('itemsSection');

// Generate 50 rows
for (let i = 1; i <= 50; i++) {
    const row = document.createElement('div');
    row.className = 'item-row';

    row.innerHTML = `
        <div class="item-number">${i}</div>
        <input type="text" class="item-input" placeholder="Item name..." id="item-${i}">
        <input type="number" class="price-input" placeholder="0.00" step="0.01" min="0" id="price-${i}">
    `;

    row.querySelector('.price-input').addEventListener('input', calculateTotal);
    row.querySelector('.item-input').addEventListener('input', calculateTotal);

    itemsSection.appendChild(row);
}

function calculateTotal() {
    let total = 0;
    let itemCount = 0;
    let prices = [];

    for (let i = 1; i <= 50; i++) {
        const price = parseFloat(document.getElementById(`price-${i}`).value) || 0;
        const itemName = document.getElementById(`item-${i}`).value.trim();

        if (price > 0) {
            total += price;
            prices.push(price);
            if (itemName !== "") itemCount++;
        }
    }

    document.getElementById('totalAmount').textContent = `KSh ${total.toFixed(2)}`;
    document.getElementById('itemCount').textContent = itemCount;

    const avg = prices.length ? total / prices.length : 0;
    document.getElementById('avgPrice').textContent = `KSh ${avg.toFixed(2)}`;

    const max = prices.length ? Math.max(...prices) : 0;
    document.getElementById('maxPrice').textContent = `KSh ${max.toFixed(2)}`;
}

function clearAll() {
    if (confirm("Are you sure you want to clear all items?")) {
        for (let i = 1; i <= 50; i++) {
            document.getElementById(`item-${i}`).value = "";
            document.getElementById(`price-${i}`).value = "";
        }
        calculateTotal();
    }
}

// Initialize
calculateTotal();
