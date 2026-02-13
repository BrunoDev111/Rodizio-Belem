# 🎵 Rodízio Organistas - Parque Belém

Sistema web para controle de escalas de organistas da Igreja Parque Belém com **botão de seleção no header** e **sistema de notificações personalizadas**.

## 🚀 Funcionalidades

- ✅ **Escala Geral** - Visualização completa de todos os rodízios
- ✅ **Afinação/Ensaio** - Controle do primeiro sábado de cada mês (1 ensaio por mês)
- ✅ **Rodízio Oficial** - Escala principal dos cultos noturnos
- ✅ **Rodízio Meia Hora** - Escala do culto meia hora
- ✅ **Reunião de Jovens** - Escala específica para reunião de jovens
- ✅ **Destaque do Dia Atual** - Identifica automaticamente quem está escalado
- ✅ **Progressive Web App (PWA)** - Funciona offline e pode ser instalado
- ✅ **Data Atual Automática** - Sempre mostra a data real do sistema

## 📅 Período de Escalas

**Janeiro a Junho 2025**

## 🎹 Organistas

### Ensaio/Afinação (TODAS participam - 1 ensaio por mês):
- Cleide, Madalena, Meire, Raquel, Marleme, Daniela, Telma, Euziane, Karina, Leila, Amanda, Ana Julia

### Rodízio Oficial (Cultos Noturnos):
- Cleide, Madalena, Meire, Raquel, Marleme, Daniela, Telma, Euziane, Karina

### Meia Hora (Todas as 12 organistas em rodízio):
- Cleide, Madalena, Meire, Raquel, Marleme, Daniela, Telma, Euziane, Karina, Leila, Amanda, Ana Julia
- **Regra:** Quem toca o culto oficial NÃO toca a meia hora no mesmo dia

### Reunião de Jovens:
- Ana Julia, Euziane, Amanda, Daniela, Leila, Carla

## ⏰ Horários dos Cultos

- **Quinta-feira**: 19:30
- **Sábado**: 19:30  
- **Domingo**: 18:30

## 📱 Como Usar o Seletor de Organista

### 🎹 **Ativação das Notificações:**
1. **Clique no botão roxo** "🎹 Selecionar Organista" no header
2. **Escolha seu nome** na lista que aparece
3. **Autorize as notificações** quando o navegador solicitar
4. **Aguarde a confirmação** - você verá uma mensagem de sucesso
5. **O seletor fecha** automaticamente após a seleção

### 📱 **Funciona em:**
- **Android**: Notificações push nativas
- **iOS**: Notificações do sistema (Safari)
- **Desktop**: Notificações do Windows/Mac/Linux
- **Tablet**: Interface responsiva

## 📱 Como Instalar o App

### Android:
1. Acesse o site pelo Chrome
2. Toque no menu (3 pontos)
3. Selecione "Instalar app"

### iOS:
1. Acesse o site pelo Safari
2. Toque no ícone de compartilhar
3. Selecione "Adicionar à Tela Inicial"

### Desktop:
1. Acesse pelo Chrome
2. Clique no ícone de instalação na barra de endereço
3. Confirme a instalação

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura com botão integrado no header
- **CSS3** - Estilização responsiva + animações suaves
- **JavaScript ES6+** - Funcionalidades dinâmicas + notificações
- **PWA** - Service Worker para funcionamento offline
- **Notification API** - Notificações nativas do navegador
- **Netlify** - Hospedagem e deploy

## 📁 Estrutura de Arquivos

```
rodizio-organistas-parque-belem/
├── index.html          # Página principal com botão no header
├── style.css           # Estilos + seletor + responsivo  
├── script.js           # JavaScript + sistema de notificações
├── manifest.json       # Configuração do PWA
├── sw.js               # Service Worker v2.0.0
├── netlify.toml        # Configuração para deploy no Netlify
├── _redirects          # Configuração de redirects
└── README.md           # Esta documentação
```

## 🚀 Deploy

### Netlify (Recomendado)
1. Faça upload dos arquivos para o Netlify
2. O arquivo `netlify.toml` já está configurado
3. O site ficará disponível automaticamente

### Outros Serviços
- **GitHub Pages**: Funciona perfeitamente
- **Vercel**: Compatível
- **Firebase Hosting**: Compatível

## ⚠️ Observações Importantes

### **Restrição da Amanda:**
Amanda deve tocar nos seguintes dias obrigatórios:
- 18/01/2025 (Janeiro)
- 22/03/2025 (Março)
- 24/05/2025 (Maio)
- 26/07/2025 (Julho - fora do período atual)

### **Carla:**
- Toca apenas na Reunião de Jovens
- Não é batizada (ainda)
- Não participa dos cultos noturnos nem da meia hora

### **Ensaio:**
- Acontece 1 vez por mês (primeiro sábado)
- TODAS as 12 organistas participam

## 📞 Suporte

Para dúvidas ou atualizações nas escalas, entre em contato com a coordenação musical da igreja.

---

**Desenvolvido para a Igreja Parque Belém** 🏛️

*Sistema sempre atualizado com a data real do dispositivo + notificações personalizadas para cada organista*

## 🎯 **Como Usar:**

1. **Abra o app** no navegador
2. **Clique no botão roxo** "🎹 Selecionar Organista" no header
3. **Escolha seu nome** na lista
4. **Autorize as notificações** quando solicitado
5. **Receba lembretes** automáticos dos seus compromissos musicais

**Perfeito para organizar o ministério musical da igreja! 🎵**
