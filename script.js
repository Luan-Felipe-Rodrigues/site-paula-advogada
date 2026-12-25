// Dados das áreas de atuação. Ordem: Planejamento (destaque), Aposentadorias, Especial, Incapacidade, BPC/LOAS, Revisões.
const servicesData = [
  {
    title: "Planejamento previdenciário",
    icon: "fas fa-chart-line",
    subtitle: "Análise do CNIS e do histórico de contribuições, com avaliação das regras aplicáveis.",
    fullDescription: "O planejamento é indicado para quem ainda não requereu benefício e quer entender o próprio histórico, identificar lacunas, períodos de contribuição e as regras aplicáveis à sua situação. O trabalho é analítico e informativo.",
    targetAudience: [
      "Trabalha como CLT, autônomo, MEI, servidor público ou rural",
      "Quer entender o CNIS e os períodos computados",
      "Pretende se planejar com antecedência para a aposentadoria"
    ]
  },
  {
    title: "Aposentadorias",
    icon: "fas fa-clock",
    subtitle: "Aposentadoria por idade, por tempo de contribuição e regras de transição.",
    fullDescription: "Inclui análise dos requisitos legais, das regras aplicáveis antes e depois da Emenda Constitucional 103/2019 e das regras de transição. O trabalho é informativo e, quando cabível, de condução do procedimento.",
    targetAudience: [
      "Já tem tempo de contribuição relevante",
      "Precisa entender quais regras de transição são aplicáveis",
      "Contribuiu como CLT, autônomo, MEI, rural ou servidor"
    ]
  },
  {
    title: "Aposentadoria especial",
    icon: "fas fa-helmet-safety",
    subtitle: "Análise de exposição a agentes nocivos e enquadramento.",
    fullDescription: "A aposentadoria especial exige comprovação de exposição habitual e permanente a agentes nocivos. O trabalho envolve análise de PPP, LTCAT e demais documentos técnicos, enquadramento da atividade e identificação das regras aplicáveis.",
    targetAudience: [
      "Trabalhou com exposição a agentes químicos, físicos ou biológicos",
      "Tem PPP, LTCAT ou outros documentos técnicos",
      "Quer verificar o enquadramento da atividade"
    ]
  },
  {
    title: "Benefícios por incapacidade",
    icon: "fas fa-medkit",
    subtitle: "Auxílio por incapacidade temporária, aposentadoria por incapacidade permanente e auxílio-acidente.",
    fullDescription: "Inclui orientação sobre requisitos legais, documentação médica, perícia administrativa e eventual recurso. O trabalho é informativo e, quando cabível, de condução do procedimento.",
    targetAudience: [
      "Está afastada ou afastado do trabalho por motivo de saúde",
      "Teve benefício negado ou cessado pelo INSS",
      "Quer entender a documentação necessária e a perícia"
    ]
  },
  {
    title: "BPC/LOAS",
    icon: "fas fa-hand-holding-heart",
    subtitle: "Benefício de Prestação Continuada para idoso ou pessoa com deficiência.",
    fullDescription: "O BPC/LOAS é benefício assistencial previsto na Lei Orgânica da Assistência Social, com requisitos específicos de idade ou deficiência e de composição familiar. O trabalho envolve análise dos requisitos e orientação sobre a documentação necessária.",
    targetAudience: [
      "Pessoa idosa a partir de 65 anos",
      "Pessoa com deficiência de longo prazo",
      "Família com renda dentro do limite legal"
    ]
  },
  {
    title: "Revisões",
    icon: "fas fa-search",
    subtitle: "Análise de benefício já concedido, cálculo e períodos considerados.",
    fullDescription: "A revisão parte da análise do benefício já concedido, da carta de concessão, do CNIS e das contribuições efetivamente consideradas. O trabalho é analítico e identifica, quando houver, possibilidade jurídica de revisão.",
    targetAudience: [
      "Já recebe benefício e tem dúvida sobre o cálculo",
      "Teve contribuições antigas ou vínculos não considerados",
      "Quer entender se existe tese jurídica aplicável"
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
    // GA4 helper
    const track = (name, params = {}) => {
        if (typeof gtag === 'function') {
            try { gtag('event', name, params); } catch (e) { /* no-op */ }
        }
    };

    // Delegação de eventos de clique para elementos com data-gaevent
    document.body.addEventListener('click', (e) => {
        const el = e.target.closest('[data-gaevent]');
        if (el) track(el.dataset.gaevent);
    });

    // Navegação fixa
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 100);
    });

    // Botão voltar ao topo
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Menu mobile
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    const mobileNavMenu = document.querySelector('.mobile-nav-menu');

    const openMobileMenu = () => {
        mobileNavMenu.classList.add('open');
        document.body.classList.add('mobile-nav-active');
    };

    const closeMobileMenu = () => {
        mobileNavMenu.classList.remove('open');
        document.body.classList.remove('mobile-nav-active');
    };

    mobileNavToggle.addEventListener('click', openMobileMenu);
    mobileNavClose.addEventListener('click', closeMobileMenu);

    mobileNavMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Modal de Contato
    const contactModal = document.getElementById('contactModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const openContactFormBtn = document.getElementById('openContactFormBtn');

    const openContactModal = () => {
        contactModal.classList.add('visible');
        track('open_contact_form');
    };
    const closeContactModal = () => contactModal.classList.remove('visible');

    if (openContactFormBtn) openContactFormBtn.addEventListener('click', openContactModal);
    modalCloseBtn.addEventListener('click', closeContactModal);
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) closeContactModal();
    });

    // Toast Notification
    const toast = document.getElementById('toast-notification');
    const showToast = (message) => {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    };

    // Supabase config
    const SUPABASE_URL = 'https://xdmpicnibjrvozdxqwgs.supabase.co';
    const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhkbXBpY25pYmpydm96ZHhxd2dzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2MDM1ODIsImV4cCI6MjA4OTE3OTU4Mn0.CO3pyvt3AKGoaKl5Ouix2LxAq5nztKEImok6tT_k_Ug';

    // Chat Widget, versão segura
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    let chatHistory = [];
    let chatOpened = false;

    // Monta uma mensagem no DOM sem innerHTML. Linkifica apenas padrão https://wa.me/<digitos>.
    function appendMessageNodes(container, text) {
        const parts = text.split(/(https:\/\/wa\.me\/\d+(?:\?[^\s]*)?)/g);
        parts.forEach(part => {
            if (/^https:\/\/wa\.me\/\d+(?:\?[^\s]*)?$/.test(part)) {
                const a = document.createElement('a');
                a.href = part;
                a.target = '_blank';
                a.rel = 'noopener';
                a.textContent = part;
                container.appendChild(a);
            } else if (part) {
                container.appendChild(document.createTextNode(part));
            }
        });
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = 'chat-msg ' + sender;
        appendMessageNodes(div, text);
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTyping() {
        if (document.getElementById('typing')) return;
        const div = document.createElement('div');
        div.className = 'chat-typing';
        div.id = 'typing';
        div.textContent = 'Digitando...';
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTyping() {
        const el = document.getElementById('typing');
        if (el) el.remove();
    }

    const FALLBACK_MSG = 'No momento o assistente não está disponível. Entre em contato pelo WhatsApp: https://wa.me/5511971146150';

    async function sendChat(text) {
        addMessage(text, 'user');
        chatHistory.push({ role: 'user', content: text });
        chatInput.value = '';
        showTyping();
        track('chat_message_sent');

        try {
            const res = await fetch(SUPABASE_URL + '/functions/v1/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + SUPABASE_KEY
                },
                body: JSON.stringify({ messages: chatHistory })
            });
            const data = await res.json();
            removeTyping();

            if (data.reply) {
                chatHistory.push({ role: 'assistant', content: data.reply });
                addMessage(data.reply, 'bot');
            } else {
                addMessage(FALLBACK_MSG, 'bot');
            }
        } catch (err) {
            removeTyping();
            addMessage(FALLBACK_MSG, 'bot');
        }
    }

    // Saudação estática, sem disparar chamada ao backend na abertura do chat.
    const GREETING = 'Olá. Sou um assistente virtual de triagem do site da Dra. Paula Cesare. Posso trazer informações institucionais e encaminhar seu contato para atendimento. Não presto consulta jurídica, não emito parecer e não analiso caso concreto. Como posso ajudar?';

    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
        if (chatWindow.classList.contains('open') && !chatOpened) {
            chatOpened = true;
            track('open_chat');
            addMessage(GREETING, 'bot');
        }
    });

    chatClose.addEventListener('click', () => chatWindow.classList.remove('open'));

    chatSend.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text) sendChat(text);
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = chatInput.value.trim();
            if (text) sendChat(text);
        }
    });

    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const consent = document.getElementById('consentLgpd');
        if (!consent.checked) {
            showToast('É necessário concordar com a Política de privacidade.');
            return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;

        const name = document.getElementById('name').value.trim();
        const channel = document.getElementById('contactChannel').value.trim();
        const topic = document.getElementById('topic').value;

        try {
            const response = await fetch(SUPABASE_URL + '/rest/v1/rpc/submit_lead', {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': 'Bearer ' + SUPABASE_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    p_nome: name,
                    p_email: '',
                    p_telefone: channel,
                    p_assunto: topic || 'Contato via site',
                    p_mensagem: `Canal informado: ${channel}. Tema: ${topic || 'não informado'}.`
                })
            });

            if (!response.ok) throw new Error('Erro ao enviar');

            track('generate_lead', { topic: topic || 'nao_informado' });

            contactForm.reset();
            closeContactModal();
            showToast('Mensagem enviada. O retorno é feito no canal informado.');
        } catch (err) {
            showToast('Não foi possível enviar agora. Fale pelo WhatsApp.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });

    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animações ao scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .feature-item, .about-content > div, .about-image').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Modal de Serviços
    const serviceModal = document.getElementById('serviceModal');
    const serviceModalClose = document.getElementById('serviceModalClose');
    const prevServiceBtn = document.getElementById('prevServiceBtn');
    const nextServiceBtn = document.getElementById('nextServiceBtn');
    const serviceCounter = document.getElementById('serviceCounter');
    const serviceProgressBar = document.getElementById('serviceProgressBar');

    let currentServiceIndex = 0;
    let touchStartX = 0;
    let touchEndX = 0;

    // Renderiza o corpo do modal sem innerHTML. Insere <p>, <h4> e <ul><li> via DOM.
    const renderServiceBody = (service) => {
        const body = document.getElementById('modalServiceBody');
        body.replaceChildren();
        const p = document.createElement('p');
        p.textContent = service.fullDescription;
        body.appendChild(p);
        const h4 = document.createElement('h4');
        h4.textContent = 'Para quem é indicado';
        body.appendChild(h4);
        const ul = document.createElement('ul');
        service.targetAudience.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });
        body.appendChild(ul);
    };

    const updateServiceModalContent = (index) => {
        currentServiceIndex = index;
        const service = servicesData[index];
        const iconHolder = document.getElementById('modalServiceIcon');
        iconHolder.replaceChildren();
        const iconEl = document.createElement('i');
        iconEl.className = service.icon;
        iconHolder.appendChild(iconEl);
        document.getElementById('modalServiceTitle').textContent = service.title;
        document.getElementById('modalServiceSubtitle').textContent = service.subtitle;
        renderServiceBody(service);
    };

    const updateServiceModalUI = () => {
        const progress = ((currentServiceIndex + 1) / servicesData.length) * 100;
        serviceProgressBar.style.width = `${progress}%`;
        serviceCounter.textContent = `${currentServiceIndex + 1} de ${servicesData.length}`;

        prevServiceBtn.disabled = currentServiceIndex === 0;
        nextServiceBtn.disabled = currentServiceIndex === servicesData.length - 1;
    };

    const openServiceModal = (serviceIndex) => {
        updateServiceModalContent(serviceIndex);
        updateServiceModalUI();

        serviceModal.classList.add('visible');
        document.body.style.overflow = 'hidden';

        const modalBody = document.getElementById('modalServiceBody');
        modalBody.style.opacity = '0';
        modalBody.style.transform = 'translateY(20px)';
        setTimeout(() => {
            modalBody.style.opacity = '1';
            modalBody.style.transform = 'translateY(0)';
        }, 50);

        track('open_service_modal', { service: servicesData[serviceIndex].title });
    };

    const closeServiceModal = () => {
        serviceModal.classList.remove('visible');
        document.body.style.overflow = '';
    };

    const navigateToService = (direction) => {
        if (direction === 'prev' && currentServiceIndex > 0) {
            currentServiceIndex--;
        } else if (direction === 'next' && currentServiceIndex < servicesData.length - 1) {
            currentServiceIndex++;
        }

        const modalBody = document.getElementById('modalServiceBody');
        modalBody.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
        modalBody.style.opacity = '0';
        modalBody.style.transform = 'translateY(20px)';

        setTimeout(() => {
            updateServiceModalContent(currentServiceIndex);
            updateServiceModalUI();
            modalBody.style.opacity = '1';
            modalBody.style.transform = 'translateY(0)';
        }, 200);
    };

    serviceModalClose.addEventListener('click', closeServiceModal);
    serviceModal.addEventListener('click', (e) => {
        if (e.target === serviceModal) closeServiceModal();
    });

    prevServiceBtn.addEventListener('click', () => navigateToService('prev'));
    nextServiceBtn.addEventListener('click', () => navigateToService('next'));

    document.querySelectorAll('.service-card').forEach(card => {
        const button = card.querySelector('.card-toggle-btn');

        const openModalAction = () => {
            const serviceIndex = parseInt(card.dataset.service, 10);
            openServiceModal(serviceIndex);
        };

        card.addEventListener('click', openModalAction);
        if (button) {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                openModalAction();
            });
        }
    });

    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (!serviceModal.classList.contains('visible')) return;

        if (e.key === 'Escape') {
            closeServiceModal();
        } else if (e.key === 'ArrowLeft' && !prevServiceBtn.disabled) {
            navigateToService('prev');
        } else if (e.key === 'ArrowRight' && !nextServiceBtn.disabled) {
            navigateToService('next');
        }
    });

    // Swipe para mobile
    serviceModal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    serviceModal.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0 && !nextServiceBtn.disabled) {
                navigateToService('next');
            } else if (diff < 0 && !prevServiceBtn.disabled) {
                navigateToService('prev');
            }
        }
    };
});
