import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../store/appointmentSlice';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { stats } = useSelector((state) => state.appointments);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  const summaryCards = [
    { label: 'Customers', value: stats.totalCustomers },
    { label: 'Staff', value: stats.totalStaff },
    { label: 'Pending', value: stats.pendingAppointments },
    { label: 'Completed', value: stats.completedAppointments },
  ];

  // Formats '2026-12-05'
  const formatShortDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(`${dateStr}T00:00:00`);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  };

  return (
    <div>
      <h4 className="fw-bold mb-3">Dashboard</h4>

      {/* 4 Summary Cards */}
      <div className="row g-3 mb-4">
        {summaryCards.map((card) => (
          <div className="col-12 col-sm-6 col-md-3" key={card.label}>
            <div className="card p-3 h-100">
              <div className="text-muted fw-medium mb-1">{card.label}</div>
              <div className="fs-4 fw-bold">{card.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Appointments Table */}
      <h5 className="fw-bold mb-3">Upcoming appointments</h5>
      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Title</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.upcomingAppointments.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-muted py-3">
                  No upcoming appointments.
                </td>
              </tr>
            ) : (
              stats.upcomingAppointments.map((appt) => (
                <tr key={appt.id}>
                  <td>{appt.title}</td>
                  <td>{appt.Customer?.name || 'N/A'}</td>
                  <td>
                    {formatShortDate(appt.appointmentDate)} {appt.appointmentTime}
                  </td>
                  <td>{appt.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}