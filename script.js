document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-image');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  
  // State for Lightbox
  let currentImageIndex = 0;
  let visibleItems = Array.from(galleryItems); // Initially all items are visible

  // --- FILTERING LOGIC ---
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // Filter images
      visibleItems = [];
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          item.classList.remove('hidden');
          // Add small animation delay effect
          item.style.animation = 'fadeIn 0.5s ease forwards';
          visibleItems.push(item);
        } else {
          item.classList.add('hidden');
          item.style.animation = 'none';
        }
      });
    });
  });

  // --- LIGHTBOX LOGIC ---
  // Open Lightbox
  galleryItems.forEach(item => {
    const imgWrapper = item.querySelector('.image-wrapper');
    imgWrapper.addEventListener('click', () => {
      // Find index in visible items array
      currentImageIndex = visibleItems.indexOf(item);
      updateLightbox(item);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
  });

  // Close Lightbox
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeLightbox);
  document.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);

  // Keyboard support for escaping
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  // Update Lightbox Image and Caption
  const updateLightbox = (item) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.caption').textContent;
    
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption;
  };

  // Next Image
  const showNext = () => {
    if (visibleItems.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % visibleItems.length;
    updateLightbox(visibleItems[currentImageIndex]);
  };

  // Previous Image
  const showPrev = () => {
    if (visibleItems.length === 0) return;
    currentImageIndex = (currentImageIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox(visibleItems[currentImageIndex]);
  };

  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    }
  });
});

// Add animation keyframes dynamically to stylesheet
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }
`;
document.head.appendChild(style);
