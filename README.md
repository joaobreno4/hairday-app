# HairDay — Agendamentos

Aplicação de gerenciamento de agendamentos para barbearia, desenvolvida como primeiro desafio da **Formação React 2025** da [Rocketseat](https://rocketseat.com.br/).

---

## Tecnologias

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)

---

## Funcionalidades

- ✅ Listagem de agendamentos separados por período (Manhã, Tarde e Noite)
- ✅ Adição de novos agendamentos via formulário na sidebar
- ✅ Exclusão de agendamentos com botão de lixeira
- ✅ Estado vazio por período quando não há agendamentos cadastrados
- ✅ Tema escuro com identidade visual elegante

---

## Estrutura do Projeto

```
src/
├── components/
│   ├── Sidebar/          # Formulário de criação de agendamentos
│   ├── ScheduleList/     # Container principal da listagem
│   ├── SchedulePeriod/   # Seção de cada período do dia
│   └── ScheduleCard/     # Card individual de agendamento
├── data/
│   └── mockAppointments.ts   # Dados iniciais simulados
├── types/
│   └── appointment.ts        # Interface TypeScript do agendamento
├── utils/
│   └── filterByPeriod.ts     # Lógica pura de filtragem por horário
└── App.tsx
```

---

## Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/joaobreno4/hairday-app.git

# Acesse a pasta
cd hairday-app

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse em: [http://localhost:5173](http://localhost:5173)

---

## Regras de Negócio

| Período | Horário        |
|---------|----------------|
| Manhã   | 09:00 às 12:00 |
| Tarde   | 13:00 às 18:00 |
| Noite   | 19:00 às 21:00 |

---

## Licença

Este projeto foi desenvolvido para fins educacionais.

Criado por João Breno
