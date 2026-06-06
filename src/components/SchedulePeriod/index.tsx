import type { Appointment } from "../../types/appointment";
import { ScheduleCard } from "../ScheduleCard";

interface SchedulePeriodProps {
  period: string;
  appointments: Appointment[];
  onDelete: (id: string) => void;
}

export function SchedulePeriod({
  period,
  appointments,
  onDelete,
}: SchedulePeriodProps) {
  return (
    <section>
      {/* Título do período com linha decorativa */}
      <div className="flex items-center gap-3 mb-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          {period}
        </h3>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      {appointments.length === 0 ? (
        <p className="text-sm text-zinc-500 italic">
          Você ainda não tem agendamentos cadastrados nesse período.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <ScheduleCard appointment={appointment} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
