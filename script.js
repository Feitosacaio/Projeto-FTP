// =========================================
//   CARRINHO DE COMPRAS
// =========================================
let cart = [];
let currentMode = 'retirada';

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    updateOrderSummary();

    // Abre o carrinho brevemente para feedback
    openCart();
}

function changeQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.name !== name);
    }
    updateCartUI();
    updateOrderSummary();
}

function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    const itemsEl = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total-value');

    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const totalVal = cart.reduce((s, i) => s + i.qty * i.price, 0);

    countEl.textContent = totalQty;

    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
    } else {
        itemsEl.innerHTML = cart.map(item => `
            <div class="cart-line">
                <div class="cart-line-info">
                    <div class="cart-line-name">${item.name}</div>
                    <div class="cart-line-price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
                </div>
                <div class="cart-qty">
                    <button class="qty-btn" onclick="changeQty('${item.name}', -1)">−</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty('${item.name}', 1)">+</button>
                </div>
            </div>
        `).join('');
    }

    totalEl.textContent = `R$ ${totalVal.toFixed(2).replace('.', ',')}`;
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
}

function openCart() {
    document.getElementById('cart-sidebar').classList.add('open');
    document.getElementById('cart-overlay').classList.add('show');
}

// =========================================
//   RESUMO DO PEDIDO (na seção Pedidos)
// =========================================
function updateOrderSummary() {
    const box = document.getElementById('order-summary');
    if (!box) return;

    if (cart.length === 0) {
        box.innerHTML = '<p class="summary-empty">Nenhum item no carrinho ainda.<br><a href="#cardapio">← Ver cardápio</a></p>';
        return;
    }

    const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
    const items = cart.map(i =>
        `<div class="summary-item">
            <span>${i.qty}x ${i.name}</span>
            <span>R$ ${(i.price * i.qty).toFixed(2).replace('.', ',')}</span>
        </div>`
    ).join('');

    box.innerHTML = `
        ${items}
        <div class="summary-total">
            <span>Total</span>
            <span>R$ ${total.toFixed(2).replace('.', ',')}</span>
        </div>
    `;
}

// =========================================
//   ABAS DE ENTREGA (Retirada / Delivery)
// =========================================
function selectTab(btn, mode) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    currentMode = mode;

    const deliveryFields = document.getElementById('delivery-fields');
    if (mode === 'delivery') {
        deliveryFields.style.display = 'block';
    } else {
        deliveryFields.style.display = 'none';
    }
}

// =========================================
//   FINALIZAR PEDIDO (via formulário)
// =========================================
function submitOrder() {
    const nome = document.getElementById('order-nome').value.trim();
    const tel = document.getElementById('order-telefone').value.trim();

    if (!nome) {
        alert('Por favor, informe seu nome.');
        document.getElementById('order-nome').focus();
        return;
    }
    if (!tel) {
        alert('Por favor, informe seu WhatsApp.');
        document.getElementById('order-telefone').focus();
        return;
    }
    if (currentMode === 'delivery') {
        const end = document.getElementById('order-endereco').value.trim();
        if (!end) {
            alert('Por favor, informe o endereço de entrega.');
            document.getElementById('order-endereco').focus();
            return;
        }
    }
    if (cart.length === 0) {
        alert('Seu carrinho está vazio! Adicione itens do cardápio.');
        return;
    }

    // Exibe o modal de confirmação
    document.getElementById('order-modal').style.display = 'flex';

    // Limpa o carrinho
    cart = [];
    updateCartUI();
    updateOrderSummary();

    // Limpa o formulário
    document.getElementById('order-nome').value = '';
    document.getElementById('order-telefone').value = '';
    if (document.getElementById('order-endereco'))
        document.getElementById('order-endereco').value = '';
    document.getElementById('order-obs').value = '';
}

function finalizarPedido() {
    // Botão do carrinho lateral: rola para a seção de pedidos
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('show');
    document.getElementById('pedidos').scrollIntoView({ behavior: 'smooth' });
}

function fecharModal() {
    document.getElementById('order-modal').style.display = 'none';
}

// =========================================
//   FORMULÁRIO DE CONTATO
// =========================================
function sendContact() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('mensagem').value.trim();

    if (!nome || !email || !msg) {
        alert('Por favor, preencha nome, e-mail e mensagem.');
        return;
    }

    alert(`Mensagem enviada! Obrigado, ${nome}. Retornaremos em breve.`);
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';
}