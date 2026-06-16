import React, { useEffect } from 'react';
import { Users as UsersIcon, Search, Filter, Shield, Mail, MapPin, UserCheck, UserX } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers, updateUserStatus } from '../features/user/userSlicer';

const Users = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    await dispatch(updateUserStatus({ id, status: newStatus }));
    dispatch(getAllUsers());
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">User Management</h2>
          <p className="text-muted mb-0">View and manage all registered users, roles, and status.</p>
        </div>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="p-4 border-bottom border-secondary d-flex justify-content-between align-items-center bg-dark bg-opacity-50">
          <div className="d-flex align-items-center bg-dark rounded-pill px-3 py-2" style={{ width: '300px', border: '1px solid var(--border-color)' }}>
            <Search size={18} className="text-muted me-2" />
            <input
              type="text"
              placeholder="Search users..."
              className="bg-transparent border-0 text-white w-100"
              style={{ outline: 'none' }}
            />
          </div>
          <button className="btn btn-outline-light d-flex align-items-center gap-2 border-secondary">
            <Filter size={18} /> Filter
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-premium mb-0 table-hover">
            <thead>
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Contact info</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {users && users.map((user) => (
                <tr key={user._id}>
                  <td className="px-4 py-3">
                    <div className="d-flex align-items-center gap-3">
                      <div className="rounded-circle bg-danger bg-opacity-10 text-danger d-flex align-items-center justify-content-center fw-bold" style={{ width: 40, height: 40 }}>
                        {user.fullName?.[0]?.toUpperCase() || 'U'}
                      </div>
                      <div>
                        <div className="fw-bold text-white">{user.fullName}</div>
                        <div className="text-muted small">ID: {user._id.slice(-6)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="d-flex align-items-center gap-2 text-muted small mb-1">
                      <Mail size={14} className="text-danger" /> {user.authId?.email || 'N/A'}
                    </div>
                    {user.phone && (
                      <div className="d-flex align-items-center gap-2 text-muted small">
                        <span style={{ fontSize: '11px' }}>{user.phone}</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="d-flex align-items-center gap-2 text-muted small">
                      <MapPin size={14} className="text-danger" /> {user.location || 'Not Set'}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge bg-opacity-10 border border-opacity-25 ${user.role === 'admin' ? 'bg-danger text-danger border-danger' :
                        user.role === 'reporter' ? 'bg-primary text-primary border-primary' :
                          'bg-info text-info border-info'
                      } text-capitalize`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge rounded-pill ${user.status === 'active' ? 'bg-success bg-opacity-10 text-success border border-success border-opacity-25' : 'bg-secondary bg-opacity-10 text-muted border border-secondary border-opacity-25'} text-capitalize`}>
                      {user.status || 'active'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <div className="form-check form-switch d-inline-block p-0 m-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        checked={user.status === 'active'}
                        onChange={() => handleToggleStatus(user._id, user.status)}
                        style={{ cursor: 'pointer' }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {(!users || users.length === 0) && (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-muted">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-top border-secondary d-flex justify-content-between align-items-center bg-dark bg-opacity-50">
          <div className="text-muted small">Showing {users?.length || 0} users</div>
        </div>
      </div>
    </div>
  );
};

export default Users;
