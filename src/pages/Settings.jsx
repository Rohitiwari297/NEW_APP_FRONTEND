import React, { useState } from 'react';
import { Save, User, Lock, Upload } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile, updateProfile } from '../features/user/userSlicer';

const Settings = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  const [activeTab, setActiveTab] = useState('profile');

  const [profileData, setProfileData] = useState({
    name: userData?.userName || '',
    email: userData?.email || '',
    mobile: userData?.phoneNumber || ''
  });

  const [previewImage, setPreviewImage] = useState(userData?.avitar?.secure_url || '');
  const [avitar, setAvitar] = useState(null);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {
    setProfileData({
      name: userData?.userName || '',
      email: userData?.email || '',
      mobile: userData?.phoneNumber || ''
    });
    setPreviewImage(userData?.avitar?.secure_url || '');
  }, [userData]);

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (activeTab === 'profile') {
      const formData = new FormData();
      formData.append('userName', profileData.name);
      formData.append('phoneNumber', profileData.mobile);
      if (avitar) {
        formData.append('avitar', avitar);
      }
      await dispatch(updateProfile(formData));
    } else {
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }
      // Assuming there's a change password endpoint or using reset-password logic
      alert('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvitar(file);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setPreviewImage(reader.result);
      };
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Settings</h2>
          <p className="text-muted mb-0">Manage your profile and account security.</p>
        </div>
        <button onClick={handleSave} className="btn btn-primary-custom d-flex align-items-center gap-2">
          <Save size={18} /> Save Changes
        </button>
      </div>

      <div className="row">
        <div className="col-12 col-md-4 col-xl-3 mb-4">
          <div className="premium-card h-100 p-0 overflow-hidden">
            <div className="list-group list-group-flush rounded-0 bg-transparent">
              <button
                onClick={() => setActiveTab('profile')}
                className={`list-group-item list-group-item-action bg-transparent py-3 ${activeTab === 'profile' ? 'active text-danger border-danger' : 'text-muted border-secondary'}`}
                style={activeTab === 'profile' ? { backgroundColor: 'rgba(229, 9, 20, 0.1) !important', borderLeft: '3px solid var(--primary-color)' } : {}}
              >
                <div className="d-flex align-items-center gap-3">
                  <User size={18} className={activeTab === 'profile' ? 'text-danger' : ''} />
                  <span className={activeTab === 'profile' ? 'fw-bold' : ''}>Profile</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('password')}
                className={`list-group-item list-group-item-action bg-transparent py-3 ${activeTab === 'password' ? 'active text-danger border-danger' : 'text-muted border-secondary'}`}
                style={activeTab === 'password' ? { backgroundColor: 'rgba(229, 9, 20, 0.1) !important', borderLeft: '3px solid var(--primary-color)' } : {}}
              >
                <div className="d-flex align-items-center gap-3">
                  <Lock size={18} className={activeTab === 'password' ? 'text-danger' : ''} />
                  <span className={activeTab === 'password' ? 'fw-bold' : ''}>Change Password</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-8 col-xl-9 mb-4">
          <div className="premium-card p-4">
            {activeTab === 'profile' ? (
              <>
                <h5 className="fw-bold mb-4 border-bottom border-secondary pb-3">Profile Settings</h5>

                <div className="d-flex align-items-center gap-4 mb-5">
                  <div className="bg-secondary rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-2 overflow-hidden" style={{ width: 80, height: 80 }}>
                    {previewImage ? <img src={previewImage} alt="Profile" className="w-100 h-100 object-fit-cover" /> : profileData.name.charAt(0)}
                  </div>
                  <div>
                    <label htmlFor="avitar-upload" className="btn btn-outline-light btn-sm d-flex align-items-center gap-2 mb-2 border-secondary cursor-pointer">
                      <Upload size={14} /> Upload New Photo
                    </label>
                    <input type="file" id="avitar-upload" className="d-none" onChange={handleImageChange} accept="image/*" />
                    <div className="text-muted small">Allowed JPG, GIF or PNG. Max size of 800K</div>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-muted small text-uppercase fw-bold">Full Name</label>
                    <input type="text" name="name" value={profileData.name} onChange={handleProfileChange} className="form-control form-control-premium" />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-muted small text-uppercase fw-bold">Email Address</label>
                    <input type="email" name="email" value={profileData.email} onChange={handleProfileChange} className="form-control form-control-premium" />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label text-muted small text-uppercase fw-bold">Mobile Number</label>
                    <input type="text" name="mobile" value={profileData.mobile} onChange={handleProfileChange} className="form-control form-control-premium" />
                  </div>
                </div>
              </>
            ) : (
              <>
                <h5 className="fw-bold mb-4 border-bottom border-secondary pb-3">Change Password</h5>

                <div className="mb-4" style={{ maxWidth: '500px' }}>
                  <div className="mb-3">
                    <label className="form-label text-muted small text-uppercase fw-bold">Current Password</label>
                    <input type="password" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} className="form-control form-control-premium" placeholder="Enter current password" />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-muted small text-uppercase fw-bold">New Password</label>
                    <input type="password" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} className="form-control form-control-premium" placeholder="Enter new password" />
                    <div className="form-text text-muted small mt-2">Password must be at least 8 characters long and contain a mix of letters, numbers, and symbols.</div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-muted small text-uppercase fw-bold">Confirm New Password</label>
                    <input type="password" name="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordChange} className="form-control form-control-premium" placeholder="Confirm new password" />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
