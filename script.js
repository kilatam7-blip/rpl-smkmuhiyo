// Initialize AOS (Animate On Scroll)
AOS.init({ 
  duration: 800, 
  once: true,
  offset: 100,
  easing: 'ease-out-cubic'
});

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const darkToggle = document.getElementById('dark-toggle');
const body = document.body;
const contactForm = document.getElementById('contactForm');
const whatsappWidget = document.getElementById('whatsappWidget');
const whatsappHeader = document.getElementById('whatsappHeader');
const whatsappContent = document.getElementById('whatsappContent');
const whatsappButton = document.getElementById('whatsappButton');

// Mobile Navigation
function initMobileNavigation() {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', 
      hamburger.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
    );
  });

  // Close menu when clicking on a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container') && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Handle escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

// Dark Mode Functionality
function initDarkMode() {
  // Check saved preference or system preference
  const savedMode = localStorage.getItem('darkMode');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedMode === 'enabled' || (!savedMode && systemPrefersDark)) {
    body.classList.add('dark-mode');
    darkToggle.checked = true;
  }

  darkToggle.addEventListener('change', () => {
    if (darkToggle.checked) {
      body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'enabled');
    } else {
      body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'disabled');
    }
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('darkMode')) {
      if (e.matches) {
        body.classList.add('dark-mode');
        darkToggle.checked = true;
      } else {
        body.classList.remove('dark-mode');
        darkToggle.checked = false;
      }
    }
  });
}

// Active Section Highlight
function initSectionObserver() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

// Smooth Scrolling
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Contact Form Handling
function initContactForm() {
  if (!contactForm) return;

  const formFields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
  };

  const errorElements = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    subject: document.getElementById('subjectError'),
    message: document.getElementById('messageError')
  };

  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  // Validation functions
  const validators = {
    name: (value) => {
      if (!value.trim()) return 'Nama lengkap wajib diisi';
      if (value.trim().length < 2) return 'Nama terlalu pendek';
      return '';
    },
    
    email: (value) => {
      if (!value.trim()) return 'Email wajib diisi';
      if (!/^\S+@\S+\.\S+$/.test(value)) return 'Format email tidak valid';
      return '';
    },
    
    phone: (value) => {
      if (value && !/^[\d\s\-\+\(\)]{10,}$/.test(value)) {
        return 'Format nomor telepon tidak valid';
      }
      return '';
    },
    
    subject: (value) => {
      if (!value.trim()) return 'Subjek wajib diisi';
      if (value.trim().length < 5) return 'Subjek terlalu pendek';
      return '';
    },
    
    message: (value) => {
      if (!value.trim()) return 'Pesan wajib diisi';
      if (value.trim().length < 10) return 'Pesan terlalu pendek (minimal 10 karakter)';
      return '';
    }
  };

  // Real-time validation
  Object.keys(formFields).forEach(fieldName => {
    const field = formFields[fieldName];
    const errorElement = errorElements[fieldName];

    if (field && errorElement) {
      field.addEventListener('blur', () => validateField(fieldName));
      field.addEventListener('input', () => {
        if (errorElement.textContent) {
          validateField(fieldName);
        }
      });
    }
  });

  function validateField(fieldName) {
    const field = formFields[fieldName];
    const errorElement = errorElements[fieldName];
    const value = field.value;
    const error = validators[fieldName](value);

    if (error) {
      field.classList.add('error');
      errorElement.textContent = error;
      return false;
    } else {
      field.classList.remove('error');
      errorElement.textContent = '';
      return true;
    }
  }

  function validateForm() {
    let isValid = true;
    
    Object.keys(validators).forEach(fieldName => {
      if (!validateField(fieldName)) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  // Form submission
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showNotification('Harap perbaiki error pada form', 'error');
      return;
    }

    const formData = {
      name: formFields.name.value,
      email: formFields.email.value,
      phone: formFields.phone.value,
      subject: formFields.subject.value,
      message: formFields.message.value,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent
    };

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Mengirim...';

    try {
      // Save to localStorage as backup
      saveToLocalStorage(formData);
      
      // Try to send via Formspree
      const response = await sendToFormspree(formData);
      
      if (response.ok) {
        showSuccess();
        contactForm.reset();
        showNotification('Pesan berhasil dikirim!', 'success');
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showSuccess(); // Show success anyway since we saved locally
      showNotification('Pesan berhasil disimpan secara lokal', 'success');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Kirim Pesan';
    }
  });

  function saveToLocalStorage(formData) {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    submissions.push({
      ...formData,
      id: Date.now()
    });
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
  }

  async function sendToFormspree(formData) {
    // Replace with your actual Formspree endpoint
    return await fetch('https://formspree.io/f/your-form-id', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
  }

  function showSuccess() {
    formSuccess.style.display = 'block';
    setTimeout(() => {
      formSuccess.style.display = 'none';
    }, 5000);
  }
}

// WhatsApp Widget
function initWhatsAppWidget() {
  if (!whatsappWidget) return;

  const phoneNumber = "6281234567890"; // Replace with actual number
  const defaultMessage = "Halo, saya ingin bertanya tentang jurusan RPL di SMK Muhammadiyah 1 Yogyakarta";

  let isOpen = false;

  whatsappHeader.addEventListener('click', () => {
    isOpen = !isOpen;
    whatsappContent.style.display = isOpen ? 'block' : 'none';
    whatsappWidget.classList.toggle('open', isOpen);
  });

  whatsappButton.addEventListener('click', () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    
    // Track click (you can integrate with analytics here)
    console.log('WhatsApp button clicked');
  });

  // Auto-close when clicking outside
  document.addEventListener('click', (e) => {
    if (isOpen && !whatsappWidget.contains(e.target)) {
      isOpen = false;
      whatsappContent.style.display = 'none';
      whatsappWidget.classList.remove('open');
    }
  });
}

// Calendar Functionality
function initCalendar() {
  const prevMonthBtn = document.querySelector('.prev-month');
  const nextMonthBtn = document.querySelector('.next-month');
  const currentMonthBtn = document.querySelector('.current-month');
  const calendarHeader = document.querySelector('.calendar-header h3');
  
  if (!prevMonthBtn || !nextMonthBtn) return;

  let currentDate = new Date();

  function updateCalendar() {
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const currentMonth = monthNames[currentDate.getMonth()];
    const currentYear = currentDate.getFullYear();
    
    calendarHeader.textContent = `${currentMonth} ${currentYear}`;
    
    // In a real implementation, you would filter and display events for this month
    updateEventsForMonth(currentDate);
  }

  function updateEventsForMonth(date) {
    // This is where you would filter events based on the current month
    // For now, we'll just highlight if there are events in the current month
    const events = document.querySelectorAll('.event-item');
    
    events.forEach(event => {
      // Simple demonstration - in real app, compare with actual event dates
      event.style.opacity = '1';
    });
  }

  prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateCalendar();
  });

  nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateCalendar();
  });

  currentMonthBtn.addEventListener('click', () => {
    currentDate = new Date();
    updateCalendar();
  });

  updateCalendar();
}

// Skill Bars Animation
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  if (!skillBars.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const skillBar = entry.target;
        const width = skillBar.getAttribute('data-width') + '%';
        
        setTimeout(() => {
          skillBar.style.width = width;
        }, 200);
        
        observer.unobserve(skillBar);
      }
    });
  }, observerOptions);

  skillBars.forEach(bar => {
    observer.observe(bar);
  });
}

// Notification System
function initNotificationSystem() {
  const notificationContainer = document.createElement('div');
  notificationContainer.className = 'notification-container';
  notificationContainer.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    z-index: 10000;
    max-width: 300px;
  `;
  document.body.appendChild(notificationContainer);

  window.showNotification = function(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      padding: 1rem;
      margin-bottom: 0.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    notification.textContent = message;

    notificationContainer.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  };
}

// Performance Monitoring
function initPerformanceMonitoring() {
  // Log page load performance
  window.addEventListener('load', () => {
    if ('performance' in window) {
      const navigation = performance.getEntriesByType('navigation')[0];
      if (navigation) {
        console.log('Page load time:', navigation.loadEventEnd - navigation.fetchStart, 'ms');
      }
    }
  });

  // Lazy loading for images
  const images = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// Keyboard Navigation
function initKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    // Skip if user is typing in form
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }

    // Escape key closes modals/dropdowns
    if (e.key === 'Escape') {
      // Close mobile menu
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      }
      
      // Close WhatsApp widget
      if (whatsappContent.style.display === 'block') {
        whatsappContent.style.display = 'none';
        whatsappWidget.classList.remove('open');
      }
    }

    // Tab key navigation enhancement
    if (e.key === 'Tab') {
      document.documentElement.classList.add('keyboard-navigation');
    }
  });

  document.addEventListener('mousedown', () => {
    document.documentElement.classList.remove('keyboard-navigation');
  });
}

// Error Boundary
function initErrorHandling() {
  window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    // You can send this to an error tracking service
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    e.preventDefault();
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  try {
    initMobileNavigation();
    initDarkMode();
    initSectionObserver();
    initSmoothScrolling();
    initContactForm();
    initWhatsAppWidget();
    initCalendar();
    initSkillBars();
    initNotificationSystem();
    initPerformanceMonitoring();
    initKeyboardNavigation();
    initErrorHandling();

    console.log('✅ All features initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing features:', error);
  }
});

// Service Worker Registration (Progressive Web App)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initMobileNavigation,
    initDarkMode,
    initContactForm,
    initWhatsAppWidget
  };
}