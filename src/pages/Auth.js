import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Auth = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '', resume: null });
  const [signupData, setSignupData] = useState({ name: '', mobile: '', email: '', password: '', confirmPassword: '' });
  const [forgotEmail, setForgotEmail] = useState('');
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  const validateMobile = (mobile) => /^[6-9]\d{9}$/.test(mobile);

  const togglePassword = (id) => {
    const input = document.getElementById(id);
    input.type = input.type === 'password' ? 'text' : 'password';
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateEmail(loginData.email)) newErrors.loginEmail = 'Enter a valid email.';
    if (loginData.password.length < 6) newErrors.loginPassword = 'Password ≥ 6 chars.';
    if (!loginData.resume) newErrors.loginResume = 'Please upload PDF.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) alert('Login submitted!');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!signupData.name) newErrors.signupName = 'Name is required.';
    if (!validateMobile(signupData.mobile)) newErrors.signupMobile = 'Enter valid 10-digit mobile.';
    if (!validateEmail(signupData.email)) newErrors.signupEmail = 'Enter valid email.';
    if (signupData.password.length < 6) newErrors.signupPassword = 'Password ≥ 6 chars.';
    if (signupData.password !== signupData.confirmPassword) newErrors.signupConfirmPassword = 'Passwords must match.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) alert('Signup successful!');
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateEmail(forgotEmail)) newErrors.forgotEmail = 'Enter a valid email.';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      alert('Reset link sent!');
      document.getElementById('closeModal').click();
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #2b6cb0, #90cdf4)' }}>
      <div className="auth-card bg-white p-4 rounded shadow position-relative" style={{ maxWidth: '450px', width: '100%' }}>
        <a href="index.html" className="back-button position-absolute top-0 start-0 m-3 text-primary">&larr; Back</a>

        <ul className="nav nav-tabs justify-content-center mb-3">
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>Login</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'signup' ? 'active' : ''}`} onClick={() => setActiveTab('signup')}>Sign Up</button>
          </li>
        </ul>

        <div className="tab-content">
          {activeTab === 'login' && (
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input type="email" className="form-control" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} required />
                <div className="error text-danger small">{errors.loginEmail}</div>
              </div>
              <div className="mb-3 position-relative">
                <label className="form-label">Password</label>
                <input id="loginPassword" type="password" className="form-control" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} required />
                <span className="toggle-password position-absolute top-50 end-0 translate-middle-y me-3" onClick={() => togglePassword('loginPassword')}>👁️</span>
                <div className="error text-danger small">{errors.loginPassword}</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Upload Resume (PDF)</label>
                <input type="file" className="form-control" accept=".pdf" onChange={(e) => setLoginData({ ...loginData, resume: e.target.files[0] })} required />
                <div className="error text-danger small">{errors.loginResume}</div>
              </div>
              <div className="mb-3 text-end">
                <a href="#forgotPasswordModal" data-bs-toggle="modal" className="text-decoration-none">Forgot Password?</a>
              </div>
              <button type="submit" className="btn btn-primary w-100">Login</button>
            </form>
          )}

          {activeTab === 'signup' && (
            <form onSubmit={handleSignup}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" value={signupData.name} onChange={(e) => setSignupData({ ...signupData, name: e.target.value })} required />
                <div className="error text-danger small">{errors.signupName}</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile Number</label>
                <input type="tel" className="form-control" value={signupData.mobile} onChange={(e) => setSignupData({ ...signupData, mobile: e.target.value })} required />
                <div className="error text-danger small">{errors.signupMobile}</div>
              </div>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input type="email" className="form-control" value={signupData.email} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} required />
                <div className="error text-danger small">{errors.signupEmail}</div>
              </div>
              <div className="mb-3 position-relative">
                <label className="form-label">Password</label>
                <input id="signupPassword" type="password" className="form-control" value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} required />
                <span className="toggle-password position-absolute top-50 end-0 translate-middle-y me-3" onClick={() => togglePassword('signupPassword')}>👁️</span>
                <div className="error text-danger small">{errors.signupPassword}</div>
              </div>
              <div className="mb-3 position-relative">
                <label className="form-label">Confirm Password</label>
                <input id="signupConfirmPassword" type="password" className="form-control" value={signupData.confirmPassword} onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })} required />
                <span className="toggle-password position-absolute top-50 end-0 translate-middle-y me-3" onClick={() => togglePassword('signupConfirmPassword')}>👁️</span>
                <div className="error text-danger small">{errors.signupConfirmPassword}</div>
              </div>
              <button type="submit" className="btn btn-success w-100">Sign Up</button>
            </form>
          )}
        </div>

        {/* Forgot Password Modal */}
        <div className="modal fade" id="forgotPasswordModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleForgotPassword}>
              <div className="modal-header">
                <h5 className="modal-title">Reset Password</h5>
                <button id="closeModal" type="button" className="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                <label className="form-label">Enter your registered email</label>
                <input type="email" className="form-control" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} required />
                <div className="error text-danger small">{errors.forgotEmail}</div>
                <div className="text-muted mt-2 small">We’ll send reset instructions to your email.</div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary w-100">Send Reset Link</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;