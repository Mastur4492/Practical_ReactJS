import * as types from '../actions/types';

const initialState = {
  rooms: [],
  selectedRoom: null,
  loading: false,
  error: null,
  filter: {
    type: '',
    availability: '',
    features: [],
  },
  sort: {
    field: 'price',
    direction: 'asc',
  },
};

const roomReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.FETCH_ROOMS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    
    case types.FETCH_ROOMS_SUCCESS:
      return {
        ...state,
        loading: false,
        rooms: action.payload,
        error: null,
      };
    
    case types.FETCH_ROOMS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    
    case types.FETCH_ROOM_DETAILS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    
    case types.FETCH_ROOM_DETAILS_SUCCESS:
      return {
        ...state,
        loading: false,
        selectedRoom: action.payload,
        error: null,
      };
    
    case types.FETCH_ROOM_DETAILS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    
    case types.SET_ROOM_FILTER:
      return {
        ...state,
        filter: {
          ...state.filter,
          ...action.payload,
        },
      };
    
    case types.SET_ROOM_SORT:
      return {
        ...state,
        sort: action.payload,
      };
    
    default:
      return state;
  }
};

export default roomReducer;
