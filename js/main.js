(function () {
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var closeBtn = document.getElementById('lightboxClose');

  document.querySelectorAll('.work-thumbs button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lightboxImg.src = btn.getAttribute('data-full');
      lightboxImg.alt = btn.getAttribute('aria-label') || '';
      lightbox.classList.add('open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  // メールアドレスを分割して組み立て、収集ボットからの取得を防止
  var emailLink = document.getElementById('contactEmail');
  if (emailLink) {
    var user = 'kngworks85';
    var domain = 'gmail.com';
    var address = user + '@' + domain;
    emailLink.href = 'mailto:' + address;
    emailLink.textContent = address;
  }
})();
