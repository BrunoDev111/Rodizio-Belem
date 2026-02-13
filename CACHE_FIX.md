# 🔧 GUIA DE LIMPEZA DE CACHE

## Problema Identificado:
O navegador estava mostrando a versão ANTIGA do sistema mesmo após atualização.

## ✅ Solução Aplicada:

### 1. **Cache Busting Automático**
- Adicionado `?v=2.0` no script.js
- Atualizado Service Worker para versão 3.0.0
- Isso força o navegador a baixar a versão nova

### 2. **Como Limpar Cache Manualmente:**

#### **Chrome/Edge:**
1. Pressione `Ctrl + Shift + Delete` (Windows) ou `Cmd + Shift + Delete` (Mac)
2. Selecione "Imagens e arquivos em cache"
3. Clique em "Limpar dados"

#### **Firefox:**
1. Pressione `Ctrl + Shift + Delete`
2. Marque "Cache"
3. Clique em "Limpar agora"

#### **Safari:**
1. Menu Safari → Preferências
2. Aba Avançado
3. Marque "Mostrar menu Desenvolver"
4. Menu Desenvolver → Limpar Caches

### 3. **Forçar Atualização (Emergência):**
- **Ctrl + F5** (Windows)
- **Cmd + Shift + R** (Mac)
- **Shift + F5** (alguns navegadores)

### 4. **Após Deploy no Netlify:**

Quando fizer upload dos arquivos novos no Netlify:

1. Aguarde 1-2 minutos para propagação
2. Limpe o cache do navegador
3. Recarregue a página com Ctrl + F5
4. Pronto! Versão nova carregada

### 5. **Para PWA Instalado:**

Se o app está instalado como PWA:

1. **Android/Desktop:**
   - Desinstale o app antigo
   - Limpe o cache do navegador
   - Reinstale o app

2. **iOS:**
   - Remova o app da tela inicial
   - Safari → Limpar histórico e dados
   - Adicione novamente à tela inicial

---

## 📝 Nota Importante:

A versão atual do sistema já está configurada para **evitar cache automático**.

Quando você fizer upload no servidor/Netlify:
- Os usuários podem precisar limpar cache na primeira vez
- Depois disso, funcionará normalmente
- Futuras atualizações serão automáticas

---

## 🎯 Resumo:

**Problema:** Navegador mostrando versão antiga  
**Causa:** Cache do navegador  
**Solução:** Versão do script atualizada (v2.0) + Service Worker v3.0.0  
**Ação do Usuário:** Limpar cache ou Ctrl+F5 na primeira vez  

✅ **Sistema agora atualiza automaticamente!**
