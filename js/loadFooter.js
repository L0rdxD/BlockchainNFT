// Функция для загрузки footer
function loadFooter() {
  var footerHTML = '<footer>' +
    '<div class="container pt-10 z-index-3">' +
    '<div class="row ">' +
    '<div class="col-xl-3">' +
    '<img src="images/Logo.svg" alt="Logo" style="width: 180px; height: 63px;">' +
    '</div>' +
    '<div class="col-xl-3 ">' +
    '<p class="p-footer1 mb-5">Shihami is the world\'s leading NFTs marketplace where you can discover, sell and bid NFTs and get rich </p>' +
    '<ul class="p-0 footer-ul-media">' +
    '<li class="me-4"><a href=""><img src="images/Youtube.svg" alt="Youtube"></a></li>' +
    '<li class="me-4"><a href=""><img src="images/Twitter.svg" alt="twitter"></a></li>' +
    '<li class="me-4"><a href=""><img src="images/Facebook.svg" alt="facebook"></a></li>' +
    '<li class="me-4"><a href=""><img src="images/Google.svg" alt="google+"></a></li>' +
    '</ul>' +
    '<p class="p-footer2 mt-5">All rights reserved @Faizansayani</p>' +
    '</div>' +
    '<div class="col-6 col-xl-3 d-flex justify-content-end">' +
    '<ul class="list-unstyled">' +
    '<li>About</li>' +
    '<li><a href="">About NFT</a></li>' +
    '<li><a href="">Live Auctions</a></li>' +
    '<li><a href="">NFT Blog</a></li>' +
    '<li><a href="">Activity</a></li>' +
    '</ul>' +
    '</div>' +
    '<div class="col-6 col-xl-3 d-flex justify-content-end">' +
    '<ul class="list-unstyled">' +
    '<li>Support</li>' +
    '<li><a href="">Help &amp; Support</a></li>' +
    '<li><a href="">Item Details</a></li>' +
    '<li><a href="PrivacyPolicy.html">PrivacyPolicy</a></li>' +
    '<li><a href="">Collection</a></li>' +
    '</ul>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</footer>';
  
  var container = document.getElementById('footer-container');
  if (container) {
    container.innerHTML = footerHTML;
  }
}

// Автоматическая загрузка при готовности DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadFooter);
} else {
  loadFooter();
}

