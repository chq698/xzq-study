// 平滑滚动
function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 搜索功能
function initSearch() {
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-input');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.trim();
            
            if (searchTerm) {
                alert(`搜索: ${searchTerm}`);
                // 这里可以添加实际的搜索逻辑
            } else {
                alert('请输入搜索关键词');
            }
        });
    }
}

// 联系表单提交
function initContactForm() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            if (name && email && message) {
                alert(`感谢您的留言，${name}！我们会尽快与您联系。`);
                this.reset();
            } else {
                alert('请填写所有必填字段');
            }
        });
    }
}

// 资源卡片悬停效果
function initResourceCards() {
    const resourceCards = document.querySelectorAll('.resource-card');
    
    resourceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// 分类卡片悬停效果
function initCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// 导航栏滚动效果
function initNavbarScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            header.style.padding = '20px 0';
        }
        
        lastScrollTop = scrollTop;
    });
}

// 数字增长动画
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target;
                const target = parseInt(number.textContent);
                const duration = 2000; // 动画持续时间（毫秒）
                const startTime = performance.now();
                
                function updateNumber(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const current = Math.floor(progress * target);
                    
                    if (number.textContent.includes('+')) {
                        number.textContent = current + '+';
                    } else if (number.textContent.includes('%')) {
                        number.textContent = current + '%';
                    } else {
                        number.textContent = current + 'k+';
                    }
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateNumber);
                    }
                }
                
                requestAnimationFrame(updateNumber);
                observer.unobserve(number);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => {
        observer.observe(number);
    });
}

// 响应式导航栏
function initResponsiveNav() {
    const nav = document.querySelector('.nav');
    const menuBtn = document.createElement('button');
    menuBtn.className = 'menu-btn';
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    // 在小屏幕上添加菜单按钮
    if (window.innerWidth < 768) {
        const header = document.querySelector('.header .container');
        header.appendChild(menuBtn);
        
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }
    
    // 窗口大小变化时处理
    window.addEventListener('resize', function() {
        if (window.innerWidth < 768) {
            if (!document.querySelector('.menu-btn')) {
                const header = document.querySelector('.header .container');
                header.appendChild(menuBtn);
            }
        } else {
            const existingMenuBtn = document.querySelector('.menu-btn');
            if (existingMenuBtn) {
                existingMenuBtn.remove();
            }
            nav.classList.remove('active');
        }
    });
}

// 初始化所有功能
function init() {
    smoothScroll();
    initSearch();
    initContactForm();
    initResourceCards();
    initCategoryCards();
    initNavbarScroll();
    animateNumbers();
    initResponsiveNav();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);