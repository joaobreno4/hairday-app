import { useState, type FormEvent } from "react";
import type { Appointment } from "../../types/appointment";

interface SidebarProps {
  onAddAppointment: (data: Omit<Appointment, "id">) => void;
}

export function Sidebar({ onAddAppointment }: SidebarProps) {
  const [clientName, setClientName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!clientName.trim() || !date || !time) return;

    onAddAppointment({ clientName: clientName.trim(), date, time });

    setClientName("");
    setDate("");
    setTime("");
  }

  return (
    <aside className="flex flex-col w-80 min-h-screen bg-zinc-900 border-r border-zinc-800 p-8 shrink-0">
      {/* Logo / Título */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Hair<span className="text-amber-400">Day</span>
        </h1>
        <p className="text-sm text-zinc-500 mt-1">Gestão de agendamentos</p>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="clientName"
            className="text-xs font-semibold uppercase tracking-widest text-zinc-400"
          >
            Nome do cliente
          </label>
          <input
            id="clientName"
            type="text"
            placeholder="Ex: João Silva"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="date"
            className="text-xs font-semibold uppercase tracking-widest text-zinc-400"
          >
            Data
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400 [color-scheme:dark]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="time"
            className="text-xs font-semibold uppercase tracking-widest text-zinc-400"
          >
            Horário
          </label>
          <input
            id="time"
            type="time"
            min="09:00"
            max="21:00"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400 [color-scheme:dark]"
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-lg bg-amber-400 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-amber-300 active:scale-95 cursor-pointer"
        >
          Agendar
        </button>
      </form>
    </aside>
  );
}
