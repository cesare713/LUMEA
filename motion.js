gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const mm = gsap.matchMedia();

// '동작 줄이기'를 켠 사용자에게는 아래 효과를 모두 적용하지 않는다.
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const smoother = ScrollSmoother.create({
    smooth: 1,
    // 앵커 이동으로 포커스를 받은 섹션(tabindex -1)은 아래 onAnchorClick이 스크롤을 맡는다.
    onFocusIn: (self, e) => e.target.tabIndex >= 0,
  });

  // 앵커 링크도 부드럽게 이동
  function onAnchorClick(e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const target = document.querySelector(link.hash);
    history.pushState(null, '', link.hash);
    smoother.scrollTo(target, true, 'top top');
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  document.addEventListener('click', onAnchorClick);

  // 히어로: 첫 등장
  gsap.from('.herobg', { scale: 1.05, duration: 1.8, ease: 'power2.out' });
  gsap.from('.mark', { opacity: 0, duration: 1.2, ease: 'power2.out' });
  gsap.from('.herocopy > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, delay: 0.2, ease: 'power2.out', clearProps: 'opacity,transform' });

  // 히어로: 배경은 느리게, 로고와 문구는 조금씩 다른 속도로
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#s1', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.herobg', { yPercent: 12 }, 0)
    .to('.mark', { y: 30 }, 0)
    .to('.herocopy', { y: -30 }, 0);

  // 섹션 요소: 화면에 들어올 때 한 번만 등장
  const reveal = gsap.utils.toArray([
    '#video video',
    '[aria-label="제품 특징"] > div > div',
    '#guide h2', '#guide .tile',
    '#s2 > div > div > *',
    '#s3 .over > :not(ol)', '#s3 li',
    '#s4 .over > *',
    '#s5 > div > div:first-child > *', '#s5 [data-picture-slot]', '#s5 > div > p',
    '#s6 > div > div:first-child > *', '#s6 > div > div:nth-child(2) > div',
    '#s8 h2', '#s8 > div > div:first-child > :not(h2)', '#s8 details',
    '#buy > div > div > *',
  ].join(','));
  gsap.set(reveal, { opacity: 0, y: 24 });
  ScrollTrigger.batch(reveal, {
    start: 'clamp(top 88%)',
    once: true,
    onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out', clearProps: 'opacity,transform' }),
  });

  // 피부 단면 그림: 벽돌이 쌓이고 수분이 맺힌다
  gsap.timeline({ scrollTrigger: { trigger: '#s2 figure', start: 'top 75%', once: true } })
    .from('#s2 figure', { opacity: 0, duration: 0.6 })
    .from('#s2 figure g rect', { opacity: 0, y: -10, duration: 0.5, stagger: 0.02, ease: 'power2.out' }, 0.2)
    .from('#s2 figure path:not(.drop)', { opacity: 0, scale: 0.6, transformOrigin: '50% 100%', duration: 0.5, stagger: 0.05, ease: 'power2.out' }, 0.5);

  const parallax = (el, from, to, trigger) => gsap.fromTo(el, from, {
    ...to, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
  });

  // 성분 카드: 제품 사진과 작은 물방울
  const cardPhoto = '#s6 img';
  gsap.set(cardPhoto, { scale: 1.1 });
  parallax(cardPhoto, { yPercent: -4 }, { yPercent: 4 }, document.querySelector(cardPhoto).parentElement);
  const smallDrops = document.querySelector('#s6 path[fill="#2C7BA8"]').nextElementSibling;
  parallax(smallDrops, { y: 10 }, { y: -10 }, smallDrops.closest('svg'));

  return () => document.removeEventListener('click', onAnchorClick);
});

// 사진이 글 옆에 놓이는 넓은 화면에서만. 좁은 화면에서는 사진과 글이 위아래로 쌓인다.
mm.add('(prefers-reduced-motion: no-preference) and (min-width: 901px)', () => {
  const scrub = (trigger) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: true });

  // 사진을 틀보다 12% 크게 두고 남는 만큼만 움직인다.
  ['#s3 .photo', '#s4 .photo'].forEach((el) => {
    gsap.set(el, { height: '112%', top: '-6%' });
    gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: scrub(el.split(' ')[0]) });
  });
  gsap.fromTo('#s2 figure', { y: 30 }, { y: -30, ease: 'none', scrollTrigger: scrub('#s2') });
});
