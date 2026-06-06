import type { Appointment } from "../../types/appointment";
import { filterByPeriod } from "../../utils/filterByPeriod";
import { SchedulePeriod } from "../SchedulePeriod";

interface ScheduleListProps {
  appointments: Appointment[];
  onDelete: (id: string) => void;
}

const PERIODS = [
  { label: "Manhã", start: "09:00", end: "12:00" },
  { label: "Tarde", start: "13:00", end: "18:00" },
  { label: "Noite", start: "19:00", end: "21:00" },
] as const;

export function ScheduleList({ appointments, onDelete }: ScheduleListProps) {
  return (
    <main className="flex-1 overflow-y-auto px-10 py-8">
      {/* Header */}
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-zinc-100">Agendamentos</h2>
        <p className="text-sm text-zinc-500 mt-1">
          {new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </header>

      {/* Períodos */}
      <div className="flex flex-col gap-10">
        {PERIODS.map(({ label, start, end }) => (
          <SchedulePeriod
            key={label}
            period={label}
            appointments={filterByPeriod(appointments, start, end)}
            onDelete={onDelete}
          />
        ))}
      </div>
    </main>
  );
}
