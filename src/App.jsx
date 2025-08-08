import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { useDispatch } from 'react-redux';
import store from './redux/store';
import { checkAuthStatus } from './redux/actions/authActions';

// Import components
import Navbar from './components/Navbar';
import Home from './components/Home';
import RoomList from './components/RoomList';
import RoomDetails from './components/RoomDetails';
import RoomManagement from './components/RoomManagement';
import ReservationList from './components/ReservationList';
import Login from './components/Login';
import PrivateRoute from './components/PrivateRoute';

// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// Font Awesome (you may need to add this to your HTML head or install separately)
import './App.css';

function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Check if user is already logged in on app start
    dispatch(checkAuthStatus());
  }, [dispatch]);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<RoomList />} />
            <Route path="/rooms/:id" element={<RoomDetails />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/reservations" 
              element={
                <PrivateRoute>
                  <ReservationList />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/manage-rooms" 
              element={
                <PrivateRoute>
                  <RoomManagement />
                </PrivateRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
