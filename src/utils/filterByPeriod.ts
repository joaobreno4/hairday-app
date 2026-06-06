import type { Appointment } from "../types/appointment";

/**
 * Filtra agendamentos cujo horário (HH:mm) está dentro do intervalo [start, end].
 * A comparação lexicográfica funciona corretamente para strings no formato HH:mm
 * com zeros à esquerda (ex: "09:00" <= "09:30" <= "12:00").
 */
export function filterByPeriod(
  appointments: Appointment[],
  start: string,
  end: string
): Appointment[] {
  return appointments.filter(
    (appointment) => appointment.time >= start && appointment.time <= end
  );
}
