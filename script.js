// ========================================
// RODÍZIO ORGANISTAS - PARQUE BELÉM
// Janeiro a Junho 2025
// ESCALAS EQUILIBRADAS - RODÍZIO CIRCULAR
// ========================================

const scheduleData = {
    months: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN'],
    monthNumbers: { 'JAN': 1, 'FEV': 2, 'MAR': 3, 'ABR': 4, 'MAI': 5, 'JUN': 6 },
    weekdayMap: { 'DOM': 0, 'SEG': 1, 'TER': 2, 'QUA': 3, 'QUI': 4, 'SEX': 5, 'SAB': 6 },
    
    // ENSAIO/AFINAÇÃO - 1 por mês (Primeiro Sábado)
    // Todas as 12 organistas participam, mas em sequência
    tuning: {
        'JAN': { day: 4, organist: 'Cleide' },
        'FEV': { day: 1, organist: 'Madalena' },
        'MAR': { day: 1, organist: 'Meire' },
        'ABR': { day: 5, organist: 'Raquel' },
        'MAI': { day: 3, organist: 'Marleme' },
        'JUN': { day: 7, organist: 'Daniela' }
    },
    
    // RODÍZIO OFICIAL - Cultos Noturnos (EQUILIBRADO)
    // Quinta 19:30, Sábado 19:30, Domingo 18:30
    // Total: Cleide=9, Madalena=9, Meire=9, Raquel=9, Marleme=9, Daniela=9, Telma=8, Euziane=8, Karina=8
    oficial: {
        'Cleide': {
            'JAN': ['02 QUI', '23 QUI'],
            'FEV': ['13 QUI'],
            'MAR': ['06 QUI', '27 QUI'],
            'ABR': ['17 QUI'],
            'MAI': ['08 QUI', '29 QUI'],
            'JUN': ['19 QUI'],
        },
        'Madalena': {
            'JAN': ['04 SAB', '25 SAB'],
            'FEV': ['15 SAB'],
            'MAR': ['08 SAB', '29 SAB'],
            'ABR': ['19 SAB'],
            'MAI': ['10 SAB', '31 SAB'],
            'JUN': ['21 SAB'],
        },
        'Meire': {
            'JAN': ['05 DOM', '26 DOM'],
            'FEV': ['16 DOM'],
            'MAR': ['09 DOM', '30 DOM'],
            'ABR': ['20 DOM'],
            'MAI': ['11 DOM'],
            'JUN': ['01 DOM', '22 DOM'],
        },
        'Raquel': {
            'JAN': ['09 QUI', '30 QUI'],
            'FEV': ['20 QUI'],
            'MAR': ['13 QUI'],
            'ABR': ['03 QUI', '24 QUI'],
            'MAI': ['15 QUI'],
            'JUN': ['05 QUI', '26 QUI'],
        },
        'Marleme': {
            'JAN': ['11 SAB'],
            'FEV': ['01 SAB', '22 SAB'],
            'MAR': ['15 SAB'],
            'ABR': ['05 SAB', '26 SAB'],
            'MAI': ['17 SAB'],
            'JUN': ['07 SAB', '28 SAB'],
        },
        'Daniela': {
            'JAN': ['12 DOM'],
            'FEV': ['02 DOM', '23 DOM'],
            'MAR': ['16 DOM'],
            'ABR': ['06 DOM', '27 DOM'],
            'MAI': ['18 DOM'],
            'JUN': ['08 DOM', '29 DOM'],
        },
        'Telma': {
            'JAN': ['16 QUI'],
            'FEV': ['06 QUI', '27 QUI'],
            'MAR': ['20 QUI'],
            'ABR': ['10 QUI'],
            'MAI': ['01 QUI', '22 QUI'],
            'JUN': ['12 QUI'],
        },
        'Euziane': {
            'JAN': ['18 SAB'],
            'FEV': ['08 SAB'],
            'MAR': ['01 SAB', '22 SAB'],
            'ABR': ['12 SAB'],
            'MAI': ['03 SAB', '24 SAB'],
            'JUN': ['14 SAB'],
        },
        'Karina': {
            'JAN': ['19 DOM'],
            'FEV': ['09 DOM'],
            'MAR': ['02 DOM', '23 DOM'],
            'ABR': ['13 DOM'],
            'MAI': ['04 DOM', '25 DOM'],
            'JUN': ['15 DOM'],
        }
    },
    
    // MEIA HORA - EQUILIBRADO (6-7 vezes cada)
    // Regra: Ninguém toca meia hora E culto oficial no MESMO dia
    meiaHora: {
        'Cleide': {
            'JAN': ['26 DOM'],
            'FEV': ['23 DOM'],
            'MAR': ['23 DOM'],
            'ABR': ['20 DOM'],
            'MAI': ['18 DOM'],
            'JUN': ['15 DOM'],
        },
        'Madalena': {
            'JAN': ['02 QUI', '30 QUI'],
            'FEV': ['27 QUI'],
            'MAR': ['27 QUI'],
            'ABR': ['24 QUI'],
            'MAI': ['22 QUI'],
            'JUN': ['19 QUI'],
        },
        'Meire': {
            'JAN': ['04 SAB'],
            'FEV': ['01 SAB'],
            'MAR': ['01 SAB', '29 SAB'],
            'ABR': ['26 SAB'],
            'MAI': ['24 SAB'],
            'JUN': ['21 SAB'],
        },
        'Raquel': {
            'JAN': ['05 DOM'],
            'FEV': ['02 DOM'],
            'MAR': ['02 DOM', '30 DOM'],
            'ABR': ['27 DOM'],
            'MAI': ['25 DOM'],
            'JUN': ['22 DOM'],
        },
        'Marleme': {
            'JAN': ['09 QUI'],
            'FEV': ['06 QUI'],
            'MAR': ['06 QUI'],
            'ABR': ['03 QUI'],
            'MAI': ['01 QUI', '29 QUI'],
            'JUN': ['26 QUI'],
        },
        'Daniela': {
            'JAN': ['11 SAB'],
            'FEV': ['08 SAB'],
            'MAR': ['08 SAB'],
            'ABR': ['05 SAB'],
            'MAI': ['03 SAB', '31 SAB'],
            'JUN': ['28 SAB'],
        },
        'Telma': {
            'JAN': ['12 DOM'],
            'FEV': ['09 DOM'],
            'MAR': ['09 DOM'],
            'ABR': ['06 DOM'],
            'MAI': ['04 DOM'],
            'JUN': ['01 DOM', '29 DOM'],
        },
        'Euziane': {
            'JAN': ['16 QUI'],
            'FEV': ['13 QUI'],
            'MAR': ['13 QUI'],
            'ABR': ['10 QUI'],
            'MAI': ['08 QUI'],
            'JUN': ['05 QUI'],
        },
        'Karina': {
            'JAN': ['18 SAB'],
            'FEV': ['15 SAB'],
            'MAR': ['15 SAB'],
            'ABR': ['12 SAB'],
            'MAI': ['10 SAB'],
            'JUN': ['07 SAB'],
        },
        'Leila': {
            'JAN': ['19 DOM'],
            'FEV': ['16 DOM'],
            'MAR': ['16 DOM'],
            'ABR': ['13 DOM'],
            'MAI': ['11 DOM'],
            'JUN': ['08 DOM'],
        },
        'Amanda': {
            'JAN': ['23 QUI'],
            'FEV': ['20 QUI'],
            'MAR': ['20 QUI'],
            'ABR': ['17 QUI'],
            'MAI': ['15 QUI'],
            'JUN': ['12 QUI'],
        },
        'Ana Julia': {
            'JAN': ['25 SAB'],
            'FEV': ['22 SAB'],
            'MAR': ['22 SAB'],
            'ABR': ['19 SAB'],
            'MAI': ['17 SAB'],
            'JUN': ['14 SAB'],
        }
    },
    
    // REUNIÃO DE JOVENS - EQUILIBRADO (4-5 vezes cada)
    jovens: {
        'Ana Julia': {
            'JAN': ['05 DOM'],
            'FEV': ['16 DOM'],
            'MAR': ['30 DOM'],
            'ABR': [],
            'MAI': ['11 DOM'],
            'JUN': ['22 DOM'],
        },
        'Euziane': {
            'JAN': ['12 DOM'],
            'FEV': ['23 DOM'],
            'MAR': [],
            'ABR': ['06 DOM'],
            'MAI': ['18 DOM'],
            'JUN': ['29 DOM'],
        },
        'Amanda': {
            'JAN': ['19 DOM'],
            'FEV': [],
            'MAR': ['02 DOM'],
            'ABR': ['13 DOM'],
            'MAI': ['25 DOM'],
            'JUN': [],
        },
        'Daniela': {
            'JAN': ['26 DOM'],
            'FEV': [],
            'MAR': ['09 DOM'],
            'ABR': ['20 DOM'],
            'MAI': [],
            'JUN': ['01 DOM'],
        },
        'Leila': {
            'JAN': [],
            'FEV': ['02 DOM'],
            'MAR': ['16 DOM'],
            'ABR': ['27 DOM'],
            'MAI': [],
            'JUN': ['08 DOM'],
        },
        'Carla': {
            'JAN': [],
            'FEV': ['09 DOM'],
            'MAR': ['23 DOM'],
            'ABR': [],
            'MAI': ['04 DOM'],
            'JUN': ['15 DOM'],
        }
    }
};

// Variáveis globais
let selectedOrganist = null;
let highlightEnabled = true;
let notificationPermission = false;
let selectorOpen = false;
let deferredPrompt = null;

// Capturar evento de instalação do PWA
window.addEventListener('beforeinstallprompt', (e) => {
    console.log('📱 App pode ser instalado!');
    e.preventDefault();
    deferredPrompt = e;
    
    // Mostrar botão de instalação
    const installButton = document.getElementById('installAppButton');
    if (installButton) {
        installButton.style.display = 'block';
    }
});

// Função de instalação do app
function installApp() {
    if (!deferredPrompt) {
        alert('App já está instalado ou navegador não suporta instalação');
        return;
    }
    
    deferredPrompt.prompt();
    
    deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
            console.log('🎉 App instalado com sucesso!');
            showCustomNotification('🎉 App instalado! Procure o ícone 🎵 na sua tela inicial');
        } else {
            console.log('😕 Usuário cancelou a instalação');
        }
        deferredPrompt = null;
        
        // Esconder botão após instalação
        const installButton = document.getElementById('installAppButton');
        if (installButton) {
            installButton.style.display = 'none';
        }
    });
}

// Função para mostrar notificação customizada
function showCustomNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.innerHTML = `
        <div class="notification-title">✅ Sucesso!</div>
        <div class="notification-message">${message}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUpCustom 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// SEMPRE usar a data atual do sistema
function getCurrentDate() {
    return new Date();
}

// Função para atualizar a data no header
function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    const now = getCurrentDate();
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('pt-BR', options);
}

// Verificar se é o dia atual
function isToday(day, month) {
    const now = getCurrentDate();
    const currentDay = now.getDate();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    
    const targetMonth = scheduleData.monthNumbers[month];
    const targetYear = 2025;
    
    return currentDay === day && currentMonth === targetMonth && currentYear === targetYear;
}

// Função auxiliar para criar células
function createCell(content, className = '', isHeader = false) {
    const cell = document.createElement('div');
    cell.className = isHeader ? 'grid-header' : 'grid-cell';
    if (className) cell.classList.add(className);
    
    if (typeof content === 'string') {
        cell.textContent = content;
    } else {
        cell.appendChild(content);
    }
    
    return cell;
}

// Renderizar tabela de afinação
function renderTuningTable(containerId) {
    const grid = document.getElementById(containerId);
    grid.innerHTML = '';
    
    // Headers
    grid.appendChild(createCell('MÊS', '', true));
    scheduleData.months.forEach(month => {
        grid.appendChild(createCell(month, '', true));
    });
    
    // Linha de afinação
    grid.appendChild(createCell('AFINAÇÃO/ENSAIO', 'afinacao', false));
    
    scheduleData.months.forEach(month => {
        const tuningData = scheduleData.tuning[month];
        const container = document.createElement('div');
        container.className = 'schedule-items-container';
        
        const btn = document.createElement('div');
        btn.className = 'tuning-btn';
        
        // Adicionar classe da organista para cor de fundo
        const organistClass = tuningData.organist.toLowerCase().replace(' ', '-');
        btn.classList.add(organistClass);
        
        btn.innerHTML = `<div>DIA ${tuningData.day}</div><div>${tuningData.organist}</div>`;
        
        // Verificar se é hoje e adicionar destaque
        if (highlightEnabled && isToday(tuningData.day, month)) {
            btn.classList.add('today');
        }
        
        container.appendChild(btn);
        grid.appendChild(createCell(container, '', false));
    });
}

// Renderizar tabela oficial
function renderOficialTable(containerId) {
    const grid = document.getElementById(containerId);
    grid.innerHTML = '';
    
    // Headers
    grid.appendChild(createCell('ORGANISTA', '', true));
    scheduleData.months.forEach(month => {
        grid.appendChild(createCell(month, '', true));
    });
    
    // Linhas de organistas
    const organists = Object.keys(scheduleData.oficial);
    organists.forEach(organist => {
        const organistClass = organist.toLowerCase().replace(' ', '-');
        grid.appendChild(createCell(organist, organistClass, false));
        
        scheduleData.months.forEach(month => {
            const dates = scheduleData.oficial[organist][month] || [];
            const container = document.createElement('div');
            container.className = 'schedule-items-container';
            
            dates.forEach(dateStr => {
                const [day] = dateStr.split(' ');
                const dayNum = parseInt(day);
                
                const item = document.createElement('div');
                item.className = 'schedule-item';
                item.textContent = dateStr;
                
                if (highlightEnabled && isToday(dayNum, month)) {
                    item.classList.add('today');
                }
                
                container.appendChild(item);
            });
            
            grid.appendChild(createCell(container, '', false));
        });
    });
}

// Renderizar tabela meia hora
function renderMeiaHoraTable(containerId) {
    const grid = document.getElementById(containerId);
    grid.innerHTML = '';
    
    // Headers
    grid.appendChild(createCell('ORGANISTA', '', true));
    scheduleData.months.forEach(month => {
        grid.appendChild(createCell(month, '', true));
    });
    
    // Linhas de organistas
    const organists = Object.keys(scheduleData.meiaHora);
    organists.forEach(organist => {
        const organistClass = organist.toLowerCase().replace(' ', '-');
        grid.appendChild(createCell(organist, organistClass, false));
        
        scheduleData.months.forEach(month => {
            const dates = scheduleData.meiaHora[organist][month] || [];
            const container = document.createElement('div');
            container.className = 'schedule-items-container';
            
            dates.forEach(dateStr => {
                const [day] = dateStr.split(' ');
                const dayNum = parseInt(day);
                
                const item = document.createElement('div');
                item.className = 'schedule-item';
                item.textContent = dateStr;
                
                if (highlightEnabled && isToday(dayNum, month)) {
                    item.classList.add('today');
                }
                
                container.appendChild(item);
            });
            
            grid.appendChild(createCell(container, '', false));
        });
    });
}

// Renderizar tabela de jovens
function renderJovensTable(containerId) {
    const grid = document.getElementById(containerId);
    grid.innerHTML = '';
    
    // Headers
    grid.appendChild(createCell('ORGANISTA', '', true));
    scheduleData.months.forEach(month => {
        grid.appendChild(createCell(month, '', true));
    });
    
    // Linhas de organistas
    const organists = Object.keys(scheduleData.jovens);
    organists.forEach(organist => {
        const organistClass = organist.toLowerCase().replace(' ', '-');
        grid.appendChild(createCell(organist, organistClass, false));
        
        scheduleData.months.forEach(month => {
            const dates = scheduleData.jovens[organist][month] || [];
            const container = document.createElement('div');
            container.className = 'schedule-items-container';
            
            dates.forEach(dateStr => {
                const [day] = dateStr.split(' ');
                const dayNum = parseInt(day);
                
                const item = document.createElement('div');
                item.className = 'schedule-item';
                item.textContent = dateStr;
                
                if (highlightEnabled && isToday(dayNum, month)) {
                    item.classList.add('today');
                }
                
                container.appendChild(item);
            });
            
            grid.appendChild(createCell(container, '', false));
        });
    });
}

// Renderizar todas as tabelas
function renderAllTables() {
    renderTuningTable('afinacaoGrid');
    renderTuningTable('afinacaoGridGeral');
    renderOficialTable('oficialGrid');
    renderOficialTable('oficialGridGeral');
    renderMeiaHoraTable('meiaHoraGrid');
    renderMeiaHoraTable('meiaHoraGridGeral');
    renderJovensTable('jovensGrid');
    renderJovensTable('jovensGridGeral');
}

// Toggle destaque
document.getElementById('highlightToggle')?.addEventListener('change', function(e) {
    highlightEnabled = e.target.checked;
    renderAllTables();
});

// Sistema de abas
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const targetSection = this.getAttribute('data-section');
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        this.classList.add('active');
        document.getElementById(targetSection)?.classList.add('active');
    });
});

// Sistema de notificações do seletor
const organistSelectorButton = document.getElementById('organistSelectorButton');
const organistSelector = document.getElementById('organistSelector');
const closeSelectorBtn = document.getElementById('closeSelectorBtn');

organistSelectorButton?.addEventListener('click', function() {
    selectorOpen = !selectorOpen;
    
    if (selectorOpen) {
        organistSelector.style.display = 'block';
        organistSelector.classList.remove('hide');
        organistSelector.classList.add('show');
        organistSelectorButton.classList.add('open');
    } else {
        organistSelector.classList.remove('show');
        organistSelector.classList.add('hide');
        organistSelectorButton.classList.remove('open');
        setTimeout(() => {
            organistSelector.style.display = 'none';
        }, 300);
    }
});

closeSelectorBtn?.addEventListener('click', function() {
    selectorOpen = false;
    organistSelector.classList.remove('show');
    organistSelector.classList.add('hide');
    organistSelectorButton.classList.remove('open');
    setTimeout(() => {
        organistSelector.style.display = 'none';
    }, 300);
});

// Seleção de organista
document.querySelectorAll('.organist-option').forEach(option => {
    option.addEventListener('click', function() {
        const radio = this.querySelector('input[type="radio"]');
        radio.checked = true;
        
        document.querySelectorAll('.organist-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        this.classList.add('selected');
        
        selectedOrganist = this.getAttribute('data-organist');
        requestNotificationPermission();
    });
});

// Solicitar permissão de notificações
async function requestNotificationPermission() {
    if (!('Notification' in window)) {
        alert('Seu navegador não suporta notificações');
        return;
    }
    
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
        notificationPermission = true;
        document.getElementById('notificationStatus').textContent = 
            `✅ Notificações ativadas para ${selectedOrganist}!`;
        
        setTimeout(() => {
            selectorOpen = false;
            organistSelector.classList.remove('show');
            organistSelector.classList.add('hide');
            organistSelectorButton.classList.remove('open');
            setTimeout(() => {
                organistSelector.style.display = 'none';
            }, 300);
        }, 2000);
    } else {
        document.getElementById('notificationStatus').textContent = 
            '❌ Permissão de notificações negada';
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    updateCurrentDate();
    setInterval(updateCurrentDate, 60000);
    renderAllTables();
    
    // Botão de instalação do app
    const installButton = document.getElementById('installAppButton');
    if (installButton) {
        installButton.addEventListener('click', installApp);
    }
    
    // Detectar se app já está instalado
    window.addEventListener('appinstalled', () => {
        console.log('🎊 App foi instalado!');
        showCustomNotification('🎊 Instalado! O app já está na sua tela inicial');
        if (installButton) {
            installButton.style.display = 'none';
        }
    });
    
    console.log('🎵 Rodízio Organistas Parque Belém - Sistema carregado!');
    console.log('📊 TOTAIS EQUILIBRADOS:');
    console.log('   Oficial: Cleide=9, Madalena=9, Meire=9, Raquel=9, Marleme=9, Daniela=9, Telma=8, Euziane=8, Karina=8');
    console.log('   Meia Hora: Todas 6-7 vezes (sem conflito com oficial)');
    console.log('   Jovens: Todas 4-5 vezes');
});
