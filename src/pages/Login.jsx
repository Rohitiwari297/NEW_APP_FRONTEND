import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlicer';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/');
    }
  }, [isLoggedIn, navigate]);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', 'dark');
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const response = await dispatch(login(data));
    if (response?.payload?.success) {
      navigate('/');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'var(--bg-dark)' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="premium-card p-5 text-center">
              <div className="mb-4">
                <div className="bg-danger rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: 60, height: 60 }}>
                  <b className="text-white fs-2">M</b>
                </div>
                <h3 className="fw-bold tracking-wide">Mirror<span className="text-danger">Admin</span></h3>
                <p className="text-muted">Enter your credentials to access the portal</p>
              </div>

              <form onSubmit={handleLogin} className="text-start">
                <div className="mb-4">
                  <label className="form-label text-muted small fw-bold text-uppercase">Email Address</label>
                  <div className="position-relative">
                    <Mail size={18} className="position-absolute text-muted" style={{ top: '12px', left: '12px' }} />
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-premium ps-5 py-2"
                      placeholder="admin@mirrornow.com"
                      defaultValue="admin@mirrornow.com"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <label className="form-label text-muted small fw-bold text-uppercase">Password</label>
                    <a href="#" className="small text-danger text-decoration-none">Forgot password?</a>
                  </div>
                  <div className="position-relative">
                    <Lock size={18} className="position-absolute text-muted" style={{ top: '12px', left: '12px' }} />
                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-premium ps-5 py-2"
                      placeholder="••••••••"
                      defaultValue="password123"
                      required
                    />
                  </div>
                </div>

                <div className="form-check mb-4">
                  <input className="form-check-input bg-dark border-secondary" type="checkbox" id="rememberMe" />
                  <label className="form-check-label text-muted small" htmlFor="rememberMe">
                    Remember me for 30 days
                  </label>
                </div>

                <button type="submit" className="btn btn-primary-custom w-100 py-2 d-flex align-items-center justify-content-center gap-2">
                  Sign In <ArrowRight size={18} />
                </button>
              </form>
            </div>

            <div className="text-center mt-4">
              <p className="text-muted small">&copy; 2026 Mirror Now Admin Portal.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
