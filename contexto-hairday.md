# Contexto do Projeto: HairDay (Agendamentos)

## Perfil do Desenvolvedor
- **Foco:** Clean Code, tipagem estrita com TypeScript, componentização semântica e boas práticas de gerenciamento de estado no React (imutabilidade).
- **Abordagem:** Prefere explicações diretas, código modular, focado em infraestrutura e arquitetura limpa antes do design visual pesado.

## Escopo da Aplicação
Uma aplicação SPA (Single Page Application) em React para gerenciamento de agendamentos de uma barbearia/salão, dividida por períodos do dia.

## Requisitos Técnicos & Arquitetura
- **Stack:** React 19, Vite, TypeScript.
- **Estilização:** CSS Modules ou Tailwind CSS (focado na fidelidade ao layout do Figma).
- **Componentes Obrigatórios:**
  - `Sidebar` / `Formulário`: Inputs de Data, Horário (filtrado por períodos válidos) e Nome do Cliente.
  - `ScheduleList`: Container que agrupa e renderiza os agendamentos por período.
  - `SchedulePeriod`: Subcomponente para os períodos (Manhã, Tarde, Noite). Mostra estado vazio se não houver agendamentos.
  - `ScheduleCard`: Card individual com botão de exclusão (ícone de lixeira).

## Regras de Negócio e Dados
- **Modelo do Agendamento (Interface TS):**
  ```typescript
  interface Appointment {
    id: string;
    clientName: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:mm
  }
