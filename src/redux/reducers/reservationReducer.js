import * as types from '../actions/types';

const initialState = {
  reservations: [],
  loading: false,
  error: null,
};

const reservationReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.FETCH_RESERVATIONS_REQUEST:
    case types.CREATE_RESERVATION_REQUEST:
    case types.UPDATE_RESERVATION_REQUEST:
    case types.DELETE_RESERVATION_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    
    case types.FETCH_RESERVATIONS_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: action.payload,
        error: null,
      };
    
    case types.CREATE_RESERVATION_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: [...state.reservations, action.payload],
        error: null,
      };
    
    case types.UPDATE_RESERVATION_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: state.reservations.map(reservation =>
          reservation.id === action.payload.id ? action.payload : reservation
        ),
        error: null,
      };
    
    case types.DELETE_RESERVATION_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: state.reservations.filter(
          reservation => reservation.id !== action.payload
        ),
        error: null,
      };
    
    case types.FETCH_RESERVATIONS_FAILURE:
    case types.CREATE_RESERVATION_FAILURE:
    case types.UPDATE_RESERVATION_FAILURE:
    case types.DELETE_RESERVATION_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    
    default:
      return state;
  }
};

export default reservationReducer;
