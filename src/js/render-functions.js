import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

const galleryContainer = document.querySelector('.gallery');
const loaderContainer = document.querySelector('.loader-container'); 
const loadMoreBtn = document.querySelector('.load-more');

let lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

export function createGallery(images) {
  const galleryContainer = document.querySelector('.gallery');
  
  const markup = images
    .map(img => `
    <li class="gallery-item">
      <a class="gallery-link" href="${img.largeImageURL}">
        <img class="gallery-image" src="${img.webformatURL}" alt="${img.tags}" />
        <div class="info">
          <div class="info-item">
            <b>Likes</b>
            <span>${img.likes}</span>
          </div>
          <div class="info-item">
            <b>Views</b>
            <span>${img.views}</span>
          </div>
          <div class="info-item">
            <b>Comments</b>
            <span>${img.comments}</span>
          </div>
          <div class="info-item">
            <b>Downloads</b>
            <span>${img.downloads}</span>
          </div>
        </div>
      </a>
    </li>`)
    .join('');

  galleryContainer.insertAdjacentHTML('beforeend', markup);
  lightbox.refresh();
}

export function clearGallery() {
  galleryContainer.innerHTML = '';
}

export function showLoader() {
  loaderContainer.classList.add('is-active');
}

export function hideLoader() {
  loaderContainer.classList.remove('is-active');
}

export function showLoadMoreButton() {
  loadMoreBtn.classList.remove('hidden');
}

export function hideLoadMoreButton() {
  loadMoreBtn.classList.add('hidden');
}
