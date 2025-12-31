import { useState, useEffect } from "react";
import axios from "axios";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = () => {
    axios.get("/appointments").then(res => setAppointments(res.data)).catch(() => setAppointments([]));
  };

  useEffect(fetchAppointments, []);

  const deleteAppointment = id => axios.delete(`/appointments/${id}`).then(fetchAppointments).catch(err => alert(err?.response?.data?.error || 'Delete failed'));
  const updateStatus = (id, status) => axios.put(`/appointments/${id}`, { status }).then(fetchAppointments).catch(err => alert(err?.response?.data?.error || 'Update failed'));

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-4">Appointments</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-left">
          <thead className="bg-gray-50">
            <tr><th className="px-4 py-2">ID</th><th className="px-4 py-2">Patient</th><th className="px-4 py-2">Dentist</th><th className="px-4 py-2">Date</th><th className="px-4 py-2">Status</th><th className="px-4 py-2">Actions</th></tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {appointments.map(a => (
              <tr key={a.id}>
                <td className="px-4 py-2">{a.id}</td>
                <td className="px-4 py-2">{a.patient}</td>
                <td className="px-4 py-2">{a.dentist}</td>
                <td className="px-4 py-2">{new Date(a.date).toLocaleString()}</td>
                <td className="px-4 py-2">{a.status}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button type="button" onClick={() => updateStatus(a.id, "confirmed")} className="bg-green-600 text-white px-2 rounded">Confirm</button>
                  <button type="button" onClick={() => updateStatus(a.id, "canceled")} className="bg-yellow-600 text-white px-2 rounded">Cancel</button>
                  <button type="button" onClick={() => deleteAppointment(a.id)} className="bg-red-600 text-white px-2 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}