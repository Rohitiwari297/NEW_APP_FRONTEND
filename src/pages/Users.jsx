import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

const initialUsers = [
  { id: 1, name: 'Admin User', mobile: '9876543210', email: 'admin@mirrornow.com', password: 'hashed_password_1', status: 'Active' },
  { id: 2, name: 'Jane Doe', mobile: '8765432109', email: 'jane.doe@mirrornow.com', password: 'hashed_password_2', status: 'Active' },
  { id: 3, name: 'Pankaj Bharti', mobile: '7654321098', email: 'pankaj@mirrornow.com', password: 'hashed_password_3', status: 'Active' },
  { id: 4, name: 'Alex Smith', mobile: '6543210987', email: 'alex@mirrornow.com', password: 'hashed_password_4', status: 'Inactive' },
  { id: 5, name: 'John Doe', mobile: '5432109876', email: 'john@mirrornow.com', password: 'hashed_password_5', status: 'Active' },
  { id: 6, name: 'Emily Davis', mobile: '4321098765', email: 'emily@mirrornow.com', password: 'hashed_password_6', status: 'Active' },
];

const Users = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const storedUsers = localStorage.getItem('system_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      setUsers(initialUsers);
      localStorage.setItem('system_users', JSON.stringify(initialUsers));
    }
  }, []);

  const handleToggleStatus = (id) => {
    const updatedUsers = users.map(user => 
      user.id === id ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' } : user
    );
    setUsers(updatedUsers);
    localStorage.setItem('system_users', JSON.stringify(updatedUsers));
  };

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(user => user.id !== id);
      setUsers(updatedUsers);
      localStorage.setItem('system_users', JSON.stringify(updatedUsers));
      // Adjust current page if necessary
      const newTotalPages = Math.ceil(updatedUsers.length / itemsPerPage);
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages);
      }
    }
  };

  const totalPages = Math.ceil(users.length / itemsPerPage) || 1;
  const paginatedUsers = users.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Users</h2>
          <p className="text-muted mb-0">Manage system users.</p>
        </div>
      </div>

      <div className="premium-card p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-premium mb-0 table-hover">
            <thead>
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Mobile No.</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Password</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user, index) => (
                <tr key={user.id}>
                  <td className="px-4 py-3">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                  <td className="px-4 py-3 fw-bold">{user.name}</td>
                  <td className="px-4 py-3 text-muted">{user.mobile}</td>
                  <td className="px-4 py-3 text-muted">{user.email}</td>
                  <td className="px-4 py-3 text-muted">••••••••</td>
                  <td className="px-4 py-3">
                    <div className="form-check form-switch m-0 p-0 d-flex align-items-center">
                      <input 
                        className="form-check-input m-0 me-2" 
                        type="checkbox" 
                        role="switch" 
                        checked={user.status === 'Active'}
                        onChange={() => handleToggleStatus(user.id)}
                      />
                      <span className={`badge ${user.status === 'Active' ? 'bg-success bg-opacity-25 text-success' : 'bg-warning bg-opacity-25 text-warning'} rounded-pill px-2`}>
                        {user.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <button onClick={() => handleDelete(user.id)} className="btn btn-sm btn-link text-danger p-1"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-3 border-top border-secondary d-flex justify-content-between align-items-center bg-dark bg-opacity-50">
          <div className="text-muted small">
            Showing {paginatedUsers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, users.length)} of {users.length} entries
          </div>
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button className="page-link bg-dark border-secondary text-muted" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>Previous</button>
            </li>
            {[...Array(totalPages)].map((_, i) => (
              <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                <button 
                  className={`page-link ${currentPage === i + 1 ? 'bg-danger border-danger' : 'bg-dark border-secondary text-light'}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}
            <li className={`page-item ${currentPage === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
              <button className="page-link bg-dark border-secondary text-light" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>Next</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Users;
