// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Progress tracker - save to localStorage
const checkboxes = document.querySelectorAll('.tracker-item input[type="checkbox"]');

// Load saved progress
checkboxes.forEach((checkbox, index) => {
    const savedState = localStorage.getItem(`progress-${index}`);
    if (savedState === 'true') {
        checkbox.checked = true;
    }

    // Save progress on change
    checkbox.addEventListener('change', function() {
        localStorage.setItem(`progress-${index}`, this.checked);
        updateProgressAnimation();
    });
});

// Add animation when checkbox is checked
function updateProgressAnimation() {
    const checkedCount = document.querySelectorAll('.tracker-item input[type="checkbox"]:checked').length;
    const totalCount = checkboxes.length;
    
    if (checkedCount === totalCount) {
        showCompletionMessage();
    }
}

function showCompletionMessage() {
    const message = document.createElement('div');
    message.className = 'completion-message';
    message.innerHTML = `
        <div class="completion-content">
            <h3>🙏 สาธุ! 🙏</h3>
            <p>คุณได้ศึกษามหาสติปัฏฐานสูตรครบถ้วนแล้ว</p>
            <p>ขอให้เจริญในธรรม</p>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .completion-message {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #8B4513, #654321);
            color: white;
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 10px 50px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideIn 0.5s ease-out;
        }
        
        .completion-content {
            text-align: center;
        }
        
        .completion-content h3 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }
        
        .completion-content p {
            font-size: 1.3rem;
            margin: 0.5rem 0;
        }
        
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(message);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        message.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => message.remove(), 500);
    }, 5000);
}

// Add slideOut animation
const slideOutStyle = document.createElement('style');
slideOutStyle.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -60%);
        }
    }
`;
document.head.appendChild(slideOutStyle);

// Foundation cards animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe all content cards and foundation cards
document.querySelectorAll('.content-card, .foundation-card, .practice-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Interactive breath animation control
const breathCircle = document.querySelector('.breath-circle');
if (breathCircle) {
    let isBreathing = true;
    
    breathCircle.addEventListener('click', function() {
        if (isBreathing) {
            this.style.animationPlayState = 'paused';
            isBreathing = false;
        } else {
            this.style.animationPlayState = 'running';
            isBreathing = true;
        }
    });
}

// Add hover effect to foundation cards
document.querySelectorAll('.foundation-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Navigation bar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Add transition to navbar
navbar.style.transition = 'transform 0.3s ease-in-out';

// Highlight current section in navigation
const sections = document.querySelectorAll('.section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = 'white';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#DAA520';
            link.style.fontWeight = 'bold';
        }
    });
});

// Add click animation to practice numbers
document.querySelectorAll('.practice-number, .step-number, .truth-number').forEach(number => {
    number.addEventListener('click', function() {
        this.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});

// Add tooltip functionality for Pali terms
const paliTerms = {
    'กายานุปัสสนา': 'การพิจารณาเห็นกายในกาย',
    'เวทนานุปัสสนา': 'การพิจารณาเห็นเวทนาในเวทนา',
    'จิตตานุปัสสนา': 'การพิจารณาเห็นจิตในจิต',
    'ธัมมานุปัสสนา': 'การพิจารณาเห็นธรรมในธรรม',
    'อานาปานสติ': 'สติระลึกรู้ลมหายใจเข้าออก',
    'สมาธิ': 'ความตั้งมั่นแห่งจิต',
    'วิปัสสนา': 'ปัญญาเห็นแจ้งตามความเป็นจริง'
};

// Create tooltip element
const tooltip = document.createElement('div');
tooltip.className = 'tooltip';
tooltip.style.cssText = `
    position: fixed;
    background: rgba(0, 0, 0, 0.9);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 5px;
    font-size: 0.9rem;
    pointer-events: none;
    z-index: 10000;
    display: none;
    max-width: 300px;
`;
document.body.appendChild(tooltip);

// Add hover listeners to all text content
document.querySelectorAll('h3, h4, h5').forEach(element => {
    element.addEventListener('mouseenter', function(e) {
        const text = this.textContent.trim();
        if (paliTerms[text]) {
            tooltip.textContent = paliTerms[text];
            tooltip.style.display = 'block';
        }
    });
    
    element.addEventListener('mousemove', function(e) {
        tooltip.style.left = e.clientX + 10 + 'px';
        tooltip.style.top = e.clientY + 10 + 'px';
    });
    
    element.addEventListener('mouseleave', function() {
        tooltip.style.display = 'none';
    });
});

// Print functionality
function printPage() {
    window.print();
}

// Add print button to each section
document.querySelectorAll('.section').forEach(section => {
    const printBtn = document.createElement('button');
    printBtn.textContent = '🖨️ พิมพ์หน้านี้';
    printBtn.className = 'print-button';
    printBtn.style.cssText = `
        display: none;
        position: absolute;
        top: 10px;
        right: 10px;
        padding: 0.5rem 1rem;
        background: var(--secondary-color);
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: background 0.3s;
    `;
    
    printBtn.addEventListener('mouseover', function() {
        this.style.background = 'var(--accent-color)';
    });
    
    printBtn.addEventListener('mouseout', function() {
        this.style.background = 'var(--secondary-color)';
    });
    
    printBtn.addEventListener('click', printPage);
    
    section.style.position = 'relative';
    section.appendChild(printBtn);
    
    section.addEventListener('mouseenter', function() {
        printBtn.style.display = 'block';
    });
    
    section.addEventListener('mouseleave', function() {
        printBtn.style.display = 'none';
    });
});

// Accessibility: Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// Add "Back to Top" button
const backToTop = document.createElement('button');
backToTop.innerHTML = '⬆️';
backToTop.className = 'back-to-top';
backToTop.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--secondary-color);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    display: none;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    transition: all 0.3s;
`;

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToTop.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.background = 'var(--accent-color)';
});

backToTop.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.background = 'var(--secondary-color)';
});

document.body.appendChild(backToTop);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

// Mobile menu toggle
const createMobileMenu = () => {
    const navLinks = document.querySelector('.nav-links');
    const toggleBtn = document.createElement('button');
    toggleBtn.innerHTML = '☰';
    toggleBtn.className = 'mobile-menu-toggle';
    toggleBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        padding: 0.5rem;
    `;
    
    toggleBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    document.querySelector('.navbar .container').insertBefore(
        toggleBtn,
        navLinks
    );
    
    // Add mobile styles
    const mobileStyle = document.createElement('style');
    mobileStyle.textContent = `
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: block !important;
            }
            
            .nav-links {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: var(--primary-color);
                flex-direction: column;
                padding: 1rem;
            }
            
            .nav-links.active {
                display: flex !important;
            }
        }
    `;
    document.head.appendChild(mobileStyle);
};

createMobileMenu();

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🙏 มหาสติปัฏฐานสูตร - พร้อมใช้งาน 🙏');