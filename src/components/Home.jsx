import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Home = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="py-5">
        <div className="container">
          <div className="hero-section">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h1 className="display-4 fw-bold mb-4">
                  Welcome to Our Hotel Management System
                </h1>
                <p className="lead mb-4">
                  Discover luxury accommodations and book your perfect stay with ease. 
                  Our modern rooms and exceptional service await you.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/rooms" className="btn btn-primary btn-lg">
                    <i className="fas fa-bed me-2"></i>
                    Browse Rooms
                  </Link>
                  {!isAuthenticated && (
                    <Link to="/login" className="btn btn-outline-primary btn-lg">
                      <i className="fas fa-sign-in-alt me-2"></i>
                      Sign In
                    </Link>
                  )}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                    alt="Luxury Hotel"
                    className="img-fluid rounded shadow"
                    style={{
                      borderRadius: '20px',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 mb-4">Why Choose Our Hotel?</h2>
              <p className="lead text-muted">Experience comfort, luxury, and exceptional service</p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 feature-card feature-card-luxury text-center">
                <div className="card-body p-4">
                  <div className="feature-card-icon">
                    <i className="fas fa-bed fa-lg"></i>
                  </div>
                  <h5 className="card-title">Luxury Rooms</h5>
                  <p className="card-text">
                    Choose from our selection of beautifully designed rooms, 
                    from cozy standards to lavish presidential suites.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 feature-card feature-card-booking text-center">
                <div className="card-body p-4">
                  <div className="feature-card-icon">
                    <i className="fas fa-calendar-check fa-lg"></i>
                  </div>
                  <h5 className="card-title">Easy Booking</h5>
                  <p className="card-text">
                    Simple and secure online reservation system. 
                    Book your stay in just a few clicks with instant confirmation.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 feature-card feature-card-service text-center">
                <div className="card-body p-4">
                  <div className="feature-card-icon">
                    <i className="fas fa-concierge-bell fa-lg"></i>
                  </div>
                  <h5 className="card-title">Premium Service</h5>
                  <p className="card-text">
                    24/7 concierge service, room service, and dedicated staff 
                    to ensure your stay is memorable and comfortable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Dashboard Section */}
      {isAuthenticated && (
        <section className="dashboard-section">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-body p-4">
                    <div className="row align-items-center">
                      <div className="col-md-8">
                        <h4 className="mb-2">
                          <i className="fas fa-user-circle me-2 text-primary"></i>
                          Welcome back, {user?.displayName || user?.username || user?.email}!
                        </h4>
                        <p className="text-muted mb-0">
                          Manage your reservations or discover new rooms for your next stay.
                        </p>
                      </div>
                      <div className="col-md-4 text-md-end">
                        <Link to="/reservations" className="btn btn-primary me-2">
                          <i className="fas fa-calendar-alt me-1"></i>
                          My Reservations
                        </Link>
                        <Link to="/rooms" className="btn btn-outline-primary">
                          <i className="fas fa-search me-1"></i>
                          Browse Rooms
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action Section */}
      <section className="py-5 cta-section text-white">
        <div className="container text-center">
          <h3 className="mb-4">Ready to Experience Luxury?</h3>
          <p className="lead mb-4">
            Book your perfect room today and enjoy world-class amenities and service.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/rooms" className="btn btn-primary btn-lg">
              <i className="fas fa-search me-2"></i>
              Find Your Room
            </Link>
            {!isAuthenticated && (
              <Link to="/login" className="btn btn-outline-light btn-lg">
                <i className="fas fa-user-plus me-2"></i>
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-4 stats-section text-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-6 col-md-3">
              <div className="mb-2">
                <i className="fas fa-bed fa-2x"></i>
              </div>
              <h4 className="fw-bold">50+</h4>
              <small>Luxury Rooms</small>
            </div>
            <div className="col-6 col-md-3">
              <div className="mb-2">
                <i className="fas fa-star fa-2x"></i>
              </div>
              <h4 className="fw-bold">5-Star</h4>
              <small>Service</small>
            </div>
            <div className="col-6 col-md-3">
              <div className="mb-2">
                <i className="fas fa-clock fa-2x"></i>
              </div>
              <h4 className="fw-bold">24/7</h4>
              <small>Support</small>
            </div>
            <div className="col-6 col-md-3">
              <div className="mb-2">
                <i className="fas fa-map-marker-alt fa-2x"></i>
              </div>
              <h4 className="fw-bold">Prime</h4>
              <small>Location</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
