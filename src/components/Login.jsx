import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';
import { login, setUser, setError } from '../redux/actions/authActions';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const from = location.state?.from || '/rooms';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(login(formData.username, formData.password));
    } catch (error) {
      // Error is handled by Redux
      console.log(error)
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      username: 'admin',
      password: 'password',
    });
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      // You can access additional user info if needed
      const userData = {
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        isAuthenticated: true
      };
      dispatch(setUser(userData));
      navigate(from, { replace: true });
    } catch (error) {
      dispatch(setError(error.message));
    }
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card login-card fade-in">
              <div className="card-body">
                <div className="login-header">
                  <i className="fas fa-hotel"></i>
                  <h2>Welcome Back</h2>
                  <p>Sign in to your account</p>
                </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    <i className="fas fa-user me-2"></i>
                    Username
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Enter your username"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label">
                    <i className="fas fa-lock me-2"></i>
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Signing in...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-sign-in-alt me-2"></i>
                        Sign In
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-info"
                    onClick={handleDemoLogin}
                    disabled={loading}
                  >
                    <i className="fas fa-magic me-2"></i>
                    Use Demo Credentials
                  </button>
                </div>
              </form>

              <div className="login-divider">
                <span>or</span>
              </div>

              <div className="d-grid">
                <button
                  type="button"
                  className="btn btn-google btn-lg"
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                >
                  <i className="fab fa-google me-2"></i>
                  Sign in with Google
                </button>
              </div>

              <hr className="my-4" />

              <div className="text-center">
                <small className="text-muted">
                  Demo credentials: <br />
                  <strong>Username:</strong> admin <br />
                  <strong>Password:</strong> password
                </small>
              </div>

              <div className="text-center mt-3">
                <Link to="/rooms" className="text-decoration-none">
                  <i className="fas fa-arrow-left me-1"></i>
                  Back to Rooms
                </Link>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
