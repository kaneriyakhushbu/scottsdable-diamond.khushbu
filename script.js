// Sample data
const jewelryData = [
    { id: 1, name: "Diamond Solitaire Ring", price: 2500, category: "rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400", description: "Elegant diamond solitaire ring with 18k gold band" },
    { id: 2, name: "Pearl Necklace", price: 850, category: "necklaces", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400", description: "Classic pearl necklace with sterling silver clasp" },
    { id: 3, name: "Gold Tennis Bracelet", price: 1200, category: "bracelets", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400", description: "Stunning gold tennis bracelet with cubic zirconia" },
    { id: 4, name: "Sapphire Earrings", price: 950, category: "earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400", description: "Blue sapphire drop earrings in white gold" },
    { id: 5, name: "Emerald Ring", price: 1800, category: "rings", image: "https://images.unsplash.com/photo-1603561596112-db1d4d4e4c3a?w=400", description: "Vintage emerald ring with diamond accents" },
    { id: 6, name: "Rose Gold Chain", price: 650, category: "necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400", description: "Delicate rose gold chain necklace" }
];

const blogData = [
    { id: 1, title: "The Art of Diamond Selection", excerpt: "Learn how to choose the perfect diamond for your special occasion...", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400", date: "2024-01-15", content: "Choosing the perfect diamond is an art that requires understanding the 4 Cs: Cut, Color, Clarity, and Carat weight. Each of these factors plays a crucial role in determining the beauty and value of your diamond..." },
    { id: 2, title: "Caring for Your Precious Jewelry", excerpt: "Essential tips to keep your jewelry sparkling for years to come...", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400", date: "2024-01-10", content: "Proper jewelry care ensures your precious pieces maintain their beauty and value over time. Regular cleaning, proper storage, and professional maintenance are key to preserving your investment..." },
    { id: 3, title: "Trending Jewelry Styles 2024", excerpt: "Discover the latest trends in luxury jewelry this season...", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400", date: "2024-01-05", content: "This year's jewelry trends embrace both classic elegance and modern innovation. From statement earrings to delicate layered necklaces, discover what's making waves in the luxury jewelry world..." }
];

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show target page with animation
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetPage + '-page') {
                    setTimeout(() => page.classList.add('active'), 100);
                }
            });
        });
    });
    
    // Initialize jewelry grid
    renderJewelryGrid(jewelryData);
    
    // Initialize blog grid
    renderBlogGrid(blogData);
    
    // Setup event listeners
    setupEventListeners();
});

// Jewelry grid rendering
function renderJewelryGrid(items) {
    const grid = document.getElementById('jewelry-grid');
    grid.innerHTML = items.map(item => `
        <div class="jewelry-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="jewelry-image">
            <div class="jewelry-info">
                <h3 class="jewelry-title">${item.name}</h3>
                <p class="jewelry-price">$${item.price}</p>
                <p class="jewelry-description">${item.description}</p>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to jewelry items
    document.querySelectorAll('.jewelry-item').forEach(item => {
        item.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const product = jewelryData.find(p => p.id === id);
            showProductModal(product);
        });
    });
}

// Blog grid rendering
function renderBlogGrid(posts) {
    const grid = document.getElementById('blog-grid');
    grid.innerHTML = posts.map(post => `
        <div class="blog-card" data-id="${post.id}">
            <img src="${post.image}" alt="${post.title}" class="blog-image">
            <div class="blog-content">
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <span>${new Date(post.date).toLocaleDateString()}</span>
                    <span>Read More →</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to blog cards
    document.querySelectorAll('.blog-card').forEach(card => {
        card.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const post = blogData.find(p => p.id === id);
            showBlogModal(post);
        });
    });
}

// Product modal
function showProductModal(product) {
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <div class="product-modal-content">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-details">
                <h2>${product.name}</h2>
                <p class="product-price">$${product.price}</p>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart-btn">Add to Cart</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Blog modal
function showBlogModal(post) {
    const modal = document.getElementById('blog-modal');
    const modalBody = document.getElementById('blog-modal-body');
    
    modalBody.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="blog-detail-image">
        <h1 class="blog-detail-title">${post.title}</h1>
        <div class="blog-detail-meta">Published on ${new Date(post.date).toLocaleDateString()}</div>
        <div class="blog-detail-content">${post.content}</div>
        <div class="share-buttons">
            <a href="#" class="share-btn instagram"><i class="fab fa-instagram"></i> Instagram</a>
            <a href="#" class="share-btn whatsapp"><i class="fab fa-whatsapp"></i> WhatsApp</a>
            <a href="#" class="share-btn twitter"><i class="fab fa-twitter"></i> Twitter</a>
        </div>
    `;
    
    modal.classList.add('active');
}

// Setup event listeners
function setupEventListeners() {
    // Filter and sort functionality
    const filterDropdown = document.getElementById('jewelry-filter');
    const sortDropdown = document.getElementById('jewelry-sort');
    
    filterDropdown.addEventListener('change', function() {
        const category = this.value;
        const filteredItems = category === 'all' ? jewelryData : jewelryData.filter(item => item.category === category);
        renderJewelryGrid(filteredItems);
    });
    
    sortDropdown.addEventListener('change', function() {
        const sortBy = this.value;
        let sortedItems = [...jewelryData];
        
        switch(sortBy) {
            case 'price-low':
                sortedItems.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sortedItems.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                sortedItems.sort((a, b) => b.id - a.id);
                break;
        }
        
        renderJewelryGrid(sortedItems);
    });
    
    // Modal close functionality
    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal-overlay').classList.remove('active');
        });
    });
    
    // Close modal on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
    
    // Booking form
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Booking request submitted! We will contact you soon.');
        this.reset();
    });
    
    // Load more blog posts
    const loadMoreBtn = document.getElementById('load-more');
    loadMoreBtn.addEventListener('click', function() {
        // Simulate loading more posts
        this.textContent = 'Loading...';
        setTimeout(() => {
            this.textContent = 'Load More';
            alert('No more posts to load');
        }, 1000);
    });
    
    // Chat widget
    const chatBubble = document.getElementById('chat-bubble');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.querySelector('.chat-close');
    const chatSend = document.querySelector('.chat-send');
    const chatInput = document.querySelector('.chat-input');
    
    chatBubble.addEventListener('click', function() {
        chatWindow.classList.add('active');
    });
    
    chatClose.addEventListener('click', function() {
        chatWindow.classList.remove('active');
    });
    
    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            const messagesContainer = document.querySelector('.chat-messages');
            messagesContainer.innerHTML += `
                <div class="message user-message">${message}</div>
                <div class="message bot-message">Thank you for your message! Our team will get back to you shortly.</div>
            `;
            chatInput.value = '';
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }
}