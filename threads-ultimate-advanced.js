// ============================================
// LOADING SCREEN
// ============================================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => loadingScreen.remove(), 800);
    }, 2500);
}

// ============================================
// CUSTOM CURSOR WITH PARTICLES
// ============================================
let cursorX = 0, cursorY = 0;
let trailX = 0, trailY = 0;

function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const trail = document.getElementById('cursor-trail');
    let lastParticleTime = 0;
    
    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        const now = Date.now();
        if (now - lastParticleTime > 50) {
            createParticle(cursorX, cursorY);
            lastParticleTime = now;
        }
    });
    
    function animateTrail() {
        trailX += (cursorX - trailX) * 0.15;
        trailY += (cursorY - trailY) * 0.15;
        
        trail.style.left = trailX + 'px';
        trail.style.top = trailY + 'px';
        
        requestAnimationFrame(animateTrail);
    }
    animateTrail();
    
    document.querySelectorAll('button, a, .cursor-interactive').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    const tx = (Math.random() - 0.5) * 50;
    const ty = (Math.random() - 0.5) * 50;
    particle.style.setProperty('--tx', tx + 'px');
    particle.style.setProperty('--ty', ty + 'px');
    
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
}

// ============================================
// PARALLAX SCROLLING
// ============================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        document.querySelectorAll('[data-parallax]').forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    });
}


// ============================================
// SPACE BACKGROUND WITH ASTEROIDS
// ============================================
function initSpaceBackground() {
    const canvas = document.getElementById('space-bg');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            opacity: Math.random()
        });
    }
    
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
        
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.fill();
            
            star.opacity += (Math.random() - 0.5) * 0.05;
            star.opacity = Math.max(0.1, Math.min(1, star.opacity));
        });
        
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

// ============================================
// ROBOT MOUSE TRACKING
// ============================================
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


// ============================================
// 3D TILT CARDS
// ============================================
function init3DTiltCards() {
    const cards = document.querySelectorAll('.tilt-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// ============================================
// MORPHING TEXT
// ============================================
function initMorphingText() {
    const morphText = document.getElementById('morph-text');
    if (!morphText) return;
    
    const texts = [
        'AI для маркетологов',
        'AI для стартапов',
        'AI для агентств',
        'AI для SaaS',
        'AI для инфобизнеса',
        'AI для экспертов'
    ];
    
    let currentIndex = 0;
    
    function typeText(text, callback) {
        let i = 0;
        morphText.textContent = '';
        
        const interval = setInterval(() => {
            morphText.textContent += text[i];
            i++;
            
            if (i >= text.length) {
                clearInterval(interval);
                setTimeout(callback, 2000);
            }
        }, 100);
    }
    
    function deleteText(callback) {
        const text = morphText.textContent;
        let i = text.length;
        
        const interval = setInterval(() => {
            morphText.textContent = text.substring(0, i);
            i--;
            
            if (i < 0) {
                clearInterval(interval);
                callback();
            }
        }, 50);
    }
    
    function cycle() {
        typeText(texts[currentIndex], () => {
            deleteText(() => {
                currentIndex = (currentIndex + 1) % texts.length;
                cycle();
            });
        });
    }
    
    cycle();
}

// ============================================
// MAGNETIC BUTTONS
// ============================================
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
        
        btn.addEventListener('click', (e) => {
            createRipple(e, btn);
        });
    });
}

function createRipple(e, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.className = 'ripple';
    
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}


// ============================================
// LIVE COUNTER (FOMO)
// ============================================
function initLiveCounter() {
    const counter = document.getElementById('live-counter');
    if (!counter) return;
    
    let count = 8547;
    
    setInterval(() => {
        count += Math.floor(Math.random() * 3) + 1;
        counter.textContent = count.toLocaleString();
    }, 5000);
}

// ============================================
// COUNTDOWN TIMER
// ============================================
function initCountdownTimer() {
    const timer = document.getElementById('countdown-timer');
    if (!timer) return;
    
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);
    
    function updateTimer() {
        const now = new Date();
        const diff = endDate - now;
        
        if (diff <= 0) {
            timer.innerHTML = '<span class="text-red-500">Акция завершена!</span>';
            return;
        }
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        const color = hours < 1 ? 'text-red-500' : 'text-purple-400';
        timer.innerHTML = `
            <span class="${color} font-mono text-3xl font-black">
                ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}
            </span>
        `;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// ============================================
// SCROLL PROGRESS BAR
// ============================================
function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ============================================
// SOCIAL PROOF NOTIFICATIONS
// ============================================
function initSocialProof() {
    const notifications = [
        { name: 'Иван', city: 'Москва', action: 'купил подписку на 12 месяцев' },
        { name: 'Мария', city: 'Санкт-Петербург', action: 'начала использовать PLAZMA' },
        { name: 'Дмитрий', city: 'Казань', action: 'получил первых 10 лидов' },
        { name: 'Елена', city: 'Новосибирск', action: 'купил 5 аккаунтов Threads' },
        { name: 'Алексей', city: 'Екатеринбург', action: 'подключил AI-чатинг' }
    ];
    
    let lastNotificationTime = Date.now();
    
    function showNotification() {
        const now = Date.now();
        if (now - lastNotificationTime < 8000) return;
        
        const notification = notifications[Math.floor(Math.random() * notifications.length)];
        
        const el = document.createElement('div');
        el.className = 'fixed bottom-24 left-6 glass rounded-xl p-4 z-50 fade-in visible max-w-sm';
        el.style.animation = 'slideInLeft 0.5s, slideOutLeft 0.5s 7s';
        el.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 gradient-bg rounded-full flex items-center justify-center font-bold">
                    ${notification.name[0]}
                </div>
                <div>
                    <p class="font-semibold text-sm">${notification.name} из ${notification.city}</p>
                    <p class="text-xs text-gray-400">${notification.action}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(el);
        lastNotificationTime = now;
        
        setTimeout(() => el.remove(), 7500);
    }
    
    setInterval(showNotification, 15000);
    setTimeout(showNotification, 5000);
}

// ============================================
// LIVE CHAT SIMULATOR
// ============================================
function initLiveChatSimulator() {
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');
    
    if (!chatInput || !chatSend || !chatMessages) return;
    
    const aiResponses = [
        'Отличный вопрос! PLAZMA автоматизирует поиск клиентов в Threads через AI.',
        'Да, первые результаты появляются через 24-48 часов после запуска.',
        'Стоимость от $50/месяц. Окупается с первых 2-3 лидов.',
        'Абсолютно безопасно! AI имитирует поведение человека, 0 блокировок за 2 года.',
        'Можете начать прямо сейчас! Заполните форму ниже и мы настроим все за вас.'
    ];
    
    function addMessage(text, isUser = false) {
        const msg = document.createElement('div');
        msg.className = `flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 fade-in visible`;
        msg.innerHTML = `
            <div class="${isUser ? 'bg-purple-600' : 'glass'} rounded-2xl ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'} px-5 py-3 max-w-xs">
                <p class="text-sm">${text}</p>
            </div>
        `;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function showTyping() {
        const typing = document.createElement('div');
        typing.id = 'typing-indicator';
        typing.className = 'flex justify-start mb-4';
        typing.innerHTML = `
            <div class="glass rounded-2xl rounded-tl-sm px-5 py-3">
                <div class="flex gap-1">
                    <div class="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div class="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                    <div class="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
                </div>
            </div>
        `;
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        return typing;
    }
    
    chatSend.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (!text) return;
        
        addMessage(text, true);
        chatInput.value = '';
        
        const typing = showTyping();
        
        setTimeout(() => {
            typing.remove();
            const response = aiResponses[Math.floor(Math.random() * aiResponses.length)];
            addMessage(response, false);
        }, 2000);
    });
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') chatSend.click();
    });
}


// ============================================
// COMMENT GENERATOR
// ============================================
function initCommentGenerator() {
    const generateBtn = document.getElementById('generate-comment');
    const topicInput = document.getElementById('comment-topic');
    const resultDiv = document.getElementById('generated-comment');
    
    if (!generateBtn || !topicInput || !resultDiv) return;
    
    const templates = [
        (topic) => `Отличная тема про ${topic}! Мы тоже работаем в этой области и видим огромный потенциал. Какие результаты у вас уже есть? 🚀`,
        (topic) => `Интересный подход к ${topic}. У нас похожий опыт - можем поделиться кейсом, если интересно. Как давно занимаетесь этим направлением?`,
        (topic) => `${topic} - действительно актуальная тема сейчас! Мы помогаем компаниям автоматизировать этот процесс. Хотите узнать как? 💡`,
        (topic) => `Согласен насчет ${topic}! Это один из самых недооцененных каналов. Мы получаем отличные результаты. Какой у вас бюджет на это направление?`,
        (topic) => `Круто, что поднимаете тему ${topic}! Мы специализируемся на этом. Если нужна помощь или консультация - пишите, с радостью поделимся опытом 😊`
    ];
    
    generateBtn.addEventListener('click', () => {
        const topic = topicInput.value.trim() || 'маркетинг';
        
        generateBtn.textContent = 'Генерация...';
        generateBtn.disabled = true;
        
        setTimeout(() => {
            const template = templates[Math.floor(Math.random() * templates.length)];
            const comment = template(topic);
            
            resultDiv.innerHTML = `
                <div class="glass rounded-xl p-6 border-l-4 border-purple-500">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="text-green-400">✓</span>
                        <span class="font-semibold">Комментарий сгенерирован:</span>
                    </div>
                    <p class="text-gray-300 leading-relaxed">${comment}</p>
                </div>
            `;
            
            generateBtn.textContent = 'Сгенерировать еще →';
            generateBtn.disabled = false;
        }, 1500);
    });
}

// ============================================
// INTERACTIVE MAP
// ============================================
function initInteractiveMap() {
    const mapPins = document.querySelectorAll('.map-pin');
    
    mapPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const caseData = pin.dataset.case;
            showCaseModal(caseData);
        });
    });
}

function showCaseModal(caseData) {
    // Implementation for case modal
    showToast('Кейс: ' + caseData, 'info');
}


// ============================================
// BEFORE/AFTER SLIDER
// ============================================
function initBeforeAfterSlider() {
    const slider = document.getElementById('comparison-slider');
    const handle = document.getElementById('slider-handle');
    const afterContent = document.getElementById('after-content');
    
    if (!slider || !handle || !afterContent) return;
    
    let isDragging = false;
    
    handle.addEventListener('mousedown', () => isDragging = true);
    document.addEventListener('mouseup', () => isDragging = false);
    
    slider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const rect = slider.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        
        if (percentage >= 0 && percentage <= 100) {
            afterContent.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
            handle.style.left = percentage + '%';
        }
    });
}

// ============================================
// TIME SAVINGS CALCULATOR
// ============================================
function initTimeSavingsCalculator() {
    const hoursInput = document.getElementById('hours-per-week');
    const hourlyCost = document.getElementById('hourly-cost');
    const yearlySavings = document.getElementById('yearly-savings');
    
    if (!hoursInput || !hourlyCost || !yearlySavings) return;
    
    function calculate() {
        const hours = parseFloat(hoursInput.value) || 20;
        const cost = parseFloat(hourlyCost.value) || 50;
        
        const weeklyHours = hours * 0.9; // 90% экономии
        const yearlyCost = weeklyHours * 52 * cost;
        
        animateCounter(yearlySavings, Math.round(yearlyCost));
    }
    
    hoursInput.addEventListener('input', calculate);
    hourlyCost.addEventListener('input', calculate);
    calculate();
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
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

// ============================================
// SMOOTH SCROLL
// ============================================
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}


// ============================================
// DEMO AI COMMENTING (10 CHARACTERS)
// ============================================
function initDemo() {
    const demoPost = document.getElementById('demo-post');
    if (!demoPost) return;
    
    const comments = [
        { 
            name: "Елена Соколова",
            role: "Маркетолог",
            company: "Digital Agency",
            avatar: "ЕС",
            color: "#4ECDC4",
            text: "Андрей, отличный вопрос! Мы недавно начали тестировать Threads для строительной ниши - результаты впечатляют. Стоимость лида упала в 3 раза по сравнению с контекстом 🚀",
            delay: 2000,
            tone: "профессиональный"
        },
        { 
            name: "Дмитрий Волков",
            role: "CEO",
            company: "PropTech Startup",
            avatar: "ДВ",
            color: "#FF6B6B",
            text: "Привет! У нас похожая ситуация была. Переключились на органику в соцсетях + автоматизацию. Сейчас лид стоит $80 вместо $300. Могу поделиться опытом, если интересно 😊",
            delay: 3500,
            tone: "дружелюбный"
        },
        { 
            name: "Ольга Петренко",
            role: "Директор по продажам",
            company: "СтройИнвест",
            avatar: "ОП",
            color: "#A8E6CF",
            text: "Андрей, в строительстве сейчас работает контент-маркетинг + таргетинг на теплую аудиторию. Но главное - нужна система лидогенерации, которая работает 24/7. Вы пробовали AI-инструменты?",
            delay: 5000,
            tone: "экспертный"
        },
        { 
            name: "Максим Орлов",
            role: "Архитектор",
            company: "Freelance",
            avatar: "МО",
            color: "#FFD93D",
            text: "Коллега, я бы посоветовал обратить внимание на новые платформы типа Threads. Там конкуренции пока мало, а аудитория платежеспособная. Плюс можно автоматизировать через AI 💡",
            delay: 6500,
            tone: "советующий"
        },
        { 
            name: "Виктория Белова",
            role: "Маркетинг-консультант",
            company: "MarketPro",
            avatar: "ВБ",
            color: "#C77DFF",
            text: "Андрей, понимаю вашу боль! Работала с 5 строительными компаниями - у всех одна проблема: дорогие лиды. Решение: комбо из органики + AI-автоматизация. Результат: -60% к стоимости лида ✨",
            delay: 8000,
            tone: "эмпатичный"
        },
        { 
            name: "Сергей Ковалев",
            role: "Инвестор",
            company: "RealEstate Fund",
            avatar: "СК",
            color: "#06FFA5",
            text: "Интересная тема! Мы в фонде инвестируем в PropTech. Сейчас тренд - автоматизация лидогенерации через AI. Threads показывает ROI 300%+ для строительного сегмента. Есть кейсы, могу скинуть 📊",
            delay: 9500,
            tone: "деловой"
        },
        { 
            name: "Анна Морозова",
            role: "SMM-специалист",
            company: "BuildMedia",
            avatar: "АМ",
            color: "#FF9ECD",
            text: "Привет, Андрей! Мы специализируемся на строительной нише. Секрет: нужно быть там, где конкурентов еще нет. Threads + AI-комментирование = золотая жила сейчас 🎯",
            delay: 11000,
            tone: "энергичный"
        },
        { 
            name: "Игорь Смирнов",
            role: "Руководитель отдела продаж",
            company: "ЭлитСтрой",
            avatar: "ИС",
            color: "#7B68EE",
            text: "Коллега, у нас была та же проблема. Решили через автоматизацию комментариев в Threads. За месяц получили 67 квалифицированных лидов по $45. Рекомендую попробовать 👍",
            delay: 12500,
            tone: "практичный"
        },
        { 
            name: "Мария Кузнецова",
            role: "Основатель",
            company: "SmartHome Solutions",
            avatar: "МК",
            color: "#00D9FF",
            text: "Андрей, отличный вопрос! Мы тоже в строительной сфере (умные дома). Перешли на AI-автоматизацию 2 месяца назад - лучшее решение за последний год. Лиды качественные и дешевые 🏠",
            delay: 14000,
            tone: "вдохновляющий"
        },
        { 
            name: "Алексей Новиков",
            role: "Digital-стратег",
            company: "GrowthLab",
            avatar: "АН",
            color: "#F72585",
            text: "Андрей, вижу вы в строительстве. Есть проверенная стратегия: Threads + AI-комментинг + автоматизация чатов = стабильный поток лидов. Работает для 15+ наших клиентов. Могу показать цифры 📈",
            delay: 15500,
            tone: "стратегический"
        }
    ];
    
    const commentsContainer = document.getElementById('demo-comments');
    const commentCount = document.getElementById('comment-count');
    let currentCount = 0;
    
    comments.forEach((comment, index) => {
        setTimeout(() => {
            currentCount++;
            commentCount.textContent = currentCount;
            
            const commentEl = document.createElement('div');
            commentEl.className = 'glass rounded-2xl p-6 fade-in visible hover:scale-[1.02] transition cursor-interactive';
            commentEl.style.borderLeft = `4px solid ${comment.color}`;
            commentEl.innerHTML = `
                <div class="flex items-start gap-4">
                    <div class="w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center text-xl font-black" style="background: ${comment.color};">
                        ${comment.avatar}
                    </div>
                    <div class="flex-1">
                        <div class="flex items-center gap-3 mb-1">
                            <h4 class="font-bold text-lg">${comment.name}</h4>
                            <span class="px-2 py-1 bg-white/10 rounded text-xs">${comment.tone}</span>
                        </div>
                        <p class="text-sm text-gray-400 mb-3">${comment.role} • ${comment.company}</p>
                        <p class="text-gray-200 leading-relaxed">${comment.text}</p>
                        <div class="flex gap-4 mt-4 text-sm text-gray-500">
                            <button class="hover:text-purple-400 transition">❤️ Нравится</button>
                            <button class="hover:text-purple-400 transition">💬 Ответить</button>
                        </div>
                    </div>
                </div>
            `;
            commentsContainer.appendChild(commentEl);
            
            if (index === 0) {
                const loadingMsg = commentsContainer.querySelector('.text-center');
                if (loadingMsg) loadingMsg.remove();
            }
        }, comment.delay);
    });
}


// ============================================
// ROI CALCULATOR
// ============================================
function initROICalculator() {
    const inputs = {
        monthlyBudget: document.getElementById('monthly-budget'),
        currentCost: document.getElementById('current-cost'),
        currentLeads: document.getElementById('current-leads')
    };
    
    const outputs = {
        newCost: document.getElementById('new-cost'),
        newLeads: document.getElementById('new-leads'),
        totalSavings: document.getElementById('total-savings'),
        roi: document.getElementById('roi'),
        currentTotal: document.getElementById('current-total')
    };
    
    function calculateROI() {
        const monthlyBudget = parseFloat(inputs.monthlyBudget.value) || 5000;
        const currentCost = parseFloat(inputs.currentCost.value) || 50;
        const currentLeads = parseFloat(inputs.currentLeads.value) || 100;
        
        const newCostPerLead = currentCost * 0.4;
        const newLeadsCount = Math.round(monthlyBudget / newCostPerLead);
        const currentTotal = currentCost * currentLeads;
        const monthlySavings = currentTotal - (newCostPerLead * currentLeads);
        const subscriptionCost = 50;
        const roiPercent = Math.round(((monthlySavings - subscriptionCost) / subscriptionCost) * 100);
        
        animateCounter(outputs.newCost, newCostPerLead.toFixed(0));
        animateCounter(outputs.newLeads, newLeadsCount);
        animateCounter(outputs.totalSavings, Math.round(monthlySavings));
        animateCounter(outputs.roi, Math.max(0, roiPercent));
        if (outputs.currentTotal) animateCounter(outputs.currentTotal, currentTotal);
    }
    
    Object.values(inputs).forEach(input => {
        if (input) input.addEventListener('input', calculateROI);
    });
    
    calculateROI();
}

function animateCounter(element, target) {
    if (!element) return;
    
    const duration = 1500;
    const start = parseFloat(element.textContent.replace(/[^0-9.-]/g, '')) || 0;
    const end = parseFloat(target);
    const startTime = Date.now();
    
    function update() {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = start + (end - start) * easeProgress;
        
        if (end > 100) {
            element.textContent = Math.round(current).toLocaleString();
        } else {
            element.textContent = Math.round(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

// ============================================
// DASHBOARD CHARTS
// ============================================
function initDashboard() {
    const commentsCtx = document.getElementById('comments-chart');
    if (commentsCtx) {
        new Chart(commentsCtx, {
            type: 'line',
            data: {
                labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
                datasets: [{
                    label: 'Комментарии',
                    data: [120, 190, 300, 500, 420, 650, 890],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                    y: { 
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#fff' }
                    },
                    x: { 
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#fff' }
                    }
                }
            }
        });
    }
    
    const leadsCtx = document.getElementById('leads-chart');
    if (leadsCtx) {
        new Chart(leadsCtx, {
            type: 'bar',
            data: {
                labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
                datasets: [{
                    label: 'Лиды',
                    data: [12, 19, 25, 38, 42, 55, 67],
                    backgroundColor: 'rgba(118, 75, 162, 0.8)',
                    borderColor: '#764ba2',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                    y: { 
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#fff' }
                    },
                    x: { 
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#fff' }
                    }
                }
            }
        });
    }
    
    const conversionCtx = document.getElementById('conversion-chart');
    if (conversionCtx) {
        new Chart(conversionCtx, {
            type: 'doughnut',
            data: {
                labels: ['Конверсия', 'Не конвертировано'],
                datasets: [{
                    data: [35, 65],
                    backgroundColor: ['#667eea', 'rgba(255, 255, 255, 0.1)'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { 
                        display: true,
                        labels: { color: '#fff' }
                    }
                }
            }
        });
    }
    
    animateCounter(document.getElementById('stat-comments'), 8547);
    animateCounter(document.getElementById('stat-users'), 3421);
    animateCounter(document.getElementById('stat-leads'), 892);
    animateCounter(document.getElementById('stat-growth'), 347);
}


// ============================================
// AI PERSONA CONFIGURATOR
// ============================================
function initPersonaConfig() {
    const toneButtons = document.querySelectorAll('.tone-btn');
    const styleButtons = document.querySelectorAll('.style-btn');
    const goalButtons = document.querySelectorAll('.goal-btn');
    
    toneButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            toneButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            showToast('Тон голоса обновлен: ' + btn.textContent, 'success');
        });
    });
    
    styleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            styleButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            showToast('Стиль общения обновлен: ' + btn.textContent, 'success');
        });
    });
    
    goalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            goalButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            showToast('Цель обновлена: ' + btn.textContent, 'success');
        });
    });
    
    const saveBtn = document.getElementById('save-persona');
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            showToast('AI-персона сохранена успешно!', 'success');
        });
    }
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });
        
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                mobileMenu.classList.remove('open');
            });
        });
    }
}

// ============================================
// CONTACT FORM
// ============================================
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
        
        if (!formData.name || !formData.email || !formData.message) {
            showToast('Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        if (!isValidEmail(formData.email)) {
            showToast('Пожалуйста, введите корректный email', 'error');
            return;
        }
        
        showToast('Отправка...', 'info');
        
        setTimeout(() => {
            showToast('Спасибо! Мы свяжемся с вами в течение 24 часов', 'success');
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

// ============================================
// ACHIEVEMENTS SYSTEM
// ============================================
function initAchievements() {
    let scrollPercent = 0;
    const achievements = [
        { percent: 25, message: 'Вы изучили 25% страницы! 🎯', unlocked: false },
        { percent: 50, message: 'Половина пути пройдена! Получите скидку 10% 🎁', unlocked: false },
        { percent: 75, message: 'Почти у цели! Бонус: 2 аккаунта в подарок 🚀', unlocked: false },
        { percent: 100, message: 'Поздравляем! Вы прочитали всё. Специальная цена для вас! 💎', unlocked: false }
    ];
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollPercent = (window.pageYOffset / windowHeight) * 100;
        
        achievements.forEach(achievement => {
            if (scrollPercent >= achievement.percent && !achievement.unlocked) {
                achievement.unlocked = true;
                showAchievement(achievement.message);
            }
        });
    });
}

function showAchievement(message) {
    const achievement = document.createElement('div');
    achievement.className = 'fixed top-20 right-4 glass rounded-xl p-6 z-50 max-w-sm border-2 border-green-500';
    achievement.style.animation = 'slideInRight 0.5s, slideOutRight 0.5s 5s';
    achievement.innerHTML = `
        <div class="flex items-center gap-3">
            <div class="text-4xl">🏆</div>
            <div>
                <p class="font-bold mb-1">Достижение разблокировано!</p>
                <p class="text-sm text-gray-300">${message}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(achievement);
    setTimeout(() => achievement.remove(), 5500);
}

// ============================================
// SCALING CALCULATOR
// ============================================
function initScalingCalculator() {
    const accountsInput = document.getElementById('accounts-count');
    const accountsDisplay = document.getElementById('accounts-display');
    const revenueOutput = document.getElementById('potential-revenue');
    const leadsOutput = document.getElementById('potential-leads');
    
    if (!accountsInput) return;
    
    function calculate() {
        const accounts = parseFloat(accountsInput.value) || 1;
        const leadsPerAccount = 50;
        const avgDeal = 500;
        const conversion = 0.1;
        
        const totalLeads = accounts * leadsPerAccount;
        const revenue = totalLeads * conversion * avgDeal;
        
        if (accountsDisplay) accountsDisplay.textContent = accounts;
        if (leadsOutput) animateCounter(leadsOutput, totalLeads);
        if (revenueOutput) animateCounter(revenueOutput, Math.round(revenue));
    }
    
    accountsInput.addEventListener('input', calculate);
    calculate();
}

// ============================================
// HEATMAP ACTIVITY
// ============================================
function initHeatmap() {
    const heatmapData = [
        [20, 30, 40, 60, 80, 90, 85, 70, 60, 50, 45, 40, 35, 30, 35, 45, 60, 75, 85, 80, 70, 55, 40, 25],
        [25, 35, 45, 65, 85, 95, 90, 75, 65, 55, 50, 45, 40, 35, 40, 50, 65, 80, 90, 85, 75, 60, 45, 30],
        [30, 40, 50, 70, 90, 100, 95, 80, 70, 60, 55, 50, 45, 40, 45, 55, 70, 85, 95, 90, 80, 65, 50, 35],
        [25, 35, 45, 65, 85, 95, 90, 75, 65, 55, 50, 45, 40, 35, 40, 50, 65, 80, 90, 85, 75, 60, 45, 30],
        [30, 40, 50, 70, 90, 100, 95, 80, 70, 60, 55, 50, 45, 40, 45, 55, 70, 85, 95, 90, 80, 65, 50, 35],
        [20, 30, 40, 55, 70, 80, 75, 65, 55, 45, 40, 35, 30, 25, 30, 40, 55, 70, 80, 75, 65, 50, 35, 20],
        [15, 25, 35, 50, 65, 75, 70, 60, 50, 40, 35, 30, 25, 20, 25, 35, 50, 65, 75, 70, 60, 45, 30, 15]
    ];
    
    const heatmapContainer = document.getElementById('heatmap-grid');
    if (!heatmapContainer) return;
    
    const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    
    heatmapData.forEach((dayData, dayIndex) => {
        dayData.forEach((value, hour) => {
            const cell = document.createElement('div');
            const intensity = value / 100;
            cell.className = 'heatmap-cell cursor-interactive';
            cell.style.background = `rgba(102, 126, 234, ${intensity})`;
            cell.title = `${days[dayIndex]} ${hour}:00 - Активность: ${value}%`;
            heatmapContainer.appendChild(cell);
        });
    });
}


// ============================================
// COMPETITOR COMPARISON
// ============================================
function initCompetitorComparison() {
    const features = document.querySelectorAll('.feature-row');
    
    features.forEach((feature, index) => {
        setTimeout(() => {
            feature.classList.add('visible');
        }, index * 100);
    });
}

// ============================================
// VIDEO TESTIMONIALS
// ============================================
function initVideoTestimonials() {
    const videos = document.querySelectorAll('.testimonial-video');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.play();
            } else {
                entry.target.pause();
            }
        });
    }, { threshold: 0.5 });
    
    videos.forEach(video => observer.observe(video));
}

// ============================================
// INTERACTIVE TOUR
// ============================================
function initInteractiveTour() {
    const startTourBtn = document.getElementById('start-tour');
    if (!startTourBtn) return;
    
    const tourSteps = [
        { element: '#demo', message: 'Посмотрите как AI комментирует посты' },
        { element: '#roi-calculator', message: 'Рассчитайте вашу экономию' },
        { element: '#dashboard', message: 'Отслеживайте результаты в реальном времени' },
        { element: '#pricing', message: 'Выберите подходящий тариф' }
    ];
    
    let currentStep = 0;
    
    startTourBtn.addEventListener('click', () => {
        showTourStep(tourSteps[currentStep]);
    });
    
    function showTourStep(step) {
        const element = document.querySelector(step.element);
        if (!element) return;
        
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
            const tooltip = document.createElement('div');
            tooltip.className = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass rounded-2xl p-8 z-50 max-w-md text-center neon-border';
            tooltip.innerHTML = `
                <p class="text-xl font-bold mb-4">${step.message}</p>
                <button class="btn-primary" onclick="this.parentElement.remove()">Понятно →</button>
            `;
            document.body.appendChild(tooltip);
        }, 1000);
        
        currentStep = (currentStep + 1) % tourSteps.length;
    }
}

// ============================================
// INVESTMENT COMPARISON
// ============================================
function initInvestmentComparison() {
    const plazmaStack = document.getElementById('plazma-stack');
    const adsStack = document.getElementById('ads-stack');
    
    if (!plazmaStack || !adsStack) return;
    
    // Animate money stacks
    setTimeout(() => {
        plazmaStack.style.height = '50px';
        adsStack.style.height = '500px';
    }, 500);
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initCustomCursor();
    initParallax();
    initSpaceBackground();
    initRobot();
    initScrollAnimations();
    init3DTiltCards();
    initMorphingText();
    initMagneticButtons();
    initLiveCounter();
    initCountdownTimer();
    initScrollProgress();
    initSocialProof();
    initLiveChatSimulator();
    initCommentGenerator();
    initBeforeAfterSlider();
    initTimeSavingsCalculator();
    initDemo();
    initROICalculator();
    initDashboard();
    initPersonaConfig();
    initMobileMenu();
    initContactForm();
    initAchievements();
    initScalingCalculator();
    initHeatmap();
    initCompetitorComparison();
    initVideoTestimonials();
    initInteractiveTour();
    initInvestmentComparison();
});
