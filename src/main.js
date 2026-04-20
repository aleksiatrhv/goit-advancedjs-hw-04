import { getImagesByQuery } from './js/pixabay-api.js';
import { 
  createGallery, 
  clearGallery, 
  showLoader, 
  hideLoader, 
  showLoadMoreButton, 
  hideLoadMoreButton 
} from './js/render-functions.js';
import iziToast from 'izitoast';
import 'izitoast/dist/css/izitoast.min.css';

let query = '';
let page = 1;
const perPage = 15;

const form = document.querySelector('.search-form');
const loadMoreBtn = document.querySelector('.load-more');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const inputQuery = event.currentTarget.elements.user_query.value.trim();
  
  if (!inputQuery) return;

  query = inputQuery;
  page = 1;
  
  clearGallery();
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(query, page);
    hideLoader();

    if (data.hits.length === 0) {
      iziToast.error({ message: 'Sorry, no images found!' });
      return;
    }

    createGallery(data.hits);
    
    if (data.totalHits > perPage) {
      showLoadMoreButton();
    }
  } catch (error) {
    hideLoader();
    iziToast.error({ message: 'Something went wrong!' });
  }
});

loadMoreBtn.addEventListener('click', async () => {
  page += 1;
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(query, page);
    createGallery(data.hits);
    hideLoader();

    const totalPages = Math.ceil(data.totalHits / perPage);

    if (page >= totalPages) {
      hideLoadMoreButton();
      iziToast.info({ 
        message: "We're sorry, but you've reached the end of search results.",
        position: 'bottomRight'
      });
    } else {
      showLoadMoreButton();
    }

    const galleryItem = document.querySelector('.gallery-item');
    if (galleryItem) {
      const { height: cardHeight } = galleryItem.getBoundingClientRect();
      window.scrollBy({
        top: cardHeight * 2,
        behavior: 'smooth',
      });
    }
  } catch (error) {
    hideLoader();
    iziToast.error({ message: 'Error loading more images!' });
  }
});