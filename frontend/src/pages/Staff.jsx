import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchStaff,
  addStaff,
  updateStaff,
  deleteStaff,
} from '../store/staffSlice';

export default function Staff() {
  const dispatch = useDispatch();
  const { list: staffList, loading, error } = useSelector((state) => state.staff);

  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
  });

  useEffect(() => {
    dispatch(fetchStaff(search));
  }, [dispatch, search]);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', role: '' });
    setFormError('');
    setShowForm(true);
  };

  const handleOpenEdit = (member) => {
    setEditingId(member.id);
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role,
    });
    setFormError('');
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.role.trim()
    ) {
      setFormError('Name, Email, Phone, and Role are required.');
      return;
    }

    try {
      if (editingId) {
        await dispatch(updateStaff({ id: editingId, ...formData })).unwrap();
      } else {
        await dispatch(addStaff(formData)).unwrap();
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ name: '', email: '', phone: '', role: '' });
    } catch (err) {
      setFormError(err.message || 'Failed to save staff member.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      await dispatch(deleteStaff(id));
    }
  };

  return (
    <div>
      {/* Header Row */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold mb-0">Staff Members</h4>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          + Add Staff Member
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-3" style={{ maxWidth: '300px' }}>
        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search by name / email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Staff Table */}
      <div className="table-responsive mb-4">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th style={{ width: '160px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center text-muted py-3">
                  Loading staff members...
                </td>
              </tr>
            ) : staffList.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center text-muted py-3">
                  No staff members found.
                </td>
              </tr>
            ) : (
              staffList.map((member, index) => (
                <tr key={member.id}>
                  <td>{index + 1}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>{member.role}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-dark"
                        onClick={() => handleOpenEdit(member)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(member.id)}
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

      {/* Add / Edit Staff Form Card */}
      {showForm && (
        <div className="card p-4 shadow-sm" style={{ maxWidth: '520px' }}>
          <h5 className="fw-bold mb-3">
            {editingId ? 'Edit Staff Member' : 'Add / Edit Staff Member'}
          </h5>

          {formError && <div className="alert alert-danger py-2">{formError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name *</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone *</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Role *</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter role (e.g., Stylist, Consultant)"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                required
              />
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Save
              </button>
              <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}