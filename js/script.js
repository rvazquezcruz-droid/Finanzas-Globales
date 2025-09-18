document.addEventListener('DOMContentLoaded', () => {
    // --- Datos estáticos para consejos y noticias ---
    const allTips = [
        { id: 1, icon: '💰', title: 'Crear un Presupuesto', text: 'Establece un presupuesto detallado para saber exactamente a dónde va tu dinero. Usa aplicaciones o una simple hoja de cálculo para monitorear tus ingresos y gastos. Esto te ayudará a identificar áreas de gasto excesivo y a planificar mejor tus ahorros e inversiones.', details: 'El primer paso para el control financiero es la visibilidad. Un presupuesto te permite asignar dinero a gastos esenciales, ahorros e inversiones. Comienza clasificando tus gastos en categorías como vivienda, transporte, alimentos y entretenimiento. Revisa tu presupuesto mensualmente para ajustarlo a tus necesidades cambiantes.' },
        { id: 2, icon: '🛡️', title: 'Fondo de Emergencia', text: 'Crea un colchón financiero para imprevistos como pérdida de empleo o gastos médicos. Se recomienda tener ahorrado entre 3 y 6 meses de tus gastos básicos.', details: 'Un fondo de emergencia es tu red de seguridad. Guárdalo en una cuenta de ahorros de fácil acceso. Nunca lo uses para compras no esenciales. Este fondo te dará tranquilidad y evitará que recurras a deudas en momentos de crisis.' },
        { id: 3, icon: '📈', title: 'Invertir con Diversificación', text: 'Diversifica tus inversiones en diferentes activos como acciones, bonos y bienes raíces para reducir el riesgo. No pongas todos tus huevos en la misma canasta.', details: 'La diversificación es clave para minimizar el riesgo y maximizar los rendimientos a largo plazo. Al invertir en una variedad de activos, si una categoría tiene un mal rendimiento, otra podría compensarlo. Considera los fondos mutuos o ETFs para una diversificación sencilla y efectiva.' },
        { id: 4, icon: '🏦', title: 'Reducir Deudas', text: 'Prioriza el pago de deudas de alto interés, como tarjetas de crédito. Un plan para liquidar deudas te libera financieramente.', details: 'Existen varios métodos para pagar deudas. El "método de bola de nieve" (pagar primero las deudas más pequeñas) te da una victoria rápida para mantener la motivación. El "método de avalancha" (pagar las deudas con mayor interés primero) te ahorra más dinero a largo plazo. Elige el que mejor se adapte a tu situación y mantente constante.' },
        { id: 5, icon: '📝', title: 'Revisar Tus Finanzas', text: 'Analiza tu situación financiera regularmente para ajustar tus objetivos. Revisa tu presupuesto, inversiones y metas al menos una vez al mes.', details: 'Las revisiones financieras regulares te ayudan a mantenerte en el camino correcto. Aprovecha este tiempo para evaluar si tus metas de ahorro e inversión siguen siendo realistas. También es un buen momento para buscar formas de optimizar tus gastos o aumentar tus ingresos.' },
        { id: 6, icon: '🎓', title: 'Educación Financiera', text: 'Invierte en tu conocimiento. Lee libros, escucha podcasts y toma cursos sobre finanzas personales para tomar mejores decisiones.', details: 'El conocimiento es poder, especialmente en el mundo de las finanzas. Cuanto más entiendas sobre conceptos como interés compuesto, impuestos e inversiones, mejor podrás planificar tu futuro económico. La educación financiera es una inversión que siempre rinde frutos.' }
    ];
    
    const allNews = [
        { id: 1, title: 'El Dólar Se Fortalece Frente al Euro', source: 'Bloomberg', date: 'Hace 2 horas', image: 'img/dollar.webp', content: 'El dólar estadounidense ha experimentado un alza significativa frente al euro en las últimas sesiones de trading. Analistas atribuyen este movimiento a las crecientes preocupaciones sobre la inflación en la Eurozona, lo que ha llevado a los inversores a buscar activos considerados más seguros. Se espera que el Banco Central Europeo (BCE) intervenga para mitigar los efectos, aunque la incertidumbre persiste en el mercado.' },
        { id: 2, title: 'Análisis de la Inflación en la Eurozona', source: 'Reuters', date: 'Ayer', image: 'img/inflacion.webp', content: 'Un nuevo informe de la agencia de estadística de la Unión Europea revela un aumento inesperado en la tasa de inflación anual. El incremento, impulsado principalmente por los precios de la energía y los alimentos, podría ejercer presión sobre el BCE para que ajuste su política monetaria. Expertos debaten si este es un fenómeno temporal o una tendencia a largo plazo que podría afectar la estabilidad económica de la región.' },
        { id: 3, title: 'El Precio del Petróleo Sube', source: 'Wall Street Journal', date: 'Hace 5 horas', image: 'img/petroleo.webp', content: 'La OPEP y sus aliados, conocidos como OPEP+, han anunciado un recorte de producción de petróleo, lo que ha provocado un repunte inmediato en los precios del crudo. La decisión, que busca estabilizar el mercado y evitar una sobreoferta, podría tener un impacto directo en los precios de la gasolina y en la inflación global. Los gobiernos y las empresas energéticas están monitoreando de cerca la situación para anticipar sus efectos.' },
        { id: 4, title: 'Tecnología Financiera: El Auge de los Pagos sin Contacto', source: 'TechCrunch', date: 'Hace 1 día', image: 'img/tecnologia.jpg', content: 'El sector de la tecnología financiera (fintech) sigue en auge, con los pagos sin contacto liderando la innovación. Se estima que el volumen de transacciones sin contacto superará el billón de dólares este año. La comodidad y la rapidez de esta tecnología están impulsando su adopción masiva, lo que podría redefinir el futuro del comercio minorista y las transacciones diarias.' },
        { id: 5, title: 'Bolsa de Valores de Nueva York Rompe Récords', source: 'Financial Times', date: 'Hace 3 días', image: 'img/bolsa.webp', content: 'La Bolsa de Valores de Nueva York (NYSE) alcanzó un nuevo máximo histórico, impulsada por los sólidos informes de ganancias de las principales empresas tecnológicas. A pesar de las preocupaciones económicas globales, el mercado muestra una fuerte resiliencia. Los analistas sugieren que la confianza de los inversores en la economía estadounidense sigue siendo alta, aunque advierten sobre la volatilidad potencial.' }
    ];

    // --- Lógica para el Conversor de Divisas ---
    const amountInput = document.getElementById('amount');
    const fromCurrencySelect = document.getElementById('fromCurrency');
    const toCurrencySelect = document.getElementById('toCurrency');
    const resultDisplay = document.getElementById('result');
    const swapBtn = document.getElementById('swapBtn');
    const EXCHANGE_RATE_API_URL = 'https://api.exchangerate-api.com/v4/latest/'; 
    const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'MXN'];

    function populateCurrencies() {
        currencies.forEach(currency => {
            const option1 = document.createElement('option');
            option1.value = currency;
            option1.textContent = currency;
            fromCurrencySelect.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = currency;
            option2.textContent = currency;
            toCurrencySelect.appendChild(option2);
        });
        fromCurrencySelect.value = 'USD';
        toCurrencySelect.value = 'MXN';
    }

    async function getExchangeRate() {
        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;
        const amount = amountInput.value;

        if (amount <= 0) {
            resultDisplay.textContent = 'Por favor, introduce un importe válido.';
            return;
        }

        try {
            const response = await fetch(`${EXCHANGE_RATE_API_URL}${fromCurrency}`);
            if (!response.ok) throw new Error('Error al obtener los datos de la API.');
            
            const data = await response.json();
            const rate = data.rates[toCurrency];
            
            if (rate) {
                const convertedAmount = (amount * rate).toFixed(4);
                resultDisplay.textContent = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
            } else {
                resultDisplay.textContent = 'No se encontró la tasa de cambio para la divisa seleccionada.';
            }
        } catch (error) {
            console.error('Error:', error);
            resultDisplay.textContent = 'Ocurrió un error. Inténtalo de nuevo más tarde.';
        }
    }

    // Inicializar el conversor
    populateCurrencies();
    getExchangeRate();
    
    // Event listeners
    fromCurrencySelect.addEventListener('change', getExchangeRate);
    toCurrencySelect.addEventListener('change', getExchangeRate);
    amountInput.addEventListener('input', getExchangeRate);
    swapBtn.addEventListener('click', () => {
        const temp = fromCurrencySelect.value;
        fromCurrencySelect.value = toCurrencySelect.value;
        toCurrencySelect.value = temp;
        getExchangeRate();
    });

    // --- Lógica para cargar Consejos y Noticias ---
    const financialTipsSection = document.getElementById('financialTips');
    const financialNewsSection = document.getElementById('financialNews');
    const contentModal = new bootstrap.Modal(document.getElementById('contentModal'));
    const modalTitle = document.getElementById('contentModalLabel');
    const modalBody = document.getElementById('modal-body-content');

    // Cargar todos los consejos en la sección
    function loadTips() {
        financialTipsSection.innerHTML = '';
        allTips.forEach(tip => {
            const tipCard = document.createElement('div');
            tipCard.className = 'col-md-6 mb-4';
            tipCard.innerHTML = `
                <div class="card h-100 p-3 bg-white tip-card">
                    <div class="card-body text-center">
                        <span class="tip-icon mb-3">${tip.icon}</span>
                        <h5 class="card-title fw-bold">${tip.title}</h5>
                        <p class="card-text">${tip.text}</p>
                        <button class="btn btn-link read-more-btn" data-id="${tip.id}" data-type="tip">Leer más</button>
                    </div>
                </div>
            `;
            financialTipsSection.appendChild(tipCard);
        });
    }

    // Cargar todas las noticias en la sección
    function loadNews() {
        financialNewsSection.innerHTML = '';
        allNews.forEach(item => {
            const newsCard = document.createElement('div');
            newsCard.className = 'col-md-4 mb-4';
            newsCard.innerHTML = `
                <div class="card news-card h-100">
                    <img src="${item.image}" class="card-img-top" alt="Noticia financiera">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold">${item.title}</h5>
                        <p class="card-text text-muted small">${item.source} • ${item.date}</p>
                        <button class="btn btn-primary mt-auto read-more-btn" data-id="${item.id}" data-type="news">Leer más</button>
                    </div>
                </div>
            `;
            financialNewsSection.appendChild(newsCard);
        });
    }

    // Manejar el clic en "Leer más"
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('read-more-btn')) {
            const id = parseInt(e.target.dataset.id);
            const type = e.target.dataset.type;

            if (type === 'tip') {
                const tip = allTips.find(t => t.id === id);
                if (tip) {
                    modalTitle.textContent = tip.title;
                    modalBody.innerHTML = `
                        <p class="fs-5">${tip.text}</p>
                        <hr>
                        <p>${tip.details}</p>
                    `;
                    contentModal.show();
                }
            } else if (type === 'news') {
                const newsItem = allNews.find(n => n.id === id);
                if (newsItem) {
                    modalTitle.textContent = newsItem.title;
                    modalBody.innerHTML = `
                        <img src="${newsItem.image}" class="img-fluid mb-3" alt="Imagen de la noticia">
                        <p class="text-muted small">${newsItem.source} • ${newsItem.date}</p>
                        <p>${newsItem.content}</p>
                    `;
                    contentModal.show();
                }
            }
        }
    });

    // Inicializar la carga de contenido
    loadTips();
    loadNews();
});



