import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Tags, Users, Settings, LogOut, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlicer';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <div className={`sidebar d-flex flex-column ${isOpen ? 'show' : ''}`}>
      <div className="p-4 d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-danger rounded-circle d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
            <b className="text-white fs-4">M</b>
          </div>
          <h4 className="m-0 fw-bold text-white tracking-wide">Mirror<span className="text-danger">Admin</span></h4>
        </div>
        <button className="btn btn-link text-light p-0 d-md-none" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      <div className="nav flex-column flex-grow-1 mt-3">
        <NavLink to="/" className="nav-link" end>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/articles" className="nav-link">
          <FileText size={20} />
          Articles
        </NavLink>
        <NavLink to="/categories" className="nav-link">
          <Tags size={20} />
          Categories
        </NavLink>
        <NavLink to="/users" className="nav-link">
          <Users size={20} />
          Users
        </NavLink>
        <NavLink to="/settings" className="nav-link">
          <Settings size={20} />
          Settings
        </NavLink>
      </div>

      <div className="p-3">
        <button onClick={handleLogout} className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 rounded-3">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
