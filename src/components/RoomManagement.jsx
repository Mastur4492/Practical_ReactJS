import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRooms } from '../redux/actions/roomActions';
import { roomsApi } from '../services/api';

const RoomManagement = () => {
  const dispatch = useDispatch();
  const { rooms, loading, error } = useSelector(state => state.rooms);
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'standard',
    price: '',
    features: '',
    capacity: 2,
    available: true,
    image: '',
    description: ''
  });
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setSubmitError(null);

    try {
      // Convert features string to array
      const featuresArray = formData.features
        .split(',')
        .map(f => f.trim())
        .filter(f => f.length > 0);

      const roomData = {
        ...formData,
        price: parseFloat(formData.price),
        capacity: parseInt(formData.capacity),
        features: featuresArray
      };

      if (editingRoom) {
        // Update existing room
        await roomsApi.updateRoom(editingRoom.id, roomData);
      } else {
        // Create new room
        await roomsApi.createRoom(roomData);
      }

      // Refresh rooms list
      dispatch(fetchRooms());
      
      // Close modal and reset form
      setShowModal(false);
      setEditingRoom(null);
      setFormData({
        name: '',
        type: 'standard',
        price: '',
        features: '',
        capacity: 2,
        available: true,
        image: '',
        description: ''
      });
    } catch (error) {
      setSubmitError(error.message || 'Failed to save room');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEdit = (room) => {
    setEditingRoom(room);
    setFormData({
      name: room.name,
      type: room.type,
      price: room.price.toString(),
      features: room.features.join(', '),
      capacity: room.capacity,
      available: room.available,
      image: room.image,
      description: room.description
    });
    setShowModal(true);
  };

  const handleDelete = async (roomId) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await roomsApi.deleteRoom(roomId);
        dispatch(fetchRooms());
      } catch (error) {
        alert('Failed to delete room: ' + error.message);
      }
    }
  };

  const toggleAvailability = async (room) => {
    try {
      await roomsApi.updateRoom(room.id, { ...room, available: !room.available });
      dispatch(fetchRooms());
    } catch (error) {
      alert('Failed to update room availability: ' + error.message);
    }
  };

  if (loading && rooms.length === 0) {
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

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <h1>
              <i className="fas fa-cogs me-2"></i>
              Room Management
            </h1>
            <button 
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-plus me-2"></i>
              Add New Room
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {/* Rooms Table */}
      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Capacity</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map(room => (
                  <tr key={room.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <img 
                          src={room.image} 
                          alt={room.name}
                          className="me-3"
                          style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                        <div>
                          <h6 className="mb-0">{room.name}</h6>
                          <small className="text-muted">{room.description}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-secondary">
                        {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
                      </span>
                    </td>
                    <td>
                      <strong>${room.price}</strong>
                      <small className="text-muted d-block">per night</small>
                    </td>
                    <td>
                      <i className="fas fa-users me-1"></i>
                      {room.capacity}
                    </td>
                    <td>
                      <button
                        className={`btn btn-sm ${room.available ? 'btn-success' : 'btn-danger'}`}
                        onClick={() => toggleAvailability(room)}
                      >
                        {room.available ? 'Available' : 'Booked'}
                      </button>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleEdit(room)}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(room.id)}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingRoom ? 'Edit Room' : 'Add New Room'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => {
                    setShowModal(false);
                    setEditingRoom(null);
                    setSubmitError(null);
                  }}
                ></button>
              </div>
              <div className="modal-body">
                {submitError && (
                  <div className="alert alert-danger">
                    {submitError}
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Room Name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Room Type</label>
                        <select
                          className="form-select"
                          name="type"
                          value={formData.type}
                          onChange={handleInputChange}
                        >
                          <option value="standard">Standard</option>
                          <option value="suite">Suite</option>
                          <option value="family">Family</option>
                          <option value="economy">Economy</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Price per Night ($)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="price"
                          value={formData.price}
                          onChange={handleInputChange}
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Capacity</label>
                        <input
                          type="number"
                          className="form-control"
                          name="capacity"
                          value={formData.capacity}
                          onChange={handleInputChange}
                          min="1"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                      type="url"
                      className="form-control"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Features (comma-separated)</label>
                    <input
                      type="text"
                      className="form-control"
                      name="features"
                      value={formData.features}
                      onChange={handleInputChange}
                      placeholder="WiFi, Air Conditioning, TV, Mini Bar"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows="3"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        name="available"
                        id="available"
                        checked={formData.available}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="available">
                        Available for booking
                      </label>
                    </div>
                  </div>

                  <div className="modal-footer">
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => {
                        setShowModal(false);
                        setEditingRoom(null);
                        setSubmitError(null);
                      }}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={submitLoading}
                    >
                      {submitLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-save me-2"></i>
                          {editingRoom ? 'Update Room' : 'Add Room'}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;
