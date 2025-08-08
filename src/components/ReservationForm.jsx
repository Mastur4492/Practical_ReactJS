import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createReservation } from '../redux/actions/reservationActions';

const ReservationForm = ({ room, onSuccess, onCancel }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.reservations);
  const { user } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    guestName: user?.username || '',
    email: user?.email || '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const [errors, setErrors] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Calculate total price when dates change
    if (name === 'checkIn' || name === 'checkOut') {
      const updatedData = { ...formData, [name]: value };
      if (updatedData.checkIn && updatedData.checkOut) {
        const checkIn = new Date(updatedData.checkIn);
        const checkOut = new Date(updatedData.checkOut);
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        if (nights > 0) {
          setTotalPrice(nights * room.price);
        } else {
          setTotalPrice(0);
        }
      }
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.guestName.trim()) {
      newErrors.guestName = 'Guest name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.checkIn) {
      newErrors.checkIn = 'Check-in date is required';
    } else if (new Date(formData.checkIn) <= new Date()) {
      newErrors.checkIn = 'Check-in date must be in the future';
    }

    if (!formData.checkOut) {
      newErrors.checkOut = 'Check-out date is required';
    } else if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      newErrors.checkOut = 'Check-out date must be after check-in date';
    }

    if (formData.guests < 1 || formData.guests > room.capacity) {
      newErrors.guests = `Number of guests must be between 1 and ${room.capacity}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await dispatch(createReservation({
        roomId: room.id,
        guestName: formData.guestName,
        email: formData.email,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: parseInt(formData.guests),
        totalPrice: totalPrice,
      }));

      onSuccess();
    } catch (error) {
      console.error('Error creating reservation:', error);
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getDayAfterTomorrowDate = () => {
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    return dayAfter.toISOString().split('T')[0];
  };

  return (
    <div className="reservation-form">
      <h5 className="mb-3">
        <i className="fas fa-calendar-plus me-2"></i>
        Book {room.name}
      </h5>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="guestName" className="form-label">
            Guest Name *
          </label>
          <input
            type="text"
            className={`form-control ${errors.guestName ? 'is-invalid' : ''}`}
            id="guestName"
            name="guestName"
            value={formData.guestName}
            onChange={handleInputChange}
            placeholder="Enter guest name"
          />
          {errors.guestName && (
            <div className="invalid-feedback">{errors.guestName}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email Address *
          </label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter email address"
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="row mb-3">
          <div className="col-6">
            <label htmlFor="checkIn" className="form-label">
              Check-in *
            </label>
            <input
              type="date"
              className={`form-control ${errors.checkIn ? 'is-invalid' : ''}`}
              id="checkIn"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleInputChange}
              min={getTomorrowDate()}
            />
            {errors.checkIn && (
              <div className="invalid-feedback">{errors.checkIn}</div>
            )}
          </div>
          <div className="col-6">
            <label htmlFor="checkOut" className="form-label">
              Check-out *
            </label>
            <input
              type="date"
              className={`form-control ${errors.checkOut ? 'is-invalid' : ''}`}
              id="checkOut"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleInputChange}
              min={formData.checkIn || getDayAfterTomorrowDate()}
            />
            {errors.checkOut && (
              <div className="invalid-feedback">{errors.checkOut}</div>
            )}
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="guests" className="form-label">
            Number of Guests *
          </label>
          <select
            className={`form-select ${errors.guests ? 'is-invalid' : ''}`}
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleInputChange}
          >
            {[...Array(room.capacity)].map((_, index) => (
              <option key={index + 1} value={index + 1}>
                {index + 1} {index + 1 === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
          {errors.guests && (
            <div className="invalid-feedback">{errors.guests}</div>
          )}
        </div>

        {totalPrice > 0 && (
          <div className="mb-3">
            <div className="card bg-light">
              <div className="card-body py-2">
                <div className="d-flex justify-content-between">
                  <small>Room Rate:</small>
                  <small>${room.price}/night</small>
                </div>
                <div className="d-flex justify-content-between">
                  <small>
                    Nights: {Math.ceil((new Date(formData.checkOut) - new Date(formData.checkIn)) / (1000 * 60 * 60 * 24))}
                  </small>
                </div>
                <hr className="my-2" />
                <div className="d-flex justify-content-between">
                  <strong>Total Price:</strong>
                  <strong className="text-primary">${totalPrice}</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="d-grid gap-2">
          <button
            type="submit"
            className="btn btn-success"
            disabled={loading || totalPrice === 0}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Booking...
              </>
            ) : (
              <>
                <i className="fas fa-check me-2"></i>
                Confirm Booking
              </>
            )}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReservationForm;
