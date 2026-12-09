# SignaCraft

> Gere assinaturas de e-mail profissionais e copie o HTML pronto para usar — com visualização em tempo real e marcação compatível com clientes de e-mail tradicionais.

![HTML5](https://img.shields.io/badge/HTML5-sem%C3%A2ntico-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-responsivo-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=222) ![Acessibilidade](https://img.shields.io/badge/Acessibilidade-ARIA%20e%20teclado-087F82)

**SignaCraft** é uma aplicação front-end leve que transforma dados de contato em uma assinatura de e-mail personalizada. O resultado é apresentado como prévia e como código HTML com estilos inline, pronto para copiar.

> **Demo:** [Adicionar link da versão publicada]

## Índice

- [Visão geral](#visão-geral)
- [Demonstração](#demonstração)
- [Funcionalidades](#funcionalidades)
- [Diferenciais técnicos](#diferenciais-técnicos)
- [Tecnologias](#tecnologias)
- [Executar localmente](#executar-localmente)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Autor](#autor)

## Visão geral

Clientes de e-mail variam bastante no suporte a CSS moderno. O SignaCraft gera a assinatura usando uma estrutura baseada em tabela e estilos aplicados diretamente nos elementos, uma abordagem amplamente usada para melhorar a consistência de renderização em Gmail, Outlook e Apple Mail.

A interface mantém os dados preenchidos sincronizados com a prévia visual e com o trecho de HTML exportável. A aplicação roda no navegador, sem dependências de frameworks ou etapa de build.

## Demonstração

![Demonstração do SignaCraft](/assets/screenshot-do-projeto.png)

## Funcionalidades

- Preenchimento de nome, cargo, empresa, foto, telefone, e-mail e links profissionais.
- Prévia da assinatura atualizada conforme os dados são digitados.
- Geração do HTML da assinatura com tabela e estilos inline.
- Cópia do código para a área de transferência com retorno visual e mensagem acessível.
- Tratamento de campos opcionais e valores de fallback para nome, cargo e foto.
- Interface responsiva para telas grandes e pequenas.

## Diferenciais técnicos

### HTML adequado ao contexto de e-mail

O HTML exportado usa `<table>`, `<tr>` e `<td>` para estruturar a assinatura. Embora Grid e Flexbox sejam úteis na interface web, o suporte inconsistente dos motores de e-mail torna tabelas uma escolha pragmática para o conteúdo que será colado no cliente de e-mail. Os estilos da assinatura são escritos inline para reduzir a dependência de folhas externas, que podem ser removidas ou ignoradas.

### Estado e renderização

A função `updateAppView()` reúne os dados do formulário, prepara os valores e atualiza os dois destinos da interface: a prévia recebe a marcação via `innerHTML`, enquanto o bloco de código recebe o HTML como texto via `textContent`. Assim, a visualização e a exportação refletem o mesmo template.

### APIs nativas e eventos

- **Event delegation:** um único listener de `input` no formulário acompanha as mudanças dos campos.
- **FormData API:** `FormData` e `Object.fromEntries()` convertem os valores do formulário em um objeto simples.
- **Clipboard API:** `navigator.clipboard.writeText()` é chamado com `async/await` e tratamento de falhas usando `try...catch`.
- **Opcionais e fallbacks:** valores são aparados com `.trim()`; campos não preenchidos são omitidos e nome, cargo e foto recebem valores padrão.

### Acessibilidade e experiência

O formulário usa rótulos associados aos campos, agrupamentos com `<fieldset>` e `<legend>`, e tipos de entrada adequados para telefone, e-mail e URL. A área de código usa `<pre><code>`. O feedback de cópia é exposto com `role="status"` e `aria-live="polite"`, e o CSS inclui foco visível, layout adaptável e suporte à preferência por movimento reduzido.

> **Nota de segurança para evolução:** os valores são aparados, mas não há escape ou validação de URL por esquema antes de interpolá-los no HTML da prévia/exportação. Para uso com dados não confiáveis, implemente codificação contextual e permita apenas esquemas esperados (por exemplo, `https:`, `mailto:` e `tel:`).

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura semântica do formulário, prévia e saída de código |
| CSS3 | Layout responsivo, estados de foco e preferência por movimento reduzido |
| JavaScript ES6+ | Estado da interface, template e interações |
| FormData / Object.fromEntries | Leitura dos dados do formulário |
| Clipboard API | Cópia do HTML gerado |
| ARIA | Anúncio de feedback para tecnologias assistivas |

## Executar localmente

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd signacraft
   ```

2. Abra `index.html` no navegador ou sirva a pasta com uma extensão como **Live Server** no VS Code.

A cópia pela Clipboard API costuma exigir contexto seguro: use `localhost` (como pelo Live Server) ou uma página servida por HTTPS.

## Estrutura do projeto

```text
signacraft/
├── index.html   # Formulário, áreas de prévia e código
├── style.css    # Estilos da interface responsiva
└── script.js    # Geração, renderização e cópia da assinatura
```

## Autor

**[Arthur Morais Bispo]**

- [LinkedIn](https://www.linkedin.com/in/seu-perfil/)
- [GitHub](https://github.com/seu-usuario)
- [Portfólio](https://seu-portfolio.com)

  **Não fique clonando repositório, a não ser que queira**
   | Clique no link abaixo para ver o projeto online.
- [Online](https://assinatura-email-html-fiik.vercel.app/)

<!-- Atualize os links acima e o link da demo antes de publicar o README. -->
