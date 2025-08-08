import { reservationsApi, roomsApi } from '../../services/api';
import * as types from './types';

// Fetch all reservations
export const fetchReservations = () => {
  return async (dispatch) => {
    dispatch({ type: types.FETCH_RESERVATIONS_REQUEST });
    try {
      const response = await reservationsApi.getAllReservations();
      dispatch({
        type: types.FETCH_RESERVATIONS_SUCCESS,
        payload: response.data,
      });
    } catch (error) {
      dispatch({
        type: types.FETCH_RESERVATIONS_FAILURE,
        payload: error.message,
      });
    }
  };
};

// Create reservation
export const createReservation = (reservationData) => {
  return async (dispatch) => {
    dispatch({ type: types.CREATE_RESERVATION_REQUEST });
    try {
      // First, update room availability
      await roomsApi.updateRoom(reservationData.roomId, { available: false });
      
      // Create reservation
      const response = await reservationsApi.createReservation({
        ...reservationData,
        id: Date.now(), // Simple ID generation
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      });
      
      dispatch({
        type: types.CREATE_RESERVATION_SUCCESS,
        payload: response.data,
      });
      
      // Refresh rooms list to update availability
      dispatch({ type: types.FETCH_ROOMS_REQUEST });
      const roomsResponse = await roomsApi.getAllRooms();
      dispatch({
        type: types.FETCH_ROOMS_SUCCESS,
        payload: roomsResponse.data,
      });
      
      return response.data;
    } catch (error) {
      dispatch({
        type: types.CREATE_RESERVATION_FAILURE,
        payload: error.message,
      });
      throw error;
    }
  };
};

// Update reservation
export const updateReservation = (reservationId, reservationData) => {
  return async (dispatch) => {
    dispatch({ type: types.UPDATE_RESERVATION_REQUEST });
    try {
      const response = await reservationsApi.updateReservation(reservationId, reservationData);
      dispatch({
        type: types.UPDATE_RESERVATION_SUCCESS,
        payload: response.data,
      });
      return response.data;
    } catch (error) {
      dispatch({
        type: types.UPDATE_RESERVATION_FAILURE,
        payload: error.message,
      });
      throw error;
    }
  };
};

// Delete reservation
export const deleteReservation = (reservationId, roomId) => {
  return async (dispatch) => {
    dispatch({ type: types.DELETE_RESERVATION_REQUEST });
    try {
      // First, update room availability
      await roomsApi.updateRoom(roomId, { available: true });
      
      // Delete reservation
      await reservationsApi.deleteReservation(reservationId);
      
      dispatch({
        type: types.DELETE_RESERVATION_SUCCESS,
        payload: reservationId,
      });
      
      // Refresh rooms list to update availability
      dispatch({ type: types.FETCH_ROOMS_REQUEST });
      const roomsResponse = await roomsApi.getAllRooms();
      dispatch({
        type: types.FETCH_ROOMS_SUCCESS,
        payload: roomsResponse.data,
      });
      
    } catch (error) {
      dispatch({
        type: types.DELETE_RESERVATION_FAILURE,
        payload: error.message,
      });
      throw error;
    }
  };
};
