/* ============================================================
   Cemre'nin Kullanım Kılavuzu — sayfa davranışları
   Çerçeve yok, bağımlılık yok. Üç iş yapar:
     1) ruh hâli   — her açılışta değişir (İkizler "değişken" niteliği)
     2) ikiz kartı — 3B dönüş, klavye ve dokunmayla
     3) belirme    — bölümler kaydırınca yerine oturur
   ============================================================ */

(function () {
  'use strict';

  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1) bugünkü ruh hâlim ---------- */

  var ruhHalleri = [
    'neşeliyim ama tedbiri elden bırakma',
    'bugün herkesi çok seviyorum',
    'kimseyle konuşmak istemiyorum (5 dakika sürer)',
    'sohbete açığım, tartışmaya daha da açığım',
    'birinin bana bir şey anlatması lazım, acil',
    'filozof modundayım, bu sefer kaçamazsın',
    'enerjim fazla, sorumluluk kabul etmiyorum',
    'çok sakinim diyorum ama kimse inanmıyor',
    'yeni bir hobiye başlamak üzereyim, üçüncüsü',
    'aynı anda beş şey düşünüyorum, hepsi çok önemli',
    'iyiyim, sorma. tamam sor.',
    'bugün iki kişilik de aynı fikirde, korkun'
  ];

  var ruhKutusu = document.getElementById('ruh');
  var ruhDugmesi = document.getElementById('ruh-yenile');
  var sonRuh = -1;

  function ruhSec() {
    if (!ruhKutusu) return;
    var i = sonRuh;
    // aynısını üst üste gösterme
    while (i === sonRuh && ruhHalleri.length > 1) {
      i = Math.floor(Math.random() * ruhHalleri.length);
    }
    sonRuh = i;
    ruhKutusu.textContent = ruhHalleri[i];
  }

  ruhSec();
  if (ruhDugmesi) ruhDugmesi.addEventListener('click', ruhSec);

  /* ---------- 2) iki kişilik kartı ---------- */

  var ikiz = document.getElementById('ikiz');
  var cevirDugmesi = document.getElementById('cevir');
  var yuz1 = document.getElementById('yuz-1');
  var yuz2 = document.getElementById('yuz-2');

  function yuzleriBildir(donuk) {
    // görünmeyen yüz ekran okuyucudan da gizlensin
    if (yuz1) yuz1.setAttribute('aria-hidden', donuk ? 'true' : 'false');
    if (yuz2) yuz2.setAttribute('aria-hidden', donuk ? 'false' : 'true');
  }

  function cevir() {
    if (!ikiz) return;
    var donuk = ikiz.classList.toggle('donuk');
    if (cevirDugmesi) {
      cevirDugmesi.setAttribute('aria-pressed', donuk ? 'true' : 'false');
      cevirDugmesi.textContent = donuk ? 'Neşeli olana dön ↻' : 'Diğerine geç ↻';
    }
    yuzleriBildir(donuk);
  }

  yuzleriBildir(false);
  if (cevirDugmesi) cevirDugmesi.addEventListener('click', cevir);

  // karta dokunmak da çevirsin — ama kartın içindeki bir bağlantıya
  // basıldığında değil
  if (ikiz) {
    ikiz.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      cevir();
    });
  }

  /* ---------- 3) sınav ---------- */

  var sinav = document.getElementById('sinav');
  var sonucKutusu = document.getElementById('sinav-sonuc');

  if (sinav && sonucKutusu) {
    var sorular = sinav.querySelectorAll('.soru');
    var cevaplanan = 0;
    var dogru = 0;

    function sonucYaz() {
      if (cevaplanan < sorular.length) {
        sonucKutusu.textContent = cevaplanan + '/' + sorular.length + ' cevaplandı. Devam.';
        return;
      }
      var m;
      if (dogru === sorular.length) {
        m = 'Tam puan. Beni gerçekten tanıyorsun. Bu biraz ürkütücü ama devam et.';
      } else if (dogru >= 3) {
        m = dogru + '/5. Fena değil — kılavuzun yarısını okumuşsun, yarısını uydurmuşsun.';
      } else {
        m = dogru + '/5. Yukarı dön ve baştan oku. Ciddiyim, bekliyorum.';
      }
      sonucKutusu.textContent = m;
      sonucKutusu.classList.add('sinav-sonuc--bitti');
    }

    sorular.forEach(function (soru) {
      var dogruIndex = parseInt(soru.getAttribute('data-dogru'), 10);
      var secenekler = soru.querySelectorAll('.secenek');

      secenekler.forEach(function (dugme) {
        dugme.addEventListener('click', function () {
          if (soru.classList.contains('cevaplandi')) return;
          soru.classList.add('cevaplandi');
          cevaplanan++;

          var secilen = parseInt(dugme.getAttribute('data-i'), 10);
          if (secilen === dogruIndex) {
            dogru++;
            dugme.classList.add('dogru');
          } else {
            dugme.classList.add('yanlis');
            // doğrusunu da göster
            secenekler[dogruIndex].classList.add('dogru');
          }

          secenekler.forEach(function (d) { d.disabled = true; });
          sonucYaz();
        });
      });
    });
  }

  /* ---------- 4) bölümler kaydırınca belirsin ---------- */

  var belirecekler = document.querySelectorAll('.gelir');

  if (azHareket || !('IntersectionObserver' in window)) {
    // hareket istenmiyorsa ya da tarayıcı desteklemiyorsa: hepsi görünür
    for (var i = 0; i < belirecekler.length; i++) {
      belirecekler[i].classList.add('gorundu');
    }
  } else {
    var gozcu = new IntersectionObserver(function (girisler) {
      girisler.forEach(function (giris) {
        if (giris.isIntersecting) {
          giris.target.classList.add('gorundu');
          gozcu.unobserve(giris.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    for (var j = 0; j < belirecekler.length; j++) {
      gozcu.observe(belirecekler[j]);
    }
  }
})();
