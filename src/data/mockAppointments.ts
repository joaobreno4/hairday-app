import type { Appointment } from "../types/appointment";

export const mockAppointments: Appointment[] = [
  // Manhã (09h–12h)
  {
    id: "1",
    clientName: "Carlos Mendes",
    date: "2026-06-08",
    time: "09:30",
  },
  // Tarde (13h–18h)
  {
    id: "2",
    clientName: "Fernanda Lima",
    date: "2026-06-08",
    time: "14:00",
  },
  // Noite (19h–21h)
  {
    id: "3",
    clientName: "Rafael Souza",
    date: "2026-06-08",
    time: "19:45",
  },
];
