import React, { useEffect } from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../features/user/userSlicer';

const TopNav = ({ onMenuClick }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  const user = userData || {};

  useEffect(() => {
    if (!userData || Object.keys(userData).length === 0) {
      dispatch(getProfile());
    }
  }, [dispatch, userData]);

  return (
    <div className="top-nav">
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-link text-light p-0 d-md-none" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="d-flex align-items-center bg-dark rounded-pill px-3 py-2 flex-grow-1" style={{ maxWidth: '300px', border: '1px solid var(--border-color)' }}>
          <Search size={18} className="text-muted me-2" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-0 text-white w-100"
            style={{ outline: 'none' }}
          />
        </div>
      </div>

      <div className="d-flex align-items-center gap-4">
        <div className="position-relative cursor-pointer">
          <Bell size={20} className="text-muted" />
          <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
            <span className="visually-hidden">New alerts</span>
          </span>
        </div>

        <div className="d-flex align-items-center gap-2 cursor-pointer dropdown">
          <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center overflow-hidden" style={{ width: 36, height: 36 }} data-bs-toggle="dropdown">
            {user.avitar ? <img src={`https://app.mirrornow.cloud/${user.avitar}`} alt="Profile" className="w-100 h-100 object-fit-cover" /> : <User size={18} className="text-white" />}
          </div>
          <div className="d-none d-md-block text-start">
            <div className="fw-bold" style={{ fontSize: '14px' }}>{user.fullName || 'Admin'}</div>
            <div className="text-muted text-capitalize" style={{ fontSize: '12px' }}>{user.role || 'Superadmin'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
