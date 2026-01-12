# Desafio useState 🎯

Uma aplicação React interativa desenvolvida como desafio de treinamento para praticar o uso do hook `useState`. Este projeto combina dois painéis funcionais que demonstram conceitos fundamentais de gerenciamento de estado em React.

## 📋 Funcionalidades

### Painel Contador

- **Aumentar**: Incrementa o contador de forma dinâmica (suporta incremento customizável)
- **Dobrar**: Multiplica o valor atual por 2
- **Diminuir**: Decrementa o contador (desabilitado quando valor é 0)
- **Diminuir Seguro**: Decrementa com validação para não permitir valores negativos
- **Zerar**: Reseta o contador para 0
- **Incremento Customizável**: Define em quanto o contador deve aumentar a cada clique

### Painel Mensagem

- **Caixa de entrada de texto**: Permite digitar mensagens livremente
- **Inverter Mensagem**: Reverte a ordem dos caracteres usando método split/reverse/join
- **Inverter Loop**: Inverte a mensagem usando um loop for tradicional
- **Visualização em tempo real**: Exibe a mensagem atual após cada operação

## 🛠️ Stack de Tecnologia

- **React 19.2.0**: Framework JavaScript para construção de interfaces
- **Vite 7.2.4**: Build tool e dev server ultrarrápido
- **ESLint**: Ferramenta de linting para manter a qualidade do código
- **JavaScript ES6+**: Recurso de linguagem modernos

## 🚀 Como Usar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Inicia o servidor de desenvolvimento com HMR (Hot Module Replacement).

### Build para Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

### Verificar Qualidade do Código

```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
src/
├── App.jsx                 # Componente principal com lógica de estado
├── main.jsx               # Ponto de entrada da aplicação
└── components/
    ├── PainelContador.jsx # Componente do contador
    ├── PainelMensagem.jsx # Componente de mensagem
    ├── Button.jsx         # Componente reutilizável de botão
    └── CampoInput.jsx     # Componente reutilizável de entrada
```

## 💡 Conceitos Aprendidos

Este projeto foi desenvolvido para praticar:

- ✅ Hook `useState` para gerenciar estado de componentes
- ✅ Passagem de props entre componentes
- ✅ Manipulação de strings em JavaScript
- ✅ Conditional rendering e disabled states
- ✅ Componentização e reutilização de código
- ✅ Event handling (onClick, onChange)

## 📝 Notas de Desenvolvimento

O projeto utiliza componentes funcionais com hooks, seguindo as melhores práticas modernas de React. Todos os estados são gerenciados no componente `App` e distribuídos para componentes filhos através de props.

---

**Desenvolvido como parte do treinamento Full Stack** 🎓
# UseState
