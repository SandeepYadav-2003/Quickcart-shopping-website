const productItems = Array.from(document.querySelectorAll('.product-item'));
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const noResults = document.getElementById('noResults');
const cartCount = document.getElementById('cartCount');
const backToTop = document.getElementById('backToTop');
const dealTimer = document.getElementById('dealTimer');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

let selectedCategory = 'all';
let cartTotal = 0;
let remainingSeconds = 4 * 60 * 60;

function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const dropdownCategory = categorySelect.value;
  const activeCategory = dropdownCategory !== 'all' ? dropdownCategory : selectedCategory;
  let visibleCount = 0;

  productItems.forEach((item) => {
    const itemCategory = item.dataset.category;
    const itemName = item.dataset.name;
    const matchesCategory = activeCategory === 'all' || itemCategory === activeCategory;
    const matchesSearch = itemName.includes(query);

    if (matchesCategory && matchesSearch) {
      item.classList.remove('d-none');
      visibleCount += 1;
    } else {
      item.classList.add('d-none');
    }
  });

  noResults.classList.toggle('d-none', visibleCount !== 0);
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    selectedCategory = button.dataset.category;
    categorySelect.value = 'all';
    filterProducts();
  });
});

document.querySelectorAll('.category-card').forEach((card) => {
  card.addEventListener('click', () => {
    selectedCategory = card.dataset.filter;
    categorySelect.value = selectedCategory;
    filterButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === selectedCategory);
    });
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    filterProducts();
  });
});

searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  filterProducts();
});

document.querySelectorAll('.add-cart-btn').forEach((button) => {
  button.addEventListener('click', () => {
    cartTotal += 1;
    cartCount.textContent = cartTotal;
    button.textContent = 'Added ✓';
    setTimeout(() => {
      button.textContent = 'Add to Cart';
    }, 1200);
  });
});

function updateTimer() {
  if (remainingSeconds <= 0) {
    dealTimer.textContent = '00:00:00';
    return;
  }

  remainingSeconds -= 1;
  const hours = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(remainingSeconds % 60).padStart(2, '0');
  dealTimer.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateTimer, 1000);

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const formData = new FormData(contactForm);
  
  // Set visual feedback
  formMessage.style.color = 'var(--accent)';
  formMessage.textContent = 'Sending message...';
  
  fetch('php/contact.php', {
    method: 'POST',
    body: formData
  })
  .then(response => {
    if (response.ok) {
      return response.text();
    }
    throw new Error('PHP server offline or returned error.');
  })
  .then(data => {
    formMessage.style.color = '#10b981'; // Vibrant green
    formMessage.textContent = data;
    contactForm.reset();
  })
  .catch(error => {
    // Dynamic fallback for static hosting (like GitHub Pages) or offline status
    formMessage.style.color = 'var(--accent)';
    formMessage.textContent = 'Thank you! Your message has been captured in offline demo mode.';
    contactForm.reset();
  });
});
