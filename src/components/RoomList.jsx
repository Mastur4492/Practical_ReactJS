import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchRooms, setRoomFilter, setRoomSort } from '../redux/actions/roomActions';

const RoomList = () => {
  const dispatch = useDispatch();
  const { rooms, loading, error, filter, sort } = useSelector(state => state.rooms);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const filteredAndSortedRooms = useMemo(() => {
    let filtered = rooms.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           room.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !filter.type || room.type === filter.type;
      const matchesAvailability = filter.availability === '' || 
                                (filter.availability === 'available' ? room.available : !room.available);
      
      return matchesSearch && matchesType && matchesAvailability;
    });

    // Sort rooms
    filtered.sort((a, b) => {
      let aVal = a[sort.field];
      let bVal = b[sort.field];
      
      if (sort.field === 'name') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sort.direction === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  }, [rooms, searchTerm, filter, sort]);

  const handleFilterChange = (filterType, value) => {
    dispatch(setRoomFilter({ [filterType]: value }));
  };

  const handleSortChange = (field) => {
    const direction = sort.field === field && sort.direction === 'asc' ? 'desc' : 'asc';
    dispatch(setRoomSort({ field, direction }));
  };

  const roomTypes = [...new Set(rooms.map(room => room.type))];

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
          Error loading rooms: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-4">
            <i className="fas fa-bed me-2"></i>
            Available Rooms
          </h1>

          {/* Filters and Search */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Search</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search rooms..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Room Type</label>
                  <select
                    className="form-select"
                    value={filter.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                  >
                    <option value="">All Types</option>
                    {roomTypes.map(type => (
                      <option key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Availability</label>
                  <select
                    className="form-select"
                    value={filter.availability}
                    onChange={(e) => handleFilterChange('availability', e.target.value)}
                  >
                    <option value="">All Rooms</option>
                    <option value="available">Available Only</option>
                    <option value="booked">Booked Only</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Sort By</label>
                  <div className="btn-group w-100" role="group">
                    <button
                      type="button"
                      className={`btn btn-outline-primary btn-sm ${sort.field === 'price' ? 'active' : ''}`}
                      onClick={() => handleSortChange('price')}
                    >
                      Price {sort.field === 'price' && (sort.direction === 'asc' ? '↑' : '↓')}
                    </button>
                    <button
                      type="button"
                      className={`btn btn-outline-primary btn-sm ${sort.field === 'name' ? 'active' : ''}`}
                      onClick={() => handleSortChange('name')}
                    >
                      Name {sort.field === 'name' && (sort.direction === 'asc' ? '↑' : '↓')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="row mb-3">
        <div className="col-12">
          <p className="text-muted">
            Showing {filteredAndSortedRooms.length} of {rooms.length} rooms
          </p>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="row">
        {filteredAndSortedRooms.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info text-center">
              <i className="fas fa-info-circle me-2"></i>
              No rooms found matching your criteria.
            </div>
          </div>
        ) : (
          filteredAndSortedRooms.map(room => (
            <div key={room.id} className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={room.image}
                  className="card-img-top"
                  alt={room.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title">{room.name}</h5>
                    <span className={`badge ${room.available ? 'bg-success' : 'bg-danger'}`}>
                      {room.available ? 'Available' : 'Booked'}
                    </span>
                  </div>
                  
                  <p className="card-text text-muted small mb-2">
                    <i className="fas fa-tag me-1"></i>
                    {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
                  </p>
                  
                  <p className="card-text flex-grow-1">{room.description}</p>
                  
                  <div className="mb-3">
                    <small className="text-muted d-block mb-1">Features:</small>
                    <div className="d-flex flex-wrap gap-1">
                      {room.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="badge bg-light text-dark">
                          {feature}
                        </span>
                      ))}
                      {room.features.length > 3 && (
                        <span className="badge bg-light text-dark">
                          +{room.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="text-primary mb-0">
                      ${room.price}<small className="text-muted">/night</small>
                    </h5>
                    <Link
                      to={`/rooms/${room.id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RoomList;
