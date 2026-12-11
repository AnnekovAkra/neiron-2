document.addEventListener('DOMContentLoaded', () => {
    const seoPages = {
        home: {
            title: 'НейрON — Подготовка к школе, каллиграфия, чтение | Онлайн-занятия',
            description: 'Онлайн-школа «НейрON»: подготовка к школе, каллиграфия, обучение чтению, супер память и скорочтение. Первое занятие бесплатно!'
        },
        about: {
            title: 'Методика «НейрON» — Игровое нейроразвитие детей 4–14 лет',
            description: 'Как проходят онлайн-занятия в «НейрON»: нейроигры, бережный подход и поддержка родителей.'
        },
        partnership: {
            title: 'Партнёрство с «НейрON» — Сотрудничество и коллаборации',
            description: 'Приглашаем к сотрудничеству детские сады, школы, педагогов и детские бренды.'
        },
        reviews: {
            title: 'Отзывы родителей о школе «НейрON» — Рейтинг 5,0',
            description: 'Реальные отзывы родителей об онлайн-занятиях «НейрON». Оставьте свой отзыв.'
        },
        contacts: {
            title: 'Контакты «НейрON» — Группа ВКонтакте vk.ru/neuron__deti',
            description: 'Переходите в группу ВКонтакте vk.ru/neuron__deti или запишитесь на бесплатное занятие.'
        }
    };

    const pageViews = document.querySelectorAll('.page-view');
    const navLinks = document.querySelectorAll('[data-page]');
    const mainNav = document.getElementById('mainNav');
    const burgerBtn = document.getElementById('burgerBtn');

    function switchPage(pageKey, updateHash = true) {
        if (!seoPages[pageKey]) pageKey = 'home';
        pageViews.forEach(s => s.classList.toggle('active', s.id === `page-${pageKey}`));
        document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.page === pageKey));

        document.title = seoPages[pageKey].title;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', seoPages[pageKey].description);

        if (updateHash) history.pushState({ page: pageKey }, '', `#${pageKey}`);
        mainNav.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(link.dataset.page);
        });
    });

    window.addEventListener('popstate', () => {
        switchPage(location.hash.replace('#', '') || 'home', false);
    });

    switchPage(location.hash.replace('#', '') || 'home', false);
    burgerBtn.addEventListener('click', () => mainNav.classList.toggle('open'));

    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalClose = document.getElementById('modalClose');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalSubject = document.getElementById('modalSubject');

    document.querySelectorAll('[data-modal-open]').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.modalOpen;
            if (type === 'partner') {
                const cat = btn.dataset.partnerType || 'Партнёрство';
                modalTitle.textContent = `Партнёрство: ${cat}`;
                modalDesc.textContent = 'Оставьте контакты, и мы обсудим формат совместного проекта.';
                modalSubject.value = cat;
            } else {
                modalTitle.textContent = '🎁 Бесплатное первое занятие';
                modalDesc.textContent = 'Укажите имя и удобный способ связи, мы подберём время для знакомства.';
                modalSubject.value = 'Бесплатное занятие';
            }
            modalBackdrop.classList.add('open');
        });
    });

    const closeModal = () => modalBackdrop.classList.remove('open');
    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });

    const toast = document.getElementById('toast');
    const showToast = (msg) => {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3200);
    };

    document.getElementById('modalForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        e.target.reset();
        showToast('Спасибо! Заявка на бесплатное занятие отправлена.');
    });

    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        e.target.reset();
        showToast('Сообщение отправлено в «НейрON»!');
    });

    const addReviewForm = document.getElementById('addReviewForm');
    const reviewsContainer = document.getElementById('reviewsContainer');
    if (addReviewForm) {
        addReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('revName').value.trim();
            const child = document.getElementById('revChild').value.trim();
            const text = document.getElementById('revText').value.trim();
            const letter = name.charAt(0).toUpperCase() || 'Р';

            const card = document.createElement('article');
            card.className = 'toy-card';
            card.innerHTML = `
                <div class="rev-head"><span class="stars-row">★★★★★</span><span class="rev-tag">Только что</span></div>
                <p class="quote-text">«${text.replace(/</g, '&lt;')}»</p>
                <div class="author-box"><span class="ava-toy ava-purple">${letter.replace(/</g, '&lt;')}</span><div><strong>${name.replace(/</g, '&lt;')}</strong><span>${child.replace(/</g, '&lt;')}</span></div></div>
            `;
            reviewsContainer.prepend(card);
            addReviewForm.reset();
            showToast('Спасибо! Ваш отзыв опубликован.');
        });
    }
});

