const $ = (id) => document.getElementById(id);

// 모바일 메뉴
const menuButton = $('menu-button');
const mobileMenu = $('mobile-menu');
function toggleMenu() {
  mobileMenu.hidden = !mobileMenu.hidden;
  menuButton.setAttribute('aria-expanded', String(!mobileMenu.hidden));
}
menuButton.addEventListener('click', toggleMenu);
mobileMenu.addEventListener('click', toggleMenu);

// 장바구니
let count = 0;
$('add-to-cart').addEventListener('click', () => {
  count += 1;
  document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = count; });
  $('cart-link').setAttribute('aria-label', `장바구니 ${count}개`);
  $('cart-status').hidden = false;
});

// 구매하기: 결제 페이지 주소가 정해지면 여기서 이동시킨다.
$('buy-button').addEventListener('click', () => { $('buy-status').hidden = false; });
