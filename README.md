# Hospital SaaS — Sistema de Gestão Hospitalar

Aplicação SaaS (Software as a Service) para gestão de hospitais e clínicas, desenvolvida como
avaliação da disciplina de Desenvolvimento Web. O sistema foi pensado para ser oferecido
comercialmente, por assinatura, a diferentes hospitais e clínicas — cada instalação usa o mesmo
"molde" de aplicação para gerenciar pacientes, corpo clínico, agenda de consultas e internações.

## 1. O problema que o sistema resolve

Hospitais e clínicas frequentemente têm dificuldade para:

- Organizar o cadastro de pacientes e seu histórico clínico;
- Agendar consultas sem gerar conflitos de horário para os médicos;
- Controlar a ocupação de leitos e o fluxo de internações/altas;
- Acompanhar indicadores do dia a dia (quantas consultas, quantos leitos livres, etc.) sem depender
  de planilhas soltas.

O Hospital SaaS centraliza essas informações em um único sistema, com controle de acesso por tipo
de usuário e regras de negócio que evitam erros operacionais comuns (como um médico ser agendado
duas vezes no mesmo horário, ou um leito ocupado ser usado para outra internação).

## 2. Quem utiliza o sistema

| Perfil | O que pode fazer |
|---|---|
| **Administrador** | Acesso completo: pacientes, médicos, consultas, internações e relatórios. |
| **Médico** | Consulta pacientes, gerencia sua agenda de consultas, acompanha internações e relatórios. |
| **Enfermeiro** | Consulta pacientes e acompanha internações/mapa de leitos. |
| **Recepcionista** | Cadastra pacientes, cadastra médicos e agenda consultas. |

O controle de acesso é feito por *route guards* (`authGuard` e `roleGuard`), então cada papel só
enxerga os itens de menu e rotas permitidos.

## 3. Dados armazenados

- **Pacientes**: nome, CPF, data de nascimento, telefone, e-mail, tipo sanguíneo, convênio, alergias.
- **Médicos**: nome, CRM, especialidade, departamento, contato, status (ativo/inativo).
- **Departamentos**: unidades do hospital (Cardiologia, Pediatria, UTI etc.).
- **Consultas**: paciente, médico, data/horário, motivo, status, prontuário do atendimento.
- **Leitos**: código, ala, tipo (Enfermaria/Apartamento/UTI) e status (disponível/ocupado/manutenção).
- **Internações**: paciente, leito, médico responsável, diagnóstico, datas de entrada/saída.

## 4. Regras de negócio implementadas

1. **Conflito de agenda médica** — um médico não pode ter duas consultas agendadas no mesmo dia e
   horário (`ConsultaService.possuiConflito`). Ao tentar agendar, o sistema bloqueia e explica o
   motivo.
2. **Ocupação de leitos** — um paciente só pode ser internado em um leito com status `disponivel`.
   Ao internar, o leito passa automaticamente para `ocupado`; ao dar alta, ele volta para
   `disponivel` (`InternacaoService.internar` / `darAlta`).
3. **Controle de acesso por papel** — cada rota principal (`/medicos`, `/consultas`, `/internacoes`,
   `/relatorios`) é protegida por um guard que verifica o papel do usuário logado.

Essas regras estão cobertas por **testes unitários** (veja a seção 7).

## 5. Funcionalidades por tela

- **Login** — autenticação (mock) com quatro contas de demonstração, uma para cada papel.
- **Dashboard** — indicadores em tempo real: pacientes cadastrados, consultas do dia, internações
  ativas, taxa de ocupação de leitos, além de gráficos de barra de consultas por status e médicos
  por especialidade.
- **Pacientes** — listagem com busca por nome/CPF, cadastro, edição e exclusão (com confirmação).
- **Médicos** — listagem, cadastro, edição e exclusão, vinculados a um departamento.
- **Consultas** — agendamento com validação de conflito de horário, conclusão e cancelamento.
- **Internações e Leitos** — abas para internações ativas (com opção de dar alta) e mapa visual dos
  leitos por ala/status.
- **Relatórios** — taxa de cancelamento de consultas, tempo médio de internação, ranking de
  consultas por médico e ocupação de leitos por tipo.

Todas as telas tratam três estados: **carregando** (spinner), **vazio** (mensagem + call-to-action)
e **com dados** (tabela/cards) — sem depender de dados fixos "cravados" na tela.

## 6. Arquitetura e tecnologias

- **Angular 18** (standalone components, signals, lazy loading de rotas).
- **Angular Material** para toda a interface (toolbar, sidenav, tabelas, diálogos, formulários).
- **Reactive Forms** para validação de formulários.
- **Persistência**: camada de serviços (`CrudBaseService<T>`) que simula uma API REST, mas grava os
  dados no `localStorage` do navegador — suficiente para demonstrar toda a regra de negócio do
  sistema sem depender de um backend hospedado.
- **Responsividade**: `BreakpointObserver` do Angular CDK altera o comportamento do menu lateral
  (fixo em telas grandes, retrátil em celulares).

```
src/app/
  core/
    models/      -> interfaces das entidades (Paciente, Medico, Consulta, Leito, Internacao...)
    services/     -> regras de negócio + persistência (CrudBaseService e serviços específicos)
    guards/       -> authGuard e roleGuard
  layout/
    shell/        -> toolbar + sidenav responsivo
  features/
    auth/login
    dashboard
    pacientes/
    medicos/
    consultas/
    internacoes/
    relatorios/
  shared/
    components/   -> empty-state, loading-spinner, confirm-dialog, page-header
```

## 7. Testes

Testes unitários (Jasmine/Karma) cobrindo as regras de negócio mais importantes:

- `auth.service.spec.ts` — login válido/inválido, permissões por papel, logout.
- `consulta.service.spec.ts` — agendamento sem conflito, bloqueio de conflito de horário,
  liberação de horário após cancelamento, conclusão de consulta.
- `internacao.service.spec.ts` — internação em leito disponível, bloqueio de internação em leito
  ocupado, liberação do leito ao dar alta.

Para rodar os testes localmente (necessário Chrome/Chromium instalado):

```bash
npm install
npm test
```

## 8. Como rodar o projeto localmente

```bash
npm install
npm start          # http://localhost:4200
```

Contas de demonstração (senha para todas: `123456`):

| Papel | E-mail |
|---|---|
| Administrador | admin@hospital.com |
| Médico | medico@hospital.com |
| Enfermeiro | enfermeiro@hospital.com |
| Recepcionista | recepcao@hospital.com |

## 9. Build de produção

```bash
npm run build -- --configuration production
```

Os arquivos finais ficam em `dist/hospital-saas/browser`.

## 10. Deploy no Netlify

O repositório já inclui um `netlify.toml` configurado:

```toml
[build]
  command = "npm run build -- --configuration production"
  publish = "dist/hospital-saas/browser"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Passos recomendados:

1. Suba o projeto para um repositório no GitHub.
2. No Netlify, escolha **"Import from Git"** e conecte o repositório.
3. O Netlify detecta automaticamente o `netlify.toml` (comando de build e pasta de publicação já
   configurados).
4. Publique — o Netlify cuidará do build e hospedagem automaticamente a cada novo commit.

## 11. Limitações conhecidas / próximos passos

- A persistência atual é local ao navegador (`localStorage`), simulando uma API. Em uma evolução
  real, o `CrudBaseService` seria trocado por chamadas HTTP a um backend (Node/NestJS, Firebase,
  Supabase etc.) sem alterar os componentes que o consomem.
- A autenticação é simulada (sem hashing de senha nem tokens JWT), adequada para fins didáticos.
- Não há suporte a múltiplos hospitais (multi-tenant) na mesma instância — cada deploy representa
  uma instalação de um cliente.
