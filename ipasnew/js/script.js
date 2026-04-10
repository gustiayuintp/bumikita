const hamburger = document.getElementById('hamburger');
const navlink = document.getElementById('navlink')
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('fa-bars');
    hamburger.classList.toggle('fa-xmark');
    navlink.classList.toggle('active');
});

const heroSwiper = new Swiper('.myHeroSwiper', {
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    speed: 1000,
    effect: 'slide',
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    parallax: true,
});

  (function () {
    const btn = document.getElementById('goTop');
    const showAfter = 300; 

    window.addEventListener('scroll', () => {
      if (window.scrollY >= showAfter) {
        btn.classList.add('show');
      } else {
        btn.classList.remove('show');
      }
    });

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    btn.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === ' ') btn.click();
    });
  })();

let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length - 1]) // here the length of items = 6
})
