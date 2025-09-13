// Technical Documentation Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initializeNavigation();
    initializeScrollSpy();
    initializeSmoothScrolling();
    initializeActiveSection();
    initializeSearch();
    initializeMobileMenu();
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    // Create mobile menu toggle button
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
    document.body.appendChild(menuToggle);
    
    // Create overlay for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'navbar-overlay';
    document.body.appendChild(overlay);
    
    const navbar = document.getElementById('navbar');
    
    menuToggle.addEventListener('click', function() {
        const isShowing = navbar.classList.contains('show');
        
        if (isShowing) {
            closeMobileMenu();
        } else {
            navbar.classList.add('show');
            overlay.classList.add('show');
            this.innerHTML = '✕';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });
    
    // Close menu when clicking overlay
    overlay.addEventListener('click', function() {
        closeMobileMenu();
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && !menuToggle.contains(e.target) && !overlay.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
}

function closeMobileMenu() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const overlay = document.querySelector('.navbar-overlay');
    
    if (navbar.classList.contains('show')) {
        navbar.classList.remove('show');
        if (overlay) {
            overlay.classList.remove('show');
        }
        if (menuToggle) {
            menuToggle.innerHTML = '☰';
        }
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Enhanced scroll spy functionality
function initializeScrollSpy() {
    const sections = document.querySelectorAll('.main-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Intersection Observer for better performance
    const observer = new IntersectionObserver((entries) => {
        let visibleSections = [];
        
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                visibleSections.push({
                    element: entry.target,
                    ratio: entry.intersectionRatio,
                    top: entry.boundingClientRect.top
                });
            }
        });
        
        // Find the most visible section (closest to top or highest intersection ratio)
        if (visibleSections.length > 0) {
            const activeSection = visibleSections.reduce((prev, current) => {
                // Prefer section closer to top of viewport
                if (Math.abs(current.top) < Math.abs(prev.top)) {
                    return current;
                }
                // If similar distance, prefer higher intersection ratio
                if (Math.abs(current.top - prev.top) < 50) {
                    return current.ratio > prev.ratio ? current : prev;
                }
                return prev;
            });
            
            const id = activeSection.element.getAttribute('id');
            updateActiveNavigation(id, navLinks, sections);
        }
    }, {
        rootMargin: '-10% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
    });
    
    // Fallback scroll listener for more precise control
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            updateScrollSpy(sections, navLinks);
        }, 50);
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Initialize on load
    setTimeout(() => updateScrollSpy(sections, navLinks), 100);
}

// Update active navigation based on scroll position
function updateScrollSpy(sections, navLinks) {
    const scrollPosition = window.scrollY + window.innerHeight * 0.3;
    let activeSection = null;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionBottom = sectionTop + sectionHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            activeSection = section;
        }
    });
    
    // If no section is active, find the closest one
    if (!activeSection) {
        let closestSection = sections[0];
        let closestDistance = Math.abs(sections[0].offsetTop - scrollPosition);
        
        sections.forEach(section => {
            const distance = Math.abs(section.offsetTop - scrollPosition);
            if (distance < closestDistance) {
                closestDistance = distance;
                closestSection = section;
            }
        });
        
        activeSection = closestSection;
    }
    
    if (activeSection) {
        const id = activeSection.getAttribute('id');
        updateActiveNavigation(id, navLinks, sections);
    }
}

// Update active navigation helper
function updateActiveNavigation(activeId, navLinks, sections) {
    // Update nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
            
            // Scroll nav link into view if needed
            const navbar = document.getElementById('navbar');
            const linkRect = link.getBoundingClientRect();
            const navbarRect = navbar.getBoundingClientRect();
            
            if (linkRect.top < navbarRect.top + 100 || linkRect.bottom > navbarRect.bottom - 100) {
                link.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                    inline: 'nearest'
                });
            }
        }
    });
    
    // Update sections
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.getAttribute('id') === activeId) {
            section.classList.add('active');
        }
    });
}

// Enhanced smooth scrolling
function initializeSmoothScrolling() {
    // Add smooth scrolling to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 20;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active section highlighting
function initializeActiveSection() {
    const sections = document.querySelectorAll('.main-section');
    
    // Add intersection observer for section highlighting
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const navLinks = document.querySelectorAll('.nav-link');
    const activeLink = document.querySelector('.nav-link.active');
    
    if (!activeLink) return;
    
    const currentIndex = Array.from(navLinks).indexOf(activeLink);
    let newIndex = currentIndex;
    
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            newIndex = currentIndex > 0 ? currentIndex - 1 : navLinks.length - 1;
            break;
        case 'ArrowDown':
            e.preventDefault();
            newIndex = currentIndex < navLinks.length - 1 ? currentIndex + 1 : 0;
            break;
        case 'Home':
            e.preventDefault();
            newIndex = 0;
            break;
        case 'End':
            e.preventDefault();
            newIndex = navLinks.length - 1;
            break;
        default:
            return;
    }
    
    navLinks[newIndex].click();
    navLinks[newIndex].focus();
});

// Search functionality
function initializeSearch() {
    // Create search container
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search documentation...';
    searchInput.className = 'search-input';
    searchInput.id = 'search-input';
    
    const clearButton = document.createElement('button');
    clearButton.className = 'search-clear';
    clearButton.innerHTML = '✕';
    clearButton.title = 'Clear search';
    clearButton.style.display = 'none';
    
    searchContainer.appendChild(searchInput);
    searchContainer.appendChild(clearButton);
    
    const navbar = document.getElementById('navbar');
    const header = navbar.querySelector('header');
    
    if (header) {
        header.appendChild(searchContainer);
        
        // Search input event listener
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            performSearch(query);
            
            // Show/hide clear button
            clearButton.style.display = query ? 'block' : 'none';
        });
        
        // Clear button event listener
        clearButton.addEventListener('click', function() {
            searchInput.value = '';
            performSearch('');
            clearButton.style.display = 'none';
            searchInput.focus();
        });
        
        // Enter key to focus first visible section
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const firstVisibleSection = document.querySelector('.main-section[style*="display: block"], .main-section:not([style*="display: none"])');
                if (firstVisibleSection) {
                    firstVisibleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    }
}

// Perform search function
function performSearch(query) {
    const sections = document.querySelectorAll('.main-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Clear previous highlights
    sections.forEach(section => removeHighlights(section));
    
    if (query === '') {
        // Show all sections and nav links
        sections.forEach(section => {
            section.style.display = 'block';
            section.style.opacity = '1';
        });
        navLinks.forEach(link => {
            link.style.display = 'block';
            link.style.opacity = '1';
        });
        // Hide no results message when search is cleared
        showNoResultsMessage(false, '');
        return;
    }
    
    let hasResults = false;
    
    sections.forEach((section, index) => {
        const text = section.textContent.toLowerCase();
        const sectionId = section.id;
        const correspondingNavLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (text.includes(query)) {
            section.style.display = 'block';
            section.style.opacity = '1';
            if (correspondingNavLink) {
                correspondingNavLink.style.display = 'block';
                correspondingNavLink.style.opacity = '1';
            }
            highlightText(section, query);
            hasResults = true;
        } else {
            section.style.display = 'none';
            section.style.opacity = '0.3';
            if (correspondingNavLink) {
                correspondingNavLink.style.display = 'none';
                correspondingNavLink.style.opacity = '0.3';
            }
        }
    });
    
    // Show "no results" message only if there are no results and query is not empty
    showNoResultsMessage(!hasResults && query.length > 0, query);
}

// Show no results message
function showNoResultsMessage(show, query) {
    let noResultsDiv = document.getElementById('no-results-message');
    
    if (show) {
        if (!noResultsDiv) {
            noResultsDiv = document.createElement('div');
            noResultsDiv.id = 'no-results-message';
            noResultsDiv.className = 'no-results';
            document.getElementById('main-doc').appendChild(noResultsDiv);
        }
        noResultsDiv.innerHTML = `
            <h3>No results found</h3>
            <p>No sections match your search for "<strong>${query}</strong>". Try different keywords or check your spelling.</p>
        `;
        noResultsDiv.style.display = 'block';
    } else {
        if (noResultsDiv) {
            noResultsDiv.style.display = 'none';
        }
    }
}

// Text highlighting helper
function highlightText(element, query) {
    // Skip if query is empty or too short
    if (!query || query.length < 2) return;
    
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function(node) {
                // Skip script and style elements
                if (node.parentNode.tagName === 'SCRIPT' || node.parentNode.tagName === 'STYLE') {
                    return NodeFilter.FILTER_REJECT;
                }
                // Skip already highlighted content
                if (node.parentNode.tagName === 'MARK') {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        },
        false
    );
    
    const textNodes = [];
    let node;
    
    while (node = walker.nextNode()) {
        if (node.textContent.trim().length > 0) {
            textNodes.push(node);
        }
    }
    
    // Escape special regex characters in query
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQuery})`, 'gi');
    
    textNodes.forEach(textNode => {
        const text = textNode.textContent;
        
        if (regex.test(text)) {
            const parent = textNode.parentNode;
            const highlightedText = text.replace(regex, '<mark class="search-highlight">$1</mark>');
            
            // Create a temporary container
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = highlightedText;
            
            // Replace the text node with highlighted content
            const fragment = document.createDocumentFragment();
            while (tempDiv.firstChild) {
                fragment.appendChild(tempDiv.firstChild);
            }
            
            parent.replaceChild(fragment, textNode);
        }
    });
}

// Remove highlights helper
function removeHighlights(element) {
    const marks = element.querySelectorAll('mark.search-highlight');
    marks.forEach(mark => {
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize(); // Merge adjacent text nodes
    });
}

// Progress indicator
function initializeProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            progressFill.style.width = scrolled + '%';
        }
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    // Add a small delay to ensure all elements are loaded
    setTimeout(() => {
        initializeProgressIndicator();
    }, 100);
});

// Back to top functionality
function initializeBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize back to top on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        initializeBackToTop();
    }, 200);
});