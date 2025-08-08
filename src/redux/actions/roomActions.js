import { roomsApi } from '../../services/api';
import * as types from './types';

// Fetch all rooms
export const fetchRooms = () => {
  return async (dispatch) => {
    dispatch({ type: types.FETCH_ROOMS_REQUEST });
    try {
      const response = await roomsApi.getAllRooms();
      dispatch({
        type: types.FETCH_ROOMS_SUCCESS,
        payload: response.data,
      });
    } catch (error) {
      dispatch({
        type: types.FETCH_ROOMS_FAILURE,
        payload: error.message,
      });
    }
  };
};

// Fetch room details
export const fetchRoomDetails = (roomId) => {
  return async (dispatch) => {
    dispatch({ type: types.FETCH_ROOM_DETAILS_REQUEST });
    try {
      const response = await roomsApi.getRoomById(roomId);
      dispatch({
        type: types.FETCH_ROOM_DETAILS_SUCCESS,
        payload: response.data,
      });
    } catch (error) {
      dispatch({
        type: types.FETCH_ROOM_DETAILS_FAILURE,
        payload: error.message,
      });
    }
  };
};

// Set room filter
export const setRoomFilter = (filter) => ({
  type: types.SET_ROOM_FILTER,
  payload: filter,
});

// Set room sort
export const setRoomSort = (sort) => ({
  type: types.SET_ROOM_SORT,
  payload: sort,
});
