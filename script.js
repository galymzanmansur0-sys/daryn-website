/* Обновлённый и безопасный вариант script.js.
   Переведены барлық пайдаланушы жолдары қазақ тіліне.
*/

(function () {
    'use strict';

    // Language management
    let currentLanguage = 'ru'; // Default language based on HTML lang attribute
    const languages = ['ru', 'en', 'kz'];

    // Helper functions for dynamic translations
    function getSearchableContent(lang) {
        return translations[lang]?.search || [];
    }

    function updateLanguage() {
        // Update searchable content
        searchableContent = getSearchableContent(currentLanguage);

        // Update UI elements that have translatable text
        updateTranslatableUI();

        // Update document language
        document.documentElement.lang = currentLanguage;

        // Update page title if needed
        updatePageTitle();

        console.log(`Language switched to: ${currentLanguage}`);
    }

    function updateTranslatableUI() {
        // Update navigation menu
        const navLinks = document.querySelectorAll('.nav-menu a[data-i18n]');
        navLinks.forEach(link => {
            const key = link.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) link.textContent = translation;
        });

        // Update hero section
        const heroTitle = document.querySelector('.hero-title[data-i18n]');
        if (heroTitle) {
            const key = heroTitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) heroTitle.textContent = translation;
        }

        const heroSubtitle = document.querySelector('.hero-subtitle[data-i18n]');
        if (heroSubtitle) {
            const key = heroSubtitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) heroSubtitle.textContent = translation;
        }

        const heroStartBtn = document.getElementById('hero-start');
        if (heroStartBtn) {
            const key = heroStartBtn.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) heroStartBtn.textContent = translation;
        }

        const heroLearnBtn = document.querySelector('.hero-buttons .btn-secondary');
        if (heroLearnBtn) {
            const key = heroLearnBtn.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) heroLearnBtn.textContent = translation;
        }

        // Update section titles and subtitles
        const sectionTitles = document.querySelectorAll('.section-title[data-i18n]');
        sectionTitles.forEach(title => {
            const key = title.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) title.textContent = translation;
        });

        const sectionSubtitles = document.querySelectorAll('.section-subtitle[data-i18n]');
        sectionSubtitles.forEach(subtitle => {
            const key = subtitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) subtitle.textContent = translation;
        });

        // Update quiz section
        const quizTitle = document.querySelector('#quiz .section-title[data-i18n]');
        if (quizTitle) {
            const key = quizTitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) quizTitle.textContent = translation;
        }

        const quizSubtitle = document.querySelector('#quiz .section-subtitle[data-i18n]');
        if (quizSubtitle) {
            const key = quizSubtitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) quizSubtitle.textContent = translation;
        }

        // Update missions section
        const missionsTitle = document.querySelector('#missions .section-title[data-i18n]');
        if (missionsTitle) {
            const key = missionsTitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) missionsTitle.textContent = translation;
        }

        const missionsSubtitle = document.querySelector('#missions .section-subtitle[data-i18n]');
        if (missionsSubtitle) {
            const key = missionsSubtitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) missionsSubtitle.textContent = translation;
        }

        // Update mission cards
        const missionCards = document.querySelectorAll('.mission-card');
        missionCards.forEach(card => {
            const nameEl = card.querySelector('h3[data-i18n]');
            if (nameEl) {
                const key = nameEl.getAttribute('data-i18n');
                const keys = key.split('.');
                let translation = translations[currentLanguage];
                for (const k of keys) {
                    translation = translation?.[k];
                }
                if (translation) nameEl.textContent = translation;
            }

            const descEl = card.querySelector('p[data-i18n]');
            if (descEl) {
                const key = descEl.getAttribute('data-i18n');
                const keys = key.split('.');
                let translation = translations[currentLanguage];
                for (const k of keys) {
                    translation = translation?.[k];
                }
                if (translation) descEl.textContent = translation;
            }

            const badgeEl = card.querySelector('.mission-badge[data-i18n]');
            if (badgeEl) {
                const key = badgeEl.getAttribute('data-i18n');
                const keys = key.split('.');
                let translation = translations[currentLanguage];
                for (const k of keys) {
                    translation = translation?.[k];
                }
                if (translation) badgeEl.textContent = translation;
            }

            const achTitleEl = card.querySelector('h4[data-i18n]');
            if (achTitleEl) {
                const key = achTitleEl.getAttribute('data-i18n');
                const keys = key.split('.');
                let translation = translations[currentLanguage];
                for (const k of keys) {
                    translation = translation?.[k];
                }
                if (translation) achTitleEl.textContent = translation;
            }

            const achItems = card.querySelectorAll('li[data-i18n]');
            achItems.forEach(item => {
                const key = item.getAttribute('data-i18n');
                const keys = key.split('.');
                let translation = translations[currentLanguage];
                for (const k of keys) {
                    translation = translation?.[k];
                }
                if (translation) item.textContent = translation;
            });
        });

        // Update planets section
        const planetsTitle = document.querySelector('#planets .section-title[data-i18n]');
        if (planetsTitle) {
            const key = planetsTitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) planetsTitle.textContent = translation;
        }

        const planetsSubtitle = document.querySelector('#planets .section-subtitle[data-i18n]');
        if (planetsSubtitle) {
            const key = planetsSubtitle.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[currentLanguage];
            for (const k of keys) {
                translation = translation?.[k];
            }
            if (translation) planetsSubtitle.textContent = translation;
        }

        // Update language toggle button
        const langToggle = document.getElementById('lang-toggle');
        if (langToggle) {
            langToggle.textContent = `🌐 ${currentLanguage.toUpperCase()}`;
        }

        // Update search placeholder
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.placeholder = translations[currentLanguage]?.nav?.search || 'Search...';
        }

        // Update search modal title
        const searchModalTitle = document.querySelector('#search-modal h2');
        if (searchModalTitle) {
            searchModalTitle.textContent = translations[currentLanguage]?.nav?.search || 'Search';
        }

        // Update footer
        const footerAboutTitle = document.querySelector('.footer-section h3');
        if (footerAboutTitle && footerAboutTitle.textContent.includes('О проекте')) {
            footerAboutTitle.textContent = translations[currentLanguage]?.footer?.about || 'About';
        }

        const footerAboutText = document.querySelector('.footer-section p');
        if (footerAboutText) {
            footerAboutText.textContent = translations[currentLanguage]?.footer?.aboutText || 'Explore the wonders of the Universe';
        }

        const footerResourcesTitle = document.querySelectorAll('.footer-section h3')[1];
        if (footerResourcesTitle) {
            footerResourcesTitle.textContent = translations[currentLanguage]?.footer?.resources || 'Resources';
        }

        const footerContactTitle = document.querySelectorAll('.footer-section h3')[2];
        if (footerContactTitle) {
            footerContactTitle.textContent = translations[currentLanguage]?.footer?.contact || 'Contact';
        }

        const footerRights = document.querySelector('.footer-section p:last-child');
        if (footerRights) {
            footerRights.textContent = translations[currentLanguage]?.footer?.rights || '© 2025 Astronomy. All rights reserved.';
        }
    }

    function updatePageTitle() {
        const titles = {
            ru: 'Космическое Путешествие | Астрономия',
            en: 'Space Journey | Astronomy',
            kz: 'Кеңістіктік Саяхат | Астрономия'
        };
        document.title = titles[currentLanguage] || titles.en;
    }

    // Language toggle functionality
    function initLanguageToggle() {
        const langToggle = document.getElementById('lang-toggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => {
                const currentIndex = languages.indexOf(currentLanguage);
                const nextIndex = (currentIndex + 1) % languages.length;
                currentLanguage = languages[nextIndex];
                updateLanguage();
            });
        }
    }

    // Initialize language on load
    document.addEventListener('DOMContentLoaded', () => {
        initLanguageToggle();
        updateLanguage(); // Initial update
    });

    // Animation on Scroll Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    document.addEventListener('DOMContentLoaded', () => {
        const animatedElements = document.querySelectorAll('[data-aos]');
        animatedElements.forEach(el => observer.observe(el));
    });

    // ==================== MUSIC PLAYER ====================
    let audioContext;
    let oscillators = [];
    let gainNodes = [];
    let isMusicPlaying = false;

    const musicToggle = document.getElementById('music-toggle');

    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (!isMusicPlaying) {
                startMusic();
                musicToggle.textContent = '🔊';
                musicToggle.classList.add('active');
                isMusicPlaying = true;
                console.log('🎵 Музыка іске қосылды');
            } else {
                stopMusic();
                musicToggle.textContent = '🔇';
                musicToggle.classList.remove('active');
                isMusicPlaying = false;
                console.log('🔇 Музыка тоқтатылды');
            }
        });
    }

    function startMusic() {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();

            // Resume context (required by some browsers)
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }

            const now = audioContext.currentTime;

            // Create multiple layers for ambient space sound
            const frequencies = [
                { freq: 55, gain: 0.03, type: 'sine' },      // Терең бас
                { freq: 110, gain: 0.02, type: 'sine' },     // Төменгі дрон
                { freq: 220, gain: 0.015, type: 'triangle' }, // Орта қабат
                { freq: 440, gain: 0.01, type: 'sine' },     // Жоғары жылтырақ
            ];

            frequencies.forEach((config, index) => {
                // Main oscillator
                const osc = audioContext.createOscillator();
                osc.type = config.type;
                osc.frequency.setValueAtTime(config.freq, now);

                // Add slow frequency modulation (LFO)
                const lfo = audioContext.createOscillator();
                lfo.type = 'sine';
                lfo.frequency.value = 0.05 + (index * 0.02);

                const lfoGain = audioContext.createGain();
                lfoGain.gain.value = config.freq * 0.01;

                lfo.connect(lfoGain);
                lfoGain.connect(osc.frequency);

                // Volume control with slow fade in
                const gain = audioContext.createGain();
                gain.gain.setValueAtTime(0, now);
                gain.gain.linearRampToValueAtTime(config.gain, now + 3);

                // Add subtle tremolo
                const tremoloLfo = audioContext.createOscillator();
                tremoloLfo.type = 'sine';
                tremoloLfo.frequency.value = 0.2 + (index * 0.1);

                const tremoloGain = audioContext.createGain();
                tremoloGain.gain.value = 0.3;

                tremoloLfo.connect(tremoloGain);
                tremoloGain.connect(gain.gain);

                // Connect chain
                osc.connect(gain);
                gain.connect(audioContext.destination);

                // Start all
                osc.start(now);
                lfo.start(now);
                tremoloLfo.start(now);

                // Store references
                oscillators.push(osc, lfo, tremoloLfo);
                gainNodes.push(gain);
            });

            // Add occasional "star twinkle" notes
            createTwinkles();

            console.log('✨ Кеңістік үшін әуен қосылды');

        } catch (error) {
            console.error('❌ Музыканы қосу қатесі:', error);
            if (musicToggle) {
                musicToggle.textContent = '🔇';
                musicToggle.classList.remove('active');
            }
            isMusicPlaying = false;
        }
    }

    function createTwinkles() {
        if (!isMusicPlaying || !audioContext) return;

        const now = audioContext.currentTime;
        const twinkleFreqs = [523, 659, 784, 880, 1047];
        const randomFreq = twinkleFreqs[Math.floor(Math.random() * twinkleFreqs.length)];

        const osc = audioContext.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(randomFreq, now);

        const gain = audioContext.createGain();
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.005, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(now);
        osc.stop(now + 2);

        const nextTwinkle = 3000 + Math.random() * 7000;
        setTimeout(() => {
            if (isMusicPlaying && audioContext && audioContext.state !== 'closed') {
                createTwinkles();
            }
        }, nextTwinkle);
    }

    function stopMusic() {
        try {
            if (!audioContext) return;

            const now = audioContext.currentTime || 0;

            gainNodes.forEach(gain => {
                if (gain && gain.gain) {
                    const currentVal = (gain.gain.value !== undefined) ? gain.gain.value : 0;
                    gain.gain.setValueAtTime(currentVal, now);
                    gain.gain.linearRampToValueAtTime(0, now + 1);
                }
            });

            setTimeout(() => {
                oscillators.forEach(osc => {
                    try {
                        if (osc && typeof osc.stop === 'function') osc.stop();
                    } catch (e) {}
                });

                if (audioContext && typeof audioContext.close === 'function') {
                    audioContext.close().catch(() => {});
                }

                oscillators = [];
                gainNodes = [];
                isMusicPlaying = false;
            }, 1000);

        } catch (error) {
            console.error('❌ Музыканы тоқтату қатесі:', error);
        }
    }

    // ==================== SEARCH FUNCTIONALITY ====================
    const searchBtn = document.getElementById('search-btn');
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    // Search data structure (dynamic based on current language)
    let searchableContent = getSearchableContent(currentLanguage);

    if (searchBtn && searchModal && searchInput) {
        searchBtn.addEventListener('click', () => {
            openModal(searchModal);
            searchInput.focus();
        });

        searchInput.addEventListener('input', (e) => {
            const query = (e.target.value || '').toLowerCase().trim();

            if (query.length < 2) {
                if (searchResults) searchResults.innerHTML = '';
                return;
            }

            const results = searchableContent.filter(item =>
                (item.title || '').toLowerCase().includes(query) ||
                (item.text || '').toLowerCase().includes(query)
            );

            displaySearchResults(results);
        });
    }

    function displaySearchResults(results) {
        if (!searchResults) return;

        const noResultsText = translations[currentLanguage]?.facts?.newFact || 'Nothing found 🔍';
        if (!results || results.length === 0) {
            searchResults.innerHTML = `<div class="no-results">${noResultsText}</div>`;
            return;
        }

        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" data-section="${result.section}">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-text">${result.text}</div>
            </div>
        `).join('');

        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const section = item.getAttribute('data-section');
                navigateToSection(section);
            });
        });
    }

    function navigateToSection(section) {
        if (searchModal) closeModal(searchModal);
        setTimeout(() => {
            if (!section) return;
            const el = document.querySelector(section);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }

    // ==================== PLANET MODAL ====================
    const planetModal = document.getElementById('planet-modal');
    const planetCards = document.querySelectorAll('.planet-card[data-planet]');

    // Исправление изображений планет в карточках (подставьте реальные пути к файлам)
    (function fixPlanetCardImages() {
        // Найдёт карточки планет и жёстко заменит аватарки на корректные файлы (с бірнеше кандидатами).
        const planetCards = document.querySelectorAll('.planet-card[data-planet], .planet-card');
        if (!planetCards || planetCards.length === 0) return;

        const map = {
            mercury: ['/assets/images/mercury.png','/img/planets/mercury.png'],
            venus: ['/assets/images/venus.png','/img/planets/venus.png'],
            earth: ['/assets/images/earth.png','/img/planets/earth.png','/images/earth.png','/assets/img/earth.png'],
            mars: ['/assets/images/mars.png','/img/planets/mars.png'],
            jupiter: ['/assets/images/jupiter.png','/img/planets/jupiter.png'],
            saturn: ['/assets/images/saturn.png','/img/planets/saturn.png'],
            uranus: ['/assets/images/uranus.png','/img/planets/uranus.png'],
            neptune: ['/assets/images/neptune.png','/img/planets/neptune.png']
        };

        function resolveFirstAvailable(candidates, timeout = 1200) {
            return new Promise(resolve => {
                if (!candidates) return resolve(null);
                if (typeof candidates === 'string') candidates = [candidates];
                let i = 0;
                function next() {
                    if (i >= candidates.length) return resolve(null);
                    const url = candidates[i++];
                    const img = new Image();
                    let finished = false;
                    const t = setTimeout(()=>{ if (!finished) { finished = true; img.src=''; next(); } }, timeout);
                    img.onload = ()=>{ if (!finished) { finished = true; clearTimeout(t); resolve(url); } };
                    img.onerror = ()=>{ if (!finished) { finished = true; clearTimeout(t); next(); } };
                    img.src = url;
                }
                next();
            });
        }

        function setBackgroundImportant(el, url) {
            try {
                el.style.setProperty('background-image', `url("${url}")`, 'important');
                el.style.backgroundSize = el.style.backgroundSize || 'cover';
                el.style.backgroundPosition = el.style.backgroundPosition || 'center';
            } catch (e) {}
        }

        function forceReplaceInCard(card, targetPath, key) {
            if (!card || !targetPath) return;
            card.querySelectorAll('img').forEach(img => {
                try { img.src = targetPath; img.alt = key; if (img.getAttribute('srcset')) img.setAttribute('srcset', targetPath); } catch(e){}
            });
            const bgCandidates = card.querySelectorAll('.planet-icon, .planet-avatar, .planet-image, [style*="background-image"]');
            bgCandidates.forEach(el => setBackgroundImportant(el, targetPath));
            if
