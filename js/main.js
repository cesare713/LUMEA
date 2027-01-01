// 헤더: 스크롤하거나 모바일 메뉴를 열면 배경을 채운다
const header = document.querySelector('.site-header');
const menuButton = header.querySelector('button');
const menu = document.getElementById('mobile-menu');

function updateHeader() {
  header.classList.toggle('solid', window.scrollY > 40 || !menu.hidden);
}

menuButton.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  menuButton.setAttribute('aria-expanded', String(!menu.hidden));
  updateHeader();
});
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// 방문 예약 폼 (visit.html)
const form = document.getElementById('visit-form');
if (form) {
  const done = document.getElementById('visit-done');

  // 다른 페이지에서 visit.html?want=Cradle 로 들어오면 해당 컬렉션을 미리 선택
  const want = new URLSearchParams(location.search).get('want');
  for (const box of form.elements.collection) {
    if (box.value === want) box.checked = true;
  }

  // TODO: 실제 접수 서버가 없어 완료 화면만 보여 준다. 서버가 생기면 여기서 전송한다.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.hidden = true;
    done.hidden = false;
  });

  document.getElementById('visit-again').addEventListener('click', () => {
    form.reset();
    done.hidden = true;
    form.hidden = false;
  });
}
