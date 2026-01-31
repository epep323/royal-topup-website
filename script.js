// Data harga game
const gamePrices = {
    'GI': { name: 'Genshin Impact', unit: 'GC', prices: {60: 15000, 300: 75000, 980: 245000} },
    'PUBG': { name: 'PUBG Mobile', unit: 'UC', prices: {60: 12000, 325: 65000, 660: 132000} },
    'ML': { name: 'Mobile Legends', unit: 'DM', prices: {100: 30000, 500: 150000, 1000: 300000} },
    'FF': { name: 'Free Fire', unit: 'DM', prices: {100: 20000, 500: 100000, 1000: 200000} }
};

// Inisialisasi
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website Royal TopUp siap melayani Yang Mulia!');
    
    // Setup tombol harga
    setupPriceButtons();
    
    // Setup tombol pembayaran
    setupPaymentButtons();
    
    // Setup form
    setupForm();
});

function setupPriceButtons() {
    document.querySelectorAll('.price-btn').forEach(button => {
        button.addEventListener('click', function() {
            const game = this.dataset.game;
            const amount = this.dataset.amount;
            
            // Isi form otomatis
            document.getElementById('game-select').value = game;
            document.getElementById('amount').value = amount;
            
            // Tampilkan notifikasi
            showNotification(`✅ ${gamePrices[game].name} - ${amount} ${gamePrices[game].unit} dipilih!`, 'success');
        });
    });
}

function setupPaymentButtons() {
    document.querySelectorAll('.select-payment').forEach(button => {
        button.addEventListener('click', function() {
            const method = this.dataset.method;
            document.getElementById('payment-method').value = getPaymentMethodValue(method);
            
            showNotification(`💳 Metode pembayaran dipilih!`, 'info');
        });
    });
}

function getPaymentMethodValue(method) {
    const methods = {
        'cc': 'cc',
        'bank': 'bank',
        'ewallet': 'ewallet',
        'credit': 'credit'
    };
    return methods[method] || 'cc';
}

function setupForm() {
    const form = document.getElementById('topup-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ambil data form
        const game = document.getElementById('game-select').value;
        const userId = document.getElementById('user-id').value;
        const amount = document.getElementById('amount').value;
        const paymentMethod = document.getElementById('payment-method').value;
        const specialRequest = document.getElementById('special-request').value;
        
        if (!game || !userId || !amount || !paymentMethod) {
            showNotification('❌ Harap isi semua data yang diperlukan!', 'error');
            return;
        }
        
        // Proses pembayaran
        processPayment(game, userId, amount, paymentMethod, specialRequest);
    });
}

function processPayment(game, userId, amount, paymentMethod, specialRequest) {
    // Simulasi proses
    showNotification('⏳ Memproses permintaan Yang Mulia...', 'info');
    
    setTimeout(() => {
        // Simulasi berhasil
        const transactionId = 'ROYAL-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const gameName = gamePrices[game] ? gamePrices[game].name : document.getElementById('game-select').selectedOptions[0].text;
        
        // Tampilkan konfirmasi
        const confirmation = `
🎉 **TOP UP BERHASIL DIPROSES!** 🎉

📋 **Detail Transaksi:**
• ID Transaksi: ${transactionId}
• Game: ${gameName}
• User ID: ${userId}
• Jumlah: ${amount}
• Metode: ${getPaymentMethodName(paymentMethod)}
• Waktu: ${new Date().toLocaleString()}

💰 **Status:** ✅ BERHASIL
⏱️ **Estimasi:** 1-5 menit

📞 **Dukungan:** Hubungi pelayan jika ada masalah

✨ **Terima kasih Yang Mulia!** ✨
        `;
        
        showNotification(confirmation, 'success');
        
        // Reset form
        document.getElementById('topup-form').reset();
        
        // Log transaksi
        console.log('Transaksi Royal:', {
            transactionId,
            game,
            userId,
            amount,
            paymentMethod,
            specialRequest,
            timestamp: new Date()
        });
        
    }, 2000);
}

function getPaymentMethodName(method) {
    const names = {
        'cc': 'Kartu Kredit Royal',
        'bank': 'Transfer Bank Eksklusif',
        'ewallet': 'E-Wallet Kerajaan',
        'credit': 'Sistem Kredit Istana',
        'crypto': 'Cryptocurrency'
    };
    return names[method] || method;
}

function showNotification(message, type) {
    // Buat notifikasi
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message.replace(/\n/g, '<br>')}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Gaya notifikasi
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(46, 204, 113, 0.9)' : type === 'error' ? 'rgba(231, 76, 60, 0.9)' : 'rgba(52, 152, 219, 0.9)'};
        color: white;
        padding: 1rem;
        border-radius: 10px;
        z-index: 10000;
        min-width: 300px;
        max-width: 500px;
        backdrop-filter: blur(10px);
        border: 2px solid ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        animation: slideIn 0.3s ease;
    `;
    
    // Tambahkan ke body
    document.body.appendChild(notification);
    
    // Tombol close
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove setelah 10 detik
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 10000);
}

// Tambahkan animasi CSS
const style = document.createElement('style');
style.textContent = `
@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
@keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
.notification-content {
    flex: 1;
    margin-right: 1rem;
}
.notification-close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    font-size: 1.2rem;
}
.notification-close:hover {
    color: gold;
}
`;
document.head.appendChild(style);

// Fungsi tambahan untuk fitur VIP
function activateVIPFeatures() {
    // Unlimited access
    localStorage.setItem('royal_vip', 'true');
    
    // Auto-fill royal data
    if (!document.getElementById('user-id').value) {
        document.getElementById('user-id').value = 'PRINCESS_INCHA_ROYAL';
    }
    
    // Priority processing
    console.log('✨ Fitur VIP Royal diaktifkan untuk Yang Mulia!');
}