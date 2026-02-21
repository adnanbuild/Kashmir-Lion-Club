document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navbar Scroll Effect ---
    const nav = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('glass-nav', 'py-4');
            nav.classList.remove('py-6', 'border-transparent');
        } else {
            nav.classList.remove('glass-nav', 'py-4');
            nav.classList.add('py-6', 'border-transparent');
        }
    });

    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
        });
    });

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // --- Reviews Slider Logic ---
    const reviews = [
        {
            text: "The best bike rental experience in Srinagar. The Royal Enfield was in mint condition and handled the Leh-Manali highway like a beast. Highly recommend Kashmir Lion Club!",
            name: "Sameer Khan",
            location: "Mumbai, India"
        },
        {
            text: "Amazing service! We rented three Himalayans for our trip to Gurez Valley. The bikes were new, and the team provided us with extra gear and route maps. 5 stars!",
            name: "Rahul & Priya",
            location: "Delhi, India"
        },
        {
            text: "Hassle-free booking and return process. The scooter was perfect for exploring Srinagar city and the Mughal Gardens. Very affordable rates.",
            name: "Sarah Jenkins",
            location: "UK"
        }
    ];

    let currentReview = 0;
    const reviewText = document.querySelector('#testimonial-container p');
    const reviewName = document.querySelector('#testimonial-container h5');
    const reviewLoc = document.querySelector('#testimonial-container span');
    const container = document.getElementById('testimonial-container');

    function updateReview(index) {
        // Fade out
        container.style.opacity = 0;
        
        setTimeout(() => {
            reviewText.textContent = `"${reviews[index].text}"`;
            reviewName.textContent = reviews[index].name;
            reviewLoc.textContent = reviews[index].location;
            
            // Fade in
            container.style.opacity = 1;
        }, 500);
    }

    document.getElementById('next-review').addEventListener('click', () => {
        currentReview = (currentReview + 1) % reviews.length;
        updateReview(currentReview);
    });

    document.getElementById('prev-review').addEventListener('click', () => {
        currentReview = (currentReview - 1 + reviews.length) % reviews.length;
        updateReview(currentReview);
    });

    // Auto slide reviews every 5 seconds
    setInterval(() => {
        currentReview = (currentReview + 1) % reviews.length;
        updateReview(currentReview);
    }, 5000);

    // --- Booking Helper ---
    window.openBooking = function(bikeName) {
        const select = document.getElementById('bike-select');
        select.value = bikeName; // Attempt to select option
        
        // If exact match isn't found (e.g. shorthand vs full name), select first or specific index
        // This is a simple implementation, ideally values would match IDs
        
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };
});