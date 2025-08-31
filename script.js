const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const titleBox = document.getElementById('img-title');
const toggleBtn = document.getElementById('modeToggle');

let currentIndex = 0;

galleryImages.forEach((img, index) => {
  img.addEventListener('click', () => {
    currentIndex = index;
    showImage();
  });
});

function showImage() {
  const currentImg = galleryImages[currentIndex];
  lightboxImg.src = currentImg.src;
  titleBox.textContent = currentImg.getAttribute('data-title') || '';
  lightbox.style.display = 'block';
}

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  showImage();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  showImage();
});

document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'block') {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'Escape') closeBtn.click();
  }
});

function filterGallery(category) {
  galleryImages.forEach(img => {
    const cat = img.getAttribute('data-category');
    const wrapper = img.closest('.img-wrapper');
    if (category === 'all' || cat === category) {
      wrapper.style.display = 'block';
    } else {
      wrapper.style.display = 'none';
    }
  });
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
});
