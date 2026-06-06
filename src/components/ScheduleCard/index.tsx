import type { Appointment } from "../../types/appointment";

interface ScheduleCardProps {
  appointment: Appointment;
  onDelete: (id: string) => void;
}

export function ScheduleCard({ appointment, onDelete }: ScheduleCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-zinc-800 border border-zinc-700 px-5 py-4 transition hover:border-zinc-600 hover:bg-zinc-700/60 group">
      {/* Horário destacado */}
      <span className="text-lg font-bold text-amber-400 tabular-nums w-14 shrink-0">
        {appointment.time}
      </span>

      {/* Divisor vertical */}
      <div className="w-px h-8 bg-zinc-700 shrink-0" />

      {/* Nome do cliente */}
      <span className="flex-1 text-sm font-medium text-zinc-100 truncate">
        {appointment.clientName}
      </span>

      {/* Botão de exclusão */}
      <button
        type="button"
        aria-label={`Remover agendamento de ${appointment.clientName}`}
        onClick={() => onDelete(appointment.id)}
        className="shrink-0 p-1.5 rounded-lg text-zinc-500 transition hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
      </button>
    </div>
  );
}
