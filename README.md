# 🍕 Pizzaria Bella Napoli - Sistema de Pedidos Online

Site profissional e moderno de pizzaria com sistema completo de pedidos online. Desenvolvido com foco em mobile-first e experiência do usuário.

## ✨ Características

### 🎨 Design
- **Mobile First** - Totalmente otimizado para dispositivos móveis
- **Clean & Moderno** - Interface minimalista e sofisticada
- **Responsivo** - Adaptável para tablets e desktops
- **Animações Suaves** - Transições e efeitos profissionais

### 🛒 Funcionalidades do Sistema

#### Carrinho de Compras
- ✅ Adicionar e remover produtos
- ✅ Atualizar quantidade (+/-)
- ✅ Cálculo automático de subtotal e total
- ✅ Taxa de entrega fixa (R$ 5,00)
- ✅ Contador de itens no header
- ✅ Modal lateral elegante

#### Formulário de Checkout
- 📋 Dados pessoais (nome, telefone)
- 📍 Endereço completo (CEP, rua, número, bairro, cidade, complemento)
- 💳 Formas de pagamento:
  - 💵 Dinheiro (com campo de troco)
  - 💳 Cartão (simulado)
  - 📱 PIX (simulado)
- ✅ Validação de campos obrigatórios
- ✅ Máscaras de input (telefone, CEP)

#### Sistema de Pedidos
- 📦 Geração automática de número de pedido (#1001, #1002...)
- 💾 Salvamento no LocalStorage
- ✅ Modal de confirmação de sucesso
- 📱 Geração de mensagem para WhatsApp
- 🔄 Persistência de dados entre sessões

#### Extras
- 🥤 Popup sugestivo de bebidas ao adicionar pizza
- 🔔 Notificações visuais de ações
- 🎯 Navegação suave entre seções
- 💾 LocalStorage para persistência de dados
- 🚀 Performance otimizada

## 📁 Arquivos

```
Pizzaria_p/
│
├── index_new.html       # HTML principal com todas as seções e modais
├── styles_new.css       # CSS completo com animações e responsividade
└── script_new.js        # JavaScript com todas as funcionalidades
```

## 🚀 Como Usar

1. **Abrir o Site**
   - Abra o arquivo `index_new.html` no navegador
   - Ou use uma extensão como Live Server no VS Code

2. **Navegar pelo Site**
   - Explore o cardápio de pizzas e bebidas
   - Use o menu mobile (ícone hambúrguer) em telas pequenas

3. **Fazer um Pedido**
   - Clique em "Adicionar" nos produtos desejados
   - Veja o carrinho se atualizando no header
   - Clique no ícone do carrinho 🛒 para ver os itens
   - Clique em "Finalizar Pedido"
   - Preencha seus dados
   - Escolha a forma de pagamento
   - Confirme o pedido
   - Envie pelo WhatsApp (opcional)

## 🎯 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Design moderno com Flexbox e Grid
- **JavaScript (Vanilla)** - Funcionalidades e interatividade
- **LocalStorage API** - Persistência de dados
- **Google Fonts** - Tipografia Poppins
- **WhatsApp API** - Integração para envio de pedidos

## 💡 Funcionalidades Técnicas

### LocalStorage
```javascript
// Dados salvos automaticamente:
- carrinho: Array com produtos
- dadosCliente: Objeto com informações do cliente
- ultimoPedido: Objeto com detalhes do último pedido
- numeroPedido: Contador de pedidos
```

### Estrutura do Carrinho
```javascript
{
  nome: "Margherita",
  preco: 39.90,
  quantidade: 2,
  tipo: "pizza"
}
```

### Fluxo do Pedido
1. Cliente adiciona produtos ao carrinho
2. Carrinho salvo no LocalStorage
3. Cliente preenche formulário de checkout
4. Pedido finalizado e salvo
5. Número do pedido gerado automaticamente
6. Mensagem formatada para WhatsApp
7. Carrinho limpo para novo pedido

## 🎨 Paleta de Cores

```css
--primary-red: #C62828    /* Botões principais */
--primary-green: #1B5E20  /* Preços e confirmação */
--bg-light: #FAFAFA       /* Fundo claro */
--bg-cream: #F5F5F0       /* Fundo alternativo */
--text-dark: #212121      /* Texto principal */
--text-gray: #616161      /* Texto secundário */
```

## 📱 Responsividade

### Mobile (< 768px)
- Layout em coluna única
- Menu hambúrguer
- Botões grandes e touch-friendly
- Modal de carrinho em tela cheia

### Tablet (768px - 1024px)
- Grid de 2 colunas para produtos
- Menu horizontal visível
- Layout otimizado

### Desktop (> 1024px)
- Grid de até 4 colunas
- Todas as funcionalidades expostas
- Hover effects

## ⚠️ Observações Importantes

### ⚡ Site de Demonstração
Este é um **site de portfólio/demonstração**. Não possui:
- ❌ Banco de dados real
- ❌ Backend/servidor
- ❌ Integração real com gateway de pagamento
- ❌ Sistema de autenticação
- ❌ API de CEP real

### ✅ O que funciona
- ✅ Todo o front-end
- ✅ Carrinho completo
- ✅ Formulários com validação
- ✅ Salvamento local (LocalStorage)
- ✅ Geração de mensagem para WhatsApp
- ✅ Simulação completa do fluxo de pedido

## 🔧 Personalização

### Alterar Número de Telefone
```javascript
// No script_new.js e index_new.html, procure por:
5511999999999
// E substitua pelo seu número
```

### Alterar Taxa de Entrega
```javascript
// No script_new.js:
const TAXA_ENTREGA = 5.00; // Altere o valor aqui
```

### Adicionar Novos Produtos
```html
<!-- No index_new.html, copie e modifique um card existente -->
<div class="pizza-card">
    <div class="pizza-image">
        <img src="URL_DA_IMAGEM" alt="Nome da Pizza">
    </div>
    <div class="pizza-info">
        <h3 class="pizza-name">🍕 Nome da Pizza</h3>
        <p class="pizza-description">Descrição aqui.</p>
        <div class="pizza-footer">
            <span class="pizza-price">R$ XX,XX</span>
            <button class="btn-add-cart" onclick="addToCart('Nome', XX.XX, 'pizza')">Adicionar</button>
        </div>
    </div>
</div>
```

## 🐛 Debug

### Console Commands
```javascript
logCart()  // Ver estado atual do carrinho
```

### Limpar Dados
```javascript
localStorage.clear()  // Limpar todos os dados salvos
```

## 📄 Licença

Este é um projeto de demonstração para portfólio.

## 👨‍💻 Desenvolvido com ❤️

Site desenvolvido para demonstrar habilidades em:
- Design responsivo
- UX/UI moderno
- JavaScript vanilla
- Gerenciamento de estado
- LocalStorage API
- Integração com APIs externas

---

**🍕 Bella Napoli - A melhor pizza da cidade!**
