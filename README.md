# Askléa Odontologia | Site institucional de clínica odontológica

Site institucional de uma clínica odontológica fictícia, feito para demonstrar como seria a presença digital de uma clínica: tratamentos, equipe, depoimentos e contato, com o agendamento direto pelo WhatsApp.

**Veja o site no ar:** [asklea.little8.com.br](https://asklea.little8.com.br)

<p align="center">
  <img src="docs/preview-desktop.jpg" alt="Página inicial da Askléa Odontologia no computador" width="72%" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/preview-mobile.jpg" alt="Página inicial da Askléa Odontologia no celular" width="20.8%" />
</p>

---

## Sobre o projeto

A Askléa Odontologia é o site institucional de uma clínica odontológica fictícia. Ele foi feito a partir de um projeto anterior meu, que não cheguei a publicar, e passou por melhorias para ser repaginado sem quebrar a estrutura que já existia.

A primeira versão foi marcada por desafios e aprendizagem. O que parecia estar 100% pronto mostrou, ao ser refeito, que sempre pode ser melhorado: não existe versão definitiva. O que parecia simples (era só trocar algumas informações, acrescentar outras poucas, mudar a paleta de cores) foi exatamente o oposto. O resultado compensou todas as etapas e obstáculos durante o desenvolvimento, e o site ficou muito melhor que o anterior.

Fiz tudo por etapas, um commit por propósito, e o site funcionava a cada commit.

---

## O que mudou nesta versão

- **Identidade nova:** paleta em petróleo e dourado, logotipo tipográfico com o "é" dourado (escolhido entre três conceitos) e as fontes Cormorant Garamond e Montserrat.
- **Fotos novas:** escolhi imagens de bancos gratuitos, sem usar imagens geradas por IA.
- **Dados fictícios:** troquei todas as informações da versão anterior (clínica, equipe, registros profissionais, endereço e depoimentos) e fiz buscas de limpeza no código antes do primeiro commit.
- **Imagens organizadas:** pastas por uso (logo, clínica, equipe, tratamentos e página inicial), em formatos leves.
- **Aviso de demonstração** no rodapé de todas as páginas.
- **Publicação** em domínio próprio, com HTTPS, e medição com o Lighthouse.

---

## O que o site tem

### Páginas
- **Início**, **A Clínica**, **Tratamentos**, **Equipe**, **Depoimentos** e **Contato**.
- **Política de Privacidade** e página de erro **404** personalizada.

### Experiência de uso
- Layout responsivo, com menu próprio para celular.
- Botão de **Agendar avaliação** que leva ao WhatsApp, e botão flutuante em todas as páginas.
- Indicador de horário na página inicial ("Aberto agora" ou "Fechado"), calculado no navegador.
- Mapa embutido na página de contato.

### Imagens
- Fotos em WebP, com JPG de reserva, e em mais de um tamanho para cada tela.
- Largura e altura declaradas no HTML, para a página não "pular" enquanto carrega.

### Busca e compartilhamento
- Descrição de cada página e prévia com imagem ao compartilhar o link.
- Dados estruturados (JSON-LD) da clínica.
- Mapa do site e `robots.txt`.
- Publicação em domínio próprio, com HTTPS.
- O site está marcado com `noindex`, para o Google não listar uma clínica fictícia nos resultados de busca.

### Privacidade
- Página de Política de Privacidade e botão de preferências de cookies no rodapé.

---

## Resultados

Medições com o Lighthouse, ferramenta do Google que avalia a qualidade de sites, na versão para celular, com o site publicado.

| Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|
| 97 | 100 | 100 | 69 |

| Indicador | Resultado |
|---|---|
| Maior elemento visível carregado (LCP) | 2,5 s |
| Tempo de bloqueio total (TBT) | 80 ms |
| Mudança de layout acumulada (CLS) | 0 |
| Speed Index | 1,2 s |

O Lighthouse simula um celular com conexão 4G lenta, por isso os tempos são mais altos que no computador.

A nota de SEO é 69 por um único motivo: o item "Página bloqueada para indexação". Isso é proposital, porque o site é uma demonstração e usa `noindex`. Todos os outros itens de SEO passaram.

---

## O que eu aprendi

- **Buscar e substituir é poderoso, mas exige conferência.** Um ponto esquecido na busca virou `logowebp` em oito páginas. Passei a contar os resultados antes e depois e a olhar a página.
- **Quando a busca não acha, o texto pode estar escrito de outro jeito.** Eu procurava o nome novo de uma foto, mas o código ainda tinha o nome antigo. Aprendi a olhar o código antes de assumir como ele está.
- **Contar os resultados mostra o que escapou.** Uma troca deu 7 em vez de 8, porque uma página tinha o texto quebrado de outro jeito.
- **Testar no celular faz parte do trabalho.** O aviso do rodapé só ficou torto na tela estreita.
- **Nota baixa nem sempre é defeito.** O SEO ficou em 69 por causa do `noindex`, que é proposital.
- **Limpar os dados reais vem antes do primeiro commit**, porque o histórico do Git guarda tudo.

---

## Estrutura

```
projeto-odonto-asklea/
├── assets/
│   ├── fonts/     → fontes hospedadas no próprio site
│   └── img/       → imagens, em subpastas por uso
│       ├── clinica/
│       ├── equipe/
│       ├── home/
│       ├── logo/
│       └── tratamentos/
├── css/
│   └── styles.css → estilos
├── docs/          → imagem deste README
├── js/
│   └── main.js    → interações do site
├── index.html     → página inicial
├── a-clinica.html
├── tratamentos.html
├── equipe.html
├── depoimentos.html
├── contato.html
├── privacidade.html
├── 404.html       → página de erro
├── robots.txt     → instruções para os buscadores
├── sitemap.xml    → mapa do site
└── CNAME          → domínio próprio no GitHub Pages
```

---

## Tecnologias

- **HTML, CSS e JavaScript puros**, sem frameworks
- **CSS Flexbox e Grid** para o layout responsivo
- **Fontes** Cormorant Garamond e Montserrat, hospedadas no próprio site
- **Ícones em SVG**
- **Git e GitHub** para o controle de versões
- **GitHub Pages** para a publicação, com domínio próprio
- **Chrome DevTools e Lighthouse** para testar e medir
- **Prettier** para padronizar a formatação do código

---

## Créditos

- **Fotos:** [Pexels](https://www.pexels.com), com licença de uso gratuito. Autores: Arvind Philomin, Doruq Pasha, Ivan Babydov, Pavel Danilyuk, Jonathan Borba, MM Dental, Tran Nhu Tuan, Tessy Agbonome e Hieu Lê.
- **Fontes:** [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) e [Montserrat](https://fonts.google.com/specimen/Montserrat), licença SIL Open Font License.
- **Logotipo:** criado para este projeto.

> A Askléa Odontologia é uma clínica fictícia: nome, profissionais, registros, endereço e depoimentos foram criados para demonstração. O telefone e os botões de WhatsApp levam ao contato da Little8.

---

Feito por **Girleide Alves** · [Little8](https://www.instagram.com/little8.works/)
