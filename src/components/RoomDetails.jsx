import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRoomDetails } from '../redux/actions/roomActions';
import ReservationForm from './ReservationForm';

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedRoom: room, loading, error } = useSelector(state => state.rooms);
  const { isAuthenticated } = useSelector(state => state.auth);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    dispatch(fetchRoomDetails(id));
  }, [dispatch, id]);

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/rooms/${id}` } });
      return;
    }
    setShowBookingForm(true);
  };

  const handleBookingSuccess = () => {
    setShowBookingForm(false);
    // Optionally navigate to reservations page
    navigate('/reservations');
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error || 'Room not found'}
        </div>
        <Link to="/rooms" className="btn btn-primary">
          <i className="fas fa-arrow-left me-2"></i>
          Back to Rooms
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/rooms">Rooms</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {room.name}
          </li>
        </ol>
      </nav>

      {/* Room Details */}
      <div className="row">
        <div className="col-lg-8">
          {/* Room Image */}
          <div className="card mb-4">
            <img
              src={room.image}
              className="card-img-top"
              alt={room.name}
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </div>

          {/* Room Information */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h1 className="card-title mb-2">{room.name}</h1>
                  <p className="text-muted mb-0">
                    <i className="fas fa-tag me-1"></i>
                    {room.type.charAt(0).toUpperCase() + room.type.slice(1)} Room
                  </p>
                </div>
                <span className={`badge badge-lg fs-6 ${room.available ? 'bg-success' : 'bg-danger'}`}>
                  {room.available ? 'Available' : 'Booked'}
                </span>
              </div>

              <p className="card-text lead mb-4">{room.description}</p>

              <div className="row mb-4">
                <div className="col-md-6">
                  <h5 className="mb-3">
                    <i className="fas fa-info-circle me-2"></i>
                    Room Details
                  </h5>
                  <ul className="list-unstyled">
                    <li className="mb-2">
                      <i className="fas fa-users me-2 text-muted"></i>
                      <strong>Capacity:</strong> {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-dollar-sign me-2 text-muted"></i>
                      <strong>Price:</strong> ${room.price} per night
                    </li>
                  </ul>
                </div>
              </div>

              {/* Features */}
              <div className="mb-4">
                <h5 className="mb-3">
                  <i className="fas fa-star me-2"></i>
                  Features & Amenities
                </h5>
                <div className="row">
                  {room.features.map((feature, index) => (
                    <div key={index} className="col-md-6 col-lg-4 mb-2">
                      <span className="badge bg-light text-dark me-2">
                        <i className="fas fa-check me-1 text-success"></i>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="col-lg-4">
          <div className="card sticky-top" style={{ top: '1rem' }}>
            <div className="card-body">
              <div className="text-center mb-4">
                <h3 className="text-primary mb-2">
                  ${room.price}
                  <small className="text-muted fs-6">/night</small>
                </h3>
              </div>

              {room.available ? (
                <>
                  {!showBookingForm ? (
                    <div className="d-grid gap-2">
                      <button
                        className="btn btn-primary btn-lg"
                        onClick={handleBookNow}
                      >
                        <i className="fas fa-calendar-plus me-2"></i>
                        Book Now
                      </button>
                      {!isAuthenticated && (
                        <small className="text-muted text-center">
                          <i className="fas fa-info-circle me-1"></i>
                          Please login to make a reservation
                        </small>
                      )}
                    </div>
                  ) : (
                    <ReservationForm
                      room={room}
                      onSuccess={handleBookingSuccess}
                      onCancel={() => setShowBookingForm(false)}
                    />
                  )}
                </>
              ) : (
                <div className="alert alert-warning text-center mb-0">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  This room is currently not available
                </div>
              )}

              <hr />

              {/* Room Stats */}
              <div className="text-center">
                <small className="text-muted">
                  <div className="mb-1">
                    <i className="fas fa-users me-1"></i>
                    Up to {room.capacity} guests
                  </div>
                  <div>
                    <i className="fas fa-star me-1"></i>
                    {room.features.length} amenities included
                  </div>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
