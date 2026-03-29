// Космический фон с астероидами
function initSpaceBackground() {
    const canvas = document.getElementById('space-bg');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Звезды
    const stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            opacity: Math.random()
        });
    }
    
    // Астероиды
    const asteroids = [];
    for (let i = 0; i < 10; i++) {
        asteroids.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 30 + 10,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            rotation: 0
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Рисуем звезды
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.fill();
            
            star.opacity += (Math.random() - 0.5) * 0.05;
            star.opacity = Math.max(0.1, Math.min(1, star.opacity));
        });
        
        // Рисуем астероиды
        asteroids.forEach(asteroid => {
            ctx.save();
            ctx.translate(asteroid.x, asteroid.y);
            ctx.rotate(asteroid.rotation);
            
            const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, asteroid.radius);
            gradient.addColorStop(0, 'rgba(102, 126, 234, 0.8)');
            gradient.addColorStop(0.5, 'rgba(118, 75, 162, 0.6)');
            gradient.addColorStop(1, 'rgba(240, 147, 251, 0.3)');
            
            ctx.beginPath();
            ctx.arc(0, 0, asteroid.radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
            
            ctx.restore();
            
            asteroid.x += asteroid.speedX;
            asteroid.y += asteroid.speedY;
            asteroid.rotation += 0.01;
            
            if (asteroid.x < -50) asteroid.x = canvas.width + 50;
            if (asteroid.x > canvas.width + 50) asteroid.x = -50;
            if (asteroid.y < -50) asteroid.y = canvas.height + 50;
            if (asteroid.y > canvas.height + 50) asteroid.y = -50;
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Робот следит за мышкой
function initRobot() {
    const robot = document.getElementById('robot');
    const robotHead = robot.querySelector('.robot-head');
    
    document.addEventListener('mousemove', (e) => {
        const robotRect = robot.getBoundingClientRect();
        const robotCenterX = robotRect.left + robotRect.width / 2;
        const robotCenterY = robotRect.top + robotRect.height / 4;
        
        const angle = Math.atan2(e.clientY - robotCenterY, e.clientX - robotCenterX);
        const degrees = angle * (180 / Math.PI);
        
        const maxRotation = 20;
        const clampedRotation = Math.max(-maxRotation, Math.min(maxRotation, degrees / 5));
        
        robotHead.style.transform = `rotate(${clampedRotation}deg)`;
    });
}


// Анимации при скролле
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-in').forEach(el => {
        observer.observe(el);
    });
}

// Плавный скролл
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Демо AI комментирования
function initDemo() {
    const demoPost = document.getElementById('demo-post');
    if (!demoPost) return;
    
    const comments = [
        { text: "Отличный пост! Мы тоже используем AI для автоматизации 🚀", delay: 2000 },
        { text: "Интересный подход. Как вы решаете проблему с качеством лидов?", delay: 4000 },
        { text: "Threads действительно недооценен. Спасибо за инсайт!", delay: 6000 }
    ];
    
    const commentsContainer = document.getElementById('demo-comments');
    
    comments.forEach((comment, index) => {
        setTimeout(() => {
            const commentEl = document.createElement('div');
            commentEl.className = 'glass rounded-xl p-4 mb-3 fade-in visible';
            commentEl.innerHTML = `
                <div class="flex items-start gap-3">
                    <div class="w-10 h-10 gradient-bg rounded-full flex-shrink-0"></div>
                    <div>
                        <p class="font-bold mb-1">AI Bot ${index + 1}</p>
                        <p class="text-gray-300">${comment.text}</p>
                    </div>
                </div>
            `;
            commentsContainer.appendChild(commentEl);
        }, comment.delay);
    });
}

// Форма контакта
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: form.name.value,
            email: form.email.value,
            message: form.message.value
        };
        
        // Валидация
        if (!formData.name || !formData.email || !formData.message) {
            showToast('Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        if (!isValidEmail(formData.email)) {
            showToast('Пожалуйста, введите корректный email', 'error');
            return;
        }
        
        // Симуляция отправки
        showToast('Отправка...', 'info');
        
        setTimeout(() => {
            showToast('Спасибо! Мы свяжемся с вами в ближайшее время', 'success');
            form.reset();
        }, 1500);
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 px-6 py-4 rounded-xl font-semibold z-50 fade-in visible`;
    
    const colors = {
        success: 'bg-green-600',
        error: 'bg-red-600',
        info: 'bg-blue-600'
    };
    
    toast.classList.add(colors[type] || colors.info);
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    initSpaceBackground();
    initRobot();
    initScrollAnimations();
    initDemo();
    initContactForm();
});
