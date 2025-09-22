# Plataforma Manus - IA Integrada

Uma plataforma completa de desenvolvimento web com IA integrada, similar ao Manus original. Esta plataforma permite criar websites, aplicações e projetos complexos através de comandos de voz e chat com inteligência artificial.

## 🚀 Funcionalidades

### IA Integrada
- **Chat com GPT-4**: Conversação natural em português brasileiro
- **Reconhecimento de Voz**: Comandos por voz em tempo real
- **Geração de Código**: Criação automática de HTML, CSS e JavaScript
- **Preview em Tempo Real**: Visualização instantânea do código gerado

### Gerador de Projetos
- **Templates Profissionais**: Landing pages, e-commerce, portfólios, dashboards
- **Configuração Personalizada**: Nome, descrição e funcionalidades específicas
- **Múltiplos Tipos**: Websites, aplicações web, jogos, blogs
- **Templates Rápidos**: Configurações pré-definidas para agilizar o desenvolvimento

### Interface Moderna
- **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- **Tema Escuro**: Interface elegante com gradientes roxos
- **Animações Suaves**: Micro-interações e transições fluidas
- **Componentes Reutilizáveis**: Construído com React e shadcn/ui

## 🛠️ Tecnologias

- **Frontend**: React 18, Vite, Tailwind CSS
- **Componentes**: shadcn/ui, Lucide Icons
- **IA**: OpenAI GPT-4 API
- **Reconhecimento de Voz**: Web Speech API
- **Deploy**: GitHub Pages, GitHub Actions

## 📦 Instalação

1. **Clone o repositório**:
```bash
git clone https://github.com/SEU_USERNAME/manus_platform.git
cd manus_platform/frontend
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Configure sua chave da API OpenAI**:
   - Acesse a plataforma
   - Clique em "Configurações"
   - Cole sua chave da API OpenAI (sk-...)

4. **Execute em desenvolvimento**:
```bash
npm run dev
```

5. **Build para produção**:
```bash
npm run build
```

## 🎯 Como Usar

### 1. Configuração Inicial
- Abra a plataforma no navegador
- Clique no botão "Configurações" no canto superior direito
- Insira sua chave da API OpenAI no campo indicado
- A chave é armazenada localmente no seu navegador

### 2. Chat com IA
- Digite suas mensagens no campo de texto
- Use o botão de microfone para comandos de voz
- A IA responde em português e gera código quando solicitado
- O código gerado aparece automaticamente na aba "Código"

### 3. Gerador de Projetos
- Clique na aba "Gerador" no painel lateral
- Escolha o tipo de projeto (Website, Landing Page, E-commerce, etc.)
- Preencha o nome, template e descrição
- Adicione funcionalidades específicas
- Clique em "Gerar Projeto Completo"

### 4. Preview e Download
- Use a aba "Preview" para visualizar o código em tempo real
- Copie o código ou faça download dos arquivos
- O preview funciona com HTML, CSS e JavaScript

### 5. Comandos de Voz
- Clique no ícone do microfone para ativar
- Fale naturalmente em português
- O reconhecimento funciona com sotaques regionais
- Comandos são convertidos automaticamente em texto

## 🎨 Exemplos de Uso

### Criação Rápida de Website
```
"Crie um website moderno para uma empresa de tecnologia com seção hero, sobre nós, serviços e contato"
```

### Landing Page SaaS
```
"Preciso de uma landing page para meu produto SaaS com pricing table, testimonials e FAQ"
```

### Dashboard Analytics
```
"Desenvolva um dashboard com gráficos, métricas e tabelas para análise de dados"
```

## 🔧 Personalização

### Adicionando Novos Templates
Edite o arquivo `src/components/ProjectGenerator.jsx` para adicionar novos templates:

```javascript
const templates = {
  novoTipo: [
    { id: 'template1', name: 'Nome', description: 'Descrição' }
  ]
}
```

### Modificando Estilos
Os estilos estão em `src/App.css` usando Tailwind CSS. Personalize cores, gradientes e animações conforme necessário.

## 🚀 Deploy

### GitHub Pages (Automático)
1. Faça push para a branch `main`
2. O GitHub Actions fará o deploy automaticamente
3. Acesse em: `https://SEU_USERNAME.github.io/manus_platform`

### Deploy Manual
```bash
npm run build
# Upload da pasta dist/ para seu servidor
```

## 🔒 Segurança

- **Chaves API**: Armazenadas apenas no localStorage do navegador
- **Sem Backend**: Comunicação direta com OpenAI (HTTPS)
- **Código Aberto**: Totalmente auditável e transparente

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

- **Issues**: Reporte bugs e solicite features no GitHub
- **Discussões**: Use as GitHub Discussions para dúvidas
- **Wiki**: Documentação adicional na Wiki do projeto

## 🎉 Créditos

Desenvolvido com ❤️ usando tecnologias modernas e inspirado na plataforma Manus original.

---

**⚡ Pronto para criar projetos incríveis com IA? Clone e comece agora!**
