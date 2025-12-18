window.addEventListener('click', function (event) {
  /* ===== Перевірка: чи клікнули по кнопці "+" або "-" ===== */
  if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
    
    const counterWrapper = event.target.closest('.counter-wrapper');
    if (counterWrapper) {
      const counter = counterWrapper.querySelector('[data-counter]');
      let currentValue = parseInt(counter.innerText);

      /* ===== Збільшення значення ===== */
      if (event.target.dataset.action === 'plus') {
        counter.innerText = currentValue + 1;
      }

      /* ===== Зменшення значення ===== */
      if (event.target.dataset.action === 'minus') {
        if (currentValue > 1) {
          counter.innerText = currentValue - 1;
        } else {

          /* ===== Якщо клік був у кошику — видаляємо товар ===== */
          if (event.target.closest('.cart-box')) {
            const cartItem = event.target.closest('.cart-item');
            if (cartItem) {
              cartItem.remove();
            }
          }
        }
      }

      /* ===== Оновлюємо статус кошика і суму ===== */
      toggleCartStatus();
      calcCartPrice();
    }
  }

  /* ===== Додавання товару в кошик ===== */
  if (event.target.hasAttribute('data-cart')) {
    const card = event.target.closest('.product-card');

    const productInfo = {
      imgSrc: card.querySelector('img').getAttribute('src'),
      title: card.querySelector('h4').innerText,
      price: card.querySelector('.price').innerText,
      count: card.querySelector('[data-counter]').innerText
    };

    const cartItemHTML = `
      <div class="cart-item">
        <img src="${productInfo.imgSrc}" alt="${productInfo.title}">
        <div class="cart-info">
          <h4>${productInfo.title}</h4>
          <div class="cart-controls">
            <div class="counter-wrapper">
              <button class="items__control" data-action="minus">−</button>
              <div class="items__current" data-counter>${productInfo.count}</div>
              <button class="items__control" data-action="plus">+</button>
            </div>
            <div class="price">${productInfo.price}</div>
          </div>
        </div>
      </div>
    `;

    const cartSummary = document.querySelector('.cart-summary');
    cartSummary.insertAdjacentHTML('beforebegin', cartItemHTML);

    /* ===== Оновлюємо статус кошика і суму ===== */
    toggleCartStatus();
    calcCartPrice();
  }
});

/* ===== Функція: показує/приховує повідомлення «Кошик порожній» ===== */
function toggleCartStatus() {
  const cartBox = document.querySelector('.cart-box');
  const cartItems = cartBox.querySelectorAll('.cart-item');
  const emptyMessage = cartBox.querySelector('.cart-empty');
  const orderForm = cartBox.querySelector('.order-form');

  if (cartItems.length > 0) {
    emptyMessage.style.display = 'none';
    orderForm.style.display = 'block';
  } else {
    emptyMessage.style.display = 'block';
    orderForm.style.display = 'none';
  }
}


/* ===== Функція: підраховує загальну суму ===== */
function calcCartPrice() {
  const cartItems = document.querySelectorAll('.cart-item');
  let total = 0;

  cartItems.forEach(item => {
    const count = parseInt(item.querySelector('[data-counter]').innerText);
    const priceText = item.querySelector('.price').innerText.replace('грн', '').trim();
    const price = parseFloat(priceText);
    total += count * price;
  });

  const totalEl = document.querySelector('.total');
  if (totalEl) {
    totalEl.innerText = `${total} грн`;
  }
}
