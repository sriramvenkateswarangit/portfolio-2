// Smooth Scroll to Element
function scrollTo(selector) {
    const element = document.querySelector(selector);
    if (element) {
        const offsetTop = element.offsetTop;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Typing Animation
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const typingText = document.querySelector('.typing-text');
    typeWriter(typingText, "Hi, I'm Sriram", 100);
    
    // Canvas background animation
    initCanvasBackground();
    
    // Initialize event listeners
    setupEventListeners();
    
    // Initialize scrolling elements
    observeElements();
    
    // Initialize profile image upload
    initializeProfileUpload();
});

// Dark Mode Toggle
function setupEventListeners() {
    const themeToggle = document.getElementById('theme-toggle');
    const chatToggle = document.getElementById('chat-toggle');
    const closeChat = document.getElementById('close-chat');
    
    // Set dark mode as default (black background)
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark-mode');
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const theme = document.body.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
        localStorage.setItem('theme', theme);
        themeToggle.innerHTML = theme === 'dark-mode' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
    
    // Chatbot toggle
    chatToggle.addEventListener('click', () => {
        const chatWidget = document.querySelector('.chatbot-widget');
        chatWidget.classList.add('active');
        chatToggle.classList.add('active');
        document.getElementById('chat-input').focus();
    });
    
    closeChat.addEventListener('click', () => {
        const chatWidget = document.querySelector('.chatbot-widget');
        chatWidget.classList.remove('active');
        chatToggle.classList.remove('active');
    });
    
    // Voice intro
    document.getElementById('voice-intro').addEventListener('click', playVoiceIntro);
    
    // Hero buttons smooth scroll
    document.querySelectorAll('.hero-buttons .btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const onclick = button.getAttribute('onclick');
            if (onclick && onclick.includes('scrollTo')) {
                e.preventDefault();
                const match = onclick.match(/scrollTo\('([^']+)'\)/);
                if (match) {
                    scrollTo(match[1]);
                }
            }
        });
    });
    
    // Navigation links smooth scroll
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const selector = href;
                const element = document.querySelector(selector);
                if (element) {
                    const offsetTop = element.offsetTop;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Canvas Background Animation
function initCanvasBackground() {
    const canvas = document.getElementById('canvas-background');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    let particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.radius = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        draw() {
            ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw lines between nearby particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    });
}

// Smooth Scroll
function scrollTo(selector) {
    const element = document.querySelector(selector);
    if (element) {
        const offsetTop = element.offsetTop;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Intersection Observer for animations
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    document.querySelectorAll('.skill-card, .project-card, .contact-item').forEach(element => {
        observer.observe(element);
    });
}

// Voice Intro
function playVoiceIntro() {
    const message = "Hi, I'm Sriram, an ECE engineer passionate about AI and IoT. I love building intelligent systems that bridge hardware and software.";
    
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(message);
        utterance.rate = 1;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
    } else {
        alert('Speech synthesis not supported in this browser');
    }
}

// ML Demo: Spam Classifier
function predictSpam() {
    const input = document.getElementById('spam-input').value.toLowerCase();
    const result = document.getElementById('spam-result');
    
    if (!input.trim()) {
        result.textContent = 'Please enter some text';
        result.classList.add('active');
        return;
    }
    
    // Simple keyword-based spam detection
    const spamKeywords = ['win', 'click here', 'buy now', 'limited time', 'act now', 'free money', 'congratulations'];
    const isSpam = spamKeywords.some(keyword => input.includes(keyword));
    const confidence = Math.random() * 20 + 75;
    
    result.innerHTML = `
        <strong>${isSpam ? '🚫 SPAM' : '✅ NOT SPAM'}</strong><br>
        Confidence: ${confidence.toFixed(1)}%
    `;
    result.classList.add('active');
}

// ML Demo: House Price Prediction
function predictPrice() {
    const area = parseFloat(document.getElementById('price-area').value);
    const beds = parseFloat(document.getElementById('price-beds').value);
    const result = document.getElementById('price-result');
    
    if (!area || !beds) {
        result.textContent = 'Please enter valid values';
        result.classList.add('active');
        return;
    }
    
    // Simple linear model simulation
    const price = (area * 150 + beds * 50000 + 25000) / 100000;
    const confidence = 92;
    
    result.innerHTML = `
        <strong>Predicted Price: ₹${price.toFixed(2)} Lakhs</strong><br>
        Confidence: ${confidence}%
    `;
    result.classList.add('active');
}

// IoT Demo: Device Controls
function toggleDevice(device) {
    const status = document.getElementById('device-status');
    const button = event.target.closest('.device-btn');
    
    button.classList.toggle('active');
    
    const devices = {
        'light': 'Light is now ' + (button.classList.contains('active') ? 'ON 💡' : 'OFF'),
        'fan': 'Fan is now ' + (button.classList.contains('active') ? 'ON ⚡' : 'OFF'),
        'ac': 'AC is now ' + (button.classList.contains('active') ? 'ON ❄️' : 'OFF')
    };
    
    status.textContent = devices[device];
}

// Face Detection Demo
function startFaceDemo() {
    const canvas = document.getElementById('face-canvas');
    const result = document.getElementById('face-result');
    
    result.innerHTML = '<em>Accessing camera...</em>';
    result.classList.add('active');
    
    // Simulated face detection
    setTimeout(() => {
        result.innerHTML = '<strong>✓ Face Detected!</strong><br>Confidence: 98.5%<br>Location: Center<br>Emotion: Happy 😊';
        canvas.style.display = 'block';
    }, 1500);
}

// Form Submission
function handleFormSubmit(event) {
    event.preventDefault();
    alert('Thank you for your message! I will get back to you soon. 🚀');
    event.target.reset();
}

// Profile Image Upload
function initializeProfileUpload() {
    const profileCircle = document.querySelector('.profile-circle');
    const profileImage = document.getElementById('profile-image');
    
    if (!profileCircle) return;
    
    // Create hidden file input
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);
    
    // Click to upload
    profileCircle.style.cursor = 'pointer';
    profileCircle.addEventListener('click', () => fileInput.click());
    
    // Handle file selection
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                profileImage.src = event.target.result;
                localStorage.setItem('profile-image', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Load saved profile image
    const savedImage = localStorage.getItem('profile-image');
    if (savedImage) {
        profileImage.src = savedImage;
    }
    
    // Add hover effect
    profileCircle.addEventListener('mouseenter', () => {
        profileCircle.style.transform = 'scale(1.05)';
    });
    
    profileCircle.addEventListener('mouseleave', () => {
        profileCircle.style.transform = 'scale(1)';
    });
}

// Temperature Chart (Chart.js)
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const tempCanvas = document.getElementById('temp-chart');
        if (tempCanvas) {
            const ctx = tempCanvas.getContext('2d');
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                    datasets: [{
                        label: 'Temperature (°C)',
                        data: [22, 20, 24, 28, 30, 28, 25],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#a855f7',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 15,
                            max: 35
                        }
                    }
                }
            });
        }
    }, 1000);
});
