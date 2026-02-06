// Mobile Menu Toggle
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const navMenu = document.getElementById('nav-menu');
const navItems = document.querySelectorAll('.has-submenu');

if (menuOpen && menuClose && navMenu) {
    menuOpen.addEventListener('click', () => {
        navMenu.classList.add('active');
        menuOpen.style.display = 'none';
        menuClose.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    menuClose.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuOpen.style.display = 'flex';
        menuClose.style.display = 'none';
        document.body.style.overflow = '';
        // Close all submenus
        navItems.forEach(item => item.classList.remove('active'));
    });
}

// Submenu Toggle for Mobile
navItems.forEach(item => {
    const link = item.querySelector('a');
    if (link) {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                item.classList.toggle('active');
            }
        });
    }
});

// Search Toggle
const searchToggle = document.getElementById('search-toggle');
const searchForm = document.getElementById('search-form');

if (searchToggle && searchForm) {
    searchToggle.addEventListener('click', () => {
        const isVisible = searchForm.style.display !== 'none';
        searchForm.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible) {
            setTimeout(() => {
                const searchInput = document.getElementById('search-input');
                if (searchInput) {
                    searchInput.focus();
                }
            }, 100);
        }
    });

    // Close search when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchToggle.contains(e.target) && !searchForm.contains(e.target)) {
            searchForm.style.display = 'none';
        }
    });
}

// Search Form Submission
const searchFormElement = document.getElementById('search-form');
if (searchFormElement) {
    searchFormElement.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchInput = document.getElementById('search-input');
        if (searchInput && searchInput.value.trim()) {
            // Here you would typically redirect to a search results page
            console.log('Searching for:', searchInput.value);
            // window.location.href = `/search?q=${encodeURIComponent(searchInput.value)}`;
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuOpen.style.display = 'flex';
            menuClose.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            menuOpen.style.display = 'flex';
            menuClose.style.display = 'none';
            document.body.style.overflow = '';
            navItems.forEach(item => item.classList.remove('active'));
        }
    }, 250);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add active state to trending links
const trendingLinks = document.querySelectorAll('.trending-list a');
trendingLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        trendingLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

