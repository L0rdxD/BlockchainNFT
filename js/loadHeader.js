// Функция для загрузки header
function loadHeader() {
  // Определяем текущую страницу
  var href = window.location.href;
  var pathname = window.location.pathname;
  var currentPage = '';
  
  // Получаем имя файла из URL
  if (pathname) {
    currentPage = pathname.split('/').pop();
  } else if (href) {
    // Для file:// протокола
    currentPage = href.split('/').pop();
  }
  
  // Убираем якоря и параметры из имени файла
  currentPage = (currentPage || '').split('#')[0].split('?')[0];
  
  // Проверяем, является ли текущая страница index.html
  var isIndexPage = currentPage === 'index.html' || currentPage === '' || !currentPage || 
                    href.indexOf('index.html') !== -1 || 
                    (pathname === '/' || pathname === '');
  
  // Устанавливаем ссылки в зависимости от текущей страницы
  var trendingLink = isIndexPage ? '#trending' : 'index.html#trending';
  var auctionLink = isIndexPage ? '#Auction' : 'index.html#Auction';
  var influencersLink = isIndexPage ? '#influencers' : 'index.html#influencers';
  var exploreLink = isIndexPage ? '#banner' : 'index.html#banner';
  
  var headerHTML = '<header>' +
  '<nav class="navbar navbar-expand-lg">' +
  '<div class="container">' +
  '<a class="navbar-brand" href="index.html">' +
  '<img src="images/Logo.svg">' +
  '</a>' +
  '<button class="navbar-toggler" type="button" data-bs-toggle="collapse"' +
  ' data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"' +
  ' aria-expanded="false" aria-label="Переключатель навигации">' +
  '<span class="navbar-toggler-icon"></span>' +
  '</button>' +
  '<div class="collapse navbar-collapse" id="navbarSupportedContent">' +  // ← Исправлено здесь
  '<ul class="navbar-nav me-auto mb-2 mb-lg-0 d-flex justify-content-center">' +
  '<li class="nav-item">' +
  '<a class="nav-link" aria-current="page" href="' + exploreLink + '">explore</a>' +
  '</li>' +
  '<li class="nav-item">' +
  '<a class="nav-link" aria-current="page" href="' + trendingLink + '">trending nftS</a>' +
  '</li>' +
  '<li class="nav-item">' +
  '<a class="nav-link" aria-current="page" href="' + auctionLink + '">auctioned nfts</a>' +
  '</li>' +
  '<li class="nav-item">' +
  '<a class="nav-link" aria-current="page" href="' + influencersLink + '">influencers</a>' +
  '</li>' +
  '</ul>' +
  '</div>' +
  '<div>' +
  '<a href="user.html"><button type="button" class="btn btn-black rounded-0 me-3">Update Profile</button></a>' +
  '<img src="images/User.svg">' +
  '</div>' +
  '</div>' +
  '</nav>' +
  '</header>';
  
  var container = document.getElementById('header-container');
  if (container) {
    container.innerHTML = headerHTML;
  }
}

// Автоматическая загрузка при готовности DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadHeader);
} else {
  loadHeader();
}

