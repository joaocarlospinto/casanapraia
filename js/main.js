document.addEventListener("DOMContentLoaded", () => {
    // Reveal elements on scroll effect
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = revealElements[i].getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add("active");
            }
        }
    };
    
    // Initial reveal
    revealOnScroll();
    
    // Header shadow on scroll
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        revealOnScroll();
        
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
            header.style.borderBottom = "1px solid rgba(209, 92, 14, 0.15)";
        } else {
            header.style.boxShadow = "none";
            header.style.borderBottom = "1px solid rgba(209, 92, 14, 0.1)";
        }
    };
    
    window.addEventListener("scroll", handleScroll);
    
    // Optional: Booking Button Interactivity
    const bookingBtn = document.querySelector('.booking-widget .primary-button');
    if (bookingBtn) {
        bookingBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = bookingBtn.innerHTML;
            bookingBtn.innerHTML = "Checking...";
            
            setTimeout(() => {
                bookingBtn.innerHTML = "Available!" + '<span class="material-symbols-outlined">check_circle</span>';
                bookingBtn.style.backgroundColor = "#2e7d32";
                
                setTimeout(() => {
                    bookingBtn.innerHTML = originalText;
                    bookingBtn.style.backgroundColor = "";
                }, 3000);
            }, 1000);
        });
    }
});
