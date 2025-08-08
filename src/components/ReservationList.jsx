import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchReservations, updateReservation, deleteReservation } from '../redux/actions/reservationActions';
import { fetchRooms } from '../redux/actions/roomActions';

const ReservationList = () => {
  const dispatch = useDispatch();
  const { reservations, loading, error } = useSelector(state => state.reservations);
  const { rooms } = useSelector(state => state.rooms);
  const [editingReservation, setEditingReservation] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    dispatch(fetchReservations());
    dispatch(fetchRooms());
  }, [dispatch]);

  const getRoomById = (roomId) => {
    return rooms.find(room => room.id === roomId) || {};
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success';
      case 'cancelled':
        return 'bg-danger';
      case 'pending':
        return 'bg-warning';
      default:
        return 'bg-secondary';
    }
  };

  const handleEdit = (reservation) => {
    setEditingReservation(reservation.id);
    setEditForm({
      guestName: reservation.guestName,
      email: reservation.email,
      checkIn: reservation.checkIn,
      checkOut: reservation.checkOut,
      guests: reservation.guests,
    });
  };

  const handleCancelEdit = () => {
    setEditingReservation(null);
    setEditForm({});
  };

  const handleUpdateReservation = async (reservationId) => {
    try {
      const checkIn = new Date(editForm.checkIn);
      const checkOut = new Date(editForm.checkOut);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      const room = getRoomById(reservations.find(r => r.id === reservationId).roomId);
      const totalPrice = nights * room.price;

      await dispatch(updateReservation(reservationId, {
        ...editForm,
        guests: parseInt(editForm.guests),
        totalPrice: totalPrice,
      }));
      setEditingReservation(null);
      setEditForm({});
    } catch (error) {
      console.error('Error updating reservation:', error);
    }
  };

  const handleDeleteReservation = async (reservation) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await dispatch(deleteReservation(reservation.id, reservation.roomId));
      } catch (error) {
        console.error('Error cancelling reservation:', error);
      }
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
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

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          Error loading reservations: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>
              <i className="fas fa-calendar-check me-2"></i>
              My Reservations
            </h1>
            <span className="badge bg-primary fs-6">
              {reservations.length} {reservations.length === 1 ? 'Reservation' : 'Reservations'}
            </span>
          </div>

          {reservations.length === 0 ? (
            <div className="text-center py-5">
              <i className="fas fa-calendar-times fa-3x text-muted mb-3"></i>
              <h3 className="text-muted">No Reservations Found</h3>
              <p className="text-muted">You haven't made any reservations yet.</p>
              <a href="/rooms" className="btn btn-primary">
                <i className="fas fa-bed me-2"></i>
                Browse Rooms
              </a>
            </div>
          ) : (
            <div className="row">
              {reservations.map(reservation => {
                const room = getRoomById(reservation.roomId);
                const isEditing = editingReservation === reservation.id;

                return (
                  <div key={reservation.id} className="col-lg-6 col-xl-4 mb-4">
                    <div className="card h-100 shadow-sm">
                      <div className="card-header d-flex justify-content-between align-items-center">
                        <h6 className="mb-0">
                          <i className="fas fa-bed me-2"></i>
                          {room.name || `Room ${reservation.roomId}`}
                        </h6>
                        <span className={`badge ${getStatusBadgeClass(reservation.status)}`}>
                          {reservation.status?.toUpperCase()}
                        </span>
                      </div>

                      <div className="card-body">
                        {!isEditing ? (
                          <>
                            <div className="mb-3">
                              <small className="text-muted d-block">Guest Information</small>
                              <p className="mb-1">
                                <i className="fas fa-user me-2"></i>
                                <strong>{reservation.guestName}</strong>
                              </p>
                              <p className="mb-1">
                                <i className="fas fa-envelope me-2"></i>
                                {reservation.email}
                              </p>
                              <p className="mb-0">
                                <i className="fas fa-users me-2"></i>
                                {reservation.guests} {reservation.guests === 1 ? 'Guest' : 'Guests'}
                              </p>
                            </div>

                            <div className="mb-3">
                              <small className="text-muted d-block">Stay Duration</small>
                              <p className="mb-1">
                                <i className="fas fa-calendar me-2"></i>
                                <strong>Check-in:</strong> {formatDate(reservation.checkIn)}
                              </p>
                              <p className="mb-0">
                                <i className="fas fa-calendar me-2"></i>
                                <strong>Check-out:</strong> {formatDate(reservation.checkOut)}
                              </p>
                            </div>

                            <div className="mb-3">
                              <div className="d-flex justify-content-between align-items-center">
                                <span className="text-muted">Total Price:</span>
                                <h5 className="text-primary mb-0">${reservation.totalPrice}</h5>
                              </div>
                            </div>
                          </>
                        ) : (
                          <form>
                            <div className="mb-3">
                              <label className="form-label">Guest Name</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="guestName"
                                value={editForm.guestName}
                                onChange={handleFormChange}
                              />
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Email</label>
                              <input
                                type="email"
                                className="form-control form-control-sm"
                                name="email"
                                value={editForm.email}
                                onChange={handleFormChange}
                              />
                            </div>
                            <div className="row mb-3">
                              <div className="col-6">
                                <label className="form-label">Check-in</label>
                                <input
                                  type="date"
                                  className="form-control form-control-sm"
                                  name="checkIn"
                                  value={editForm.checkIn}
                                  onChange={handleFormChange}
                                />
                              </div>
                              <div className="col-6">
                                <label className="form-label">Check-out</label>
                                <input
                                  type="date"
                                  className="form-control form-control-sm"
                                  name="checkOut"
                                  value={editForm.checkOut}
                                  onChange={handleFormChange}
                                />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Guests</label>
                              <select
                                className="form-select form-select-sm"
                                name="guests"
                                value={editForm.guests}
                                onChange={handleFormChange}
                              >
                                {room.capacity && [...Array(room.capacity)].map((_, index) => (
                                  <option key={index + 1} value={index + 1}>
                                    {index + 1} {index + 1 === 1 ? 'Guest' : 'Guests'}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </form>
                        )}
                      </div>

                      <div className="card-footer bg-transparent">
                        {!isEditing ? (
                          <div className="btn-group w-100" role="group">
                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => handleEdit(reservation)}
                            >
                              <i className="fas fa-edit me-1"></i>
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDeleteReservation(reservation)}
                            >
                              <i className="fas fa-trash me-1"></i>
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="btn-group w-100" role="group">
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleUpdateReservation(reservation.id)}
                            >
                              <i className="fas fa-save me-1"></i>
                              Save
                            </button>
                            <button
                              className="btn btn-outline-secondary btn-sm"
                              onClick={handleCancelEdit}
                            >
                              <i className="fas fa-times me-1"></i>
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationList;
