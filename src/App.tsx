import { useState } from "react";
import type { Appointment } from "./types/appointment";
import { mockAppointments } from "./data/mockAppointments";
import { Sidebar } from "./components/Sidebar";
import { ScheduleList } from "./components/ScheduleList";

function App() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(mockAppointments);

  function handleAddAppointment(newApp: Omit<Appointment, "id">) {
    const fullAppointment: Appointment = {
      id: crypto.randomUUID(),
      ...newApp,
    };
    setAppointments((prev) => [...prev, fullAppointment]);
  }

  function handleDelete(id: string) {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar onAddAppointment={handleAddAppointment} />
      <ScheduleList appointments={appointments} onDelete={handleDelete} />
    </div>
  );
}

export default App;
