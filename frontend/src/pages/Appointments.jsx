import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAppointments,
  addAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
} from '../store/appointmentSlice';
import { fetchCustomers } from '../store/customerSlice';
import { fetchStaff } from '../store/staffSlice';

const TIME_SLOTS = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '04:00 PM',
];

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

export default function Appointments() {
  const dispatch = useDispatch();
  const { list: appointments, loading, error } = useSelector((state) => state.appointments);
  const { list: customers } = useSelector((state) => state.customers);
  const { list: staffList } = useSelector((state) => state.staff);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    customerId: '',
    staffId: '',
    title: '',
    description: '',
    appointmentDate: '',
    appointmentTime: '',
    status: 'Pending',
  });


  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  useEffect(() => {
    dispatch(fetchAppointments({ search, status: statusFilter, date: dateFilter }));
  }, [dispatch, search, statusFilter, dateFilter]);

  useEffect(() => {
    dispatch(fetchCustomers(''));
    dispatch(fetchStaff(''));
  }, [dispatch]);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      customerId: '',
      staffId: '',
      title: '',
      description: '',
      appointmentDate: '',
      appointmentTime: '',
      status: 'Pending',
    });
    setFormError('');
    setShowForm(true);
  };

  const handleOpenEdit = (appt) => {
    setEditingId(appt.id);
    setFormData({
      customerId: String(appt.customerId),
      staffId: String(appt.staffId),
      title: appt.title,
      description: appt.description || '',
      appointmentDate: appt.appointmentDate,
      appointmentTime: appt.appointmentTime,
      status: appt.status,
    });
    if (appt.appointmentDate) {
      const [y, m] = appt.appointmentDate.split('-').map(Number);
      setCalYear(y);
      setCalMonth(m - 1);
    }
    setFormError('');
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (
      !formData.customerId ||
      !formData.staffId ||
      !formData.title.trim() ||
      !formData.appointmentDate ||
      !formData.appointmentTime
    ) {
      setFormError('Customer, Staff, Title, Date, and Time are mandatory.');
      return;
    }

    try {
      if (editingId) {
        await dispatch(updateAppointment({ id: editingId, ...formData })).unwrap();
      } else {
        await dispatch(addAppointment(formData)).unwrap();
      }
      setShowForm(false);
      setEditingId(null);
      dispatch(fetchAppointments({ search, status: statusFilter, date: dateFilter }));
    } catch (err) {
      setFormError(err.message || 'Failed to save appointment.');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    await dispatch(updateAppointmentStatus({ id, status: newStatus }));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      await dispatch(deleteAppointment(id));
    }
  };

  // Format '2026-12-05' -> '05-12-2026' for table display
  const formatTableDate = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${d}-${m}-${y}`;
  };

  // Calendar grid helpers
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay(); // 0 = Sun

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear(calYear - 1);
    } else {
      setCalMonth(calMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear(calYear + 1);
    } else {
      setCalMonth(calMonth + 1);
    }
  };

  const handleSelectDay = (day) => {
    const mm = String(calMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    setFormData({ ...formData, appointmentDate: `${calYear}-${mm}-${dd}` });
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold mb-0">Appointments</h4>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          + New Appointment
        </button>
      </div>

      {/* Filters Row */}
      <div className="row g-2 mb-3 align-items-center">
        <div className="col-12 col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search title / customer"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-6 col-md-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">Status: All</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                Status: {st}
              </option>
            ))}
          </select>
        </div>

        <div className="col-6 col-md-3 d-flex gap-2">
          <input
            type="date"
            className="form-control"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
          {dateFilter && (
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setDateFilter('')}
              title="Clear date filter"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Appointments Table */}
      <div className="table-responsive mb-4">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Customer</th>
              <th>Staff</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th style={{ width: '210px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center text-muted py-3">
                  Loading appointments...
                </td>
              </tr>
            ) : appointments.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center text-muted py-3">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((appt, index) => (
                <tr key={appt.id}>
                  <td>{index + 1}</td>
                  <td>{appt.title}</td>
                  <td>{appt.Customer?.name || 'N/A'}</td>
                  <td>{appt.Staff?.name || 'N/A'}</td>
                  <td>{formatTableDate(appt.appointmentDate)}</td>
                  <td>{appt.appointmentTime}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      style={{ width: '125px' }}
                      value={appt.status}
                      onChange={(e) => handleStatusChange(appt.id, e.target.value)}
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      <button
                        className="btn btn-sm btn-outline-dark"
                        onClick={() => handleOpenEdit(appt)}
                      >
                        Edit
                      </button>
                      {appt.status !== 'Cancelled' && appt.status !== 'Completed' && (
                        <button
                          className="btn btn-sm btn-outline-warning text-dark"
                          onClick={() => handleStatusChange(appt.id, 'Cancelled')}
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(appt.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* New / Edit Appointment Form */}
      {showForm && (
        <div className="card p-4 shadow-sm">
          <h5 className="fw-bold mb-3">
            {editingId ? 'Edit Appointment' : 'New / Edit Appointment'}
          </h5>

          {formError && <div className="alert alert-danger py-2">{formError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* Left Column: Customer, Staff, Title, Description, Status */}
              <div className="col-12 col-lg-6">
                <div className="mb-3">
                  <label className="form-label">Customer *</label>
                  <select
                    className="form-select"
                    value={formData.customerId}
                    onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                    required
                  >
                    <option value="">Select customer</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Staff *</label>
                  <select
                    className="form-select"
                    value={formData.staffId}
                    onChange={(e) => setFormData({ ...formData, staffId: e.target.value })}
                    required
                  >
                    <option value="">Select staff</option>
                    {staffList.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Title *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Haircut"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Notes..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Right Column: Interactive Calendar + Time Slots */}
              <div className="col-12 col-lg-6">
                <div className="mb-3">
                  <label className="form-label">Appointment date *</label>
                  <input
                    type="text"
                    className="form-control bg-white"
                    readOnly
                    placeholder="📅 Click a date on the calendar below"
                    value={formData.appointmentDate ? formatTableDate(formData.appointmentDate) : ''}
                  />
                </div>

                {/* Calendar Widget */}
                <div className="border rounded p-3 mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-light"
                      onClick={handlePrevMonth}
                    >
                      ◀
                    </button>
                    <span className="fw-bold">
                      {monthNames[calMonth]} {calYear}
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm btn-light"
                      onClick={handleNextMonth}
                    >
                      ▶
                    </button>
                  </div>

                  <div
                    className="d-grid text-center text-muted small fw-semibold mb-1"
                    style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}
                  >
                    <div>S</div>
                    <div>M</div>
                    <div>T</div>
                    <div>W</div>
                    <div>T</div>
                    <div>F</div>
                    <div>S</div>
                  </div>

                  <div
                    className="d-grid text-center gap-1"
                    style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}
                  >
                    {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                      <div key={`empty-${idx}`} />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const day = idx + 1;
                      const mm = String(calMonth + 1).padStart(2, '0');
                      const dd = String(day).padStart(2, '0');
                      const dateStr = `${calYear}-${mm}-${dd}`;
                      const isSelected = formData.appointmentDate === dateStr;

                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleSelectDay(day)}
                          className={`btn btn-sm ${
                            isSelected ? 'btn-primary fw-bold' : 'btn-light'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="mb-3">
                  <label className="form-label">Appointment time *</label>
                  <div className="d-flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData({ ...formData, appointmentTime: slot })}
                        className={`btn btn-sm ${
                          formData.appointmentTime === slot
                            ? 'btn-primary'
                            : 'btn-outline-secondary'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Date/Time Preview Box */}
                <div
                  className="p-2 px-3 rounded bg-primary bg-opacity-10 text-primary small fw-medium"
                  style={{ border: '1px dashed #0d6efd' }}
                >
                  Selected:{' '}
                  {formData.appointmentDate || formData.appointmentTime
                    ? `${
                        formData.appointmentDate
                          ? formatTableDate(formData.appointmentDate)
                          : 'No date'
                      } at ${formData.appointmentTime || 'No time'}`
                    : '— no date/time yet —'}
                </div>
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <button type="submit" className="btn btn-primary">
                Save Appointment
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleCancelForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}