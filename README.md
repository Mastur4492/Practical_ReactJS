# Hotel Management System

A comprehensive hotel management web application built with React, Vite, Redux, and Bootstrap. Features room booking, reservation management, and user authentication.

## 🌟 Features

- **Room Management**: Browse and view detailed information about hotel rooms
- **Booking System**: Easy-to-use reservation form with date selection and guest management
- **Reservation Management**: View, edit, and cancel existing reservations
- **User Authentication**: Multiple authentication methods including Firebase Google Sign-In
- **Social Login**: Secure Google authentication with Firebase
- **Responsive Design**: Mobile-friendly interface using Bootstrap
- **Filtering & Sorting**: Advanced room filtering by type, availability, and features
- **Real-time Updates**: Dynamic room availability updates

## 🛠️ Technologies Used

- **Frontend**: React 19+ with JSX
- **Build Tool**: Vite
- **State Management**: Redux with Redux Thunk
- **Routing**: React Router DOM
- **UI Framework**: Bootstrap 5
- **Icons**: Font Awesome
- **HTTP Client**: Axios
- **Mock Backend**: JSON Server
- **Authentication**: Firebase Auth with Google Sign-In

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the JSON Server (mock backend):
```bash
npm run server
```
This will start the JSON Server on `http://localhost:3002`

3. In a new terminal, start the React development server:
```bash
npm run dev
```
This will start the React app on `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON Server on port 3002
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Home.jsx         # Landing page
│   ├── Navbar.jsx       # Navigation component
│   ├── RoomList.jsx     # Room listing with filters
│   ├── RoomDetails.jsx  # Detailed room view
│   ├── ReservationForm.jsx  # Booking form
│   ├── ReservationList.jsx  # Reservation management
│   ├── Login.jsx        # Authentication
│   └── PrivateRoute.jsx # Route protection
├── firebase/            # Firebase configuration
│   └── config.js       # Firebase setup and auth config
├── redux/               # Redux store setup
│   ├── actions/         # Action creators
│   ├── reducers/        # Reducers
│   └── store.js         # Store configuration
├── services/            # API services
│   └── api.js          # Axios configuration
├── App.jsx             # Main app component
├── App.css             # Custom styles
└── main.jsx           # App entry point
```

## 🎯 Key Features Explained

### Room Management
- **RoomList**: Displays all rooms with filtering and sorting options
- **RoomDetails**: Shows detailed room information with booking capability
- **Features**: Room type filtering, availability status, price sorting

### Reservation System
- **ReservationForm**: Handles new bookings with validation
- **ReservationList**: Manages existing reservations (view/edit/cancel)
- **Features**: Date validation, price calculation, guest management

### Authentication
- **Login**: Simple authentication with demo credentials
- **PrivateRoute**: Protects reservation-related routes
- **Features**: Persistent login state, session management

### State Management
- **Redux Store**: Centralized state management
- **Actions**: Async operations with Redux Thunk
- **Reducers**: Handle rooms, reservations, and auth state

## 🔐 Authentication

### Traditional Login
**Demo Credentials:**
- Username: `admin`
- Password: `password`

### Firebase Google Sign-In
The application now includes Firebase Authentication with Google Sign-In integration. To set this up:

1. **Firebase Setup**: Follow the instructions in `FIREBASE_SETUP.md` to configure Firebase
2. **Google Sign-In**: Click the "Sign in with Google" button on the login page
3. **Automatic Authentication**: Users are automatically authenticated and redirected
4. **Seamless Logout**: Sign out functionality works for both authentication methods

**Features:**
- ✅ Google OAuth integration
- ✅ Persistent authentication state
- ✅ Automatic user data sync
- ✅ Secure token management
- ✅ Cross-session authentication

The app supports both traditional login (for demo purposes) and modern Firebase authentication.

## 📱 API Endpoints

The JSON Server provides the following endpoints:

- `GET /rooms` - Get all rooms
- `GET /rooms/:id` - Get specific room
- `PUT /rooms/:id` - Update room (for availability)
- `GET /reservations` - Get all reservations
- `POST /reservations` - Create new reservation
- `PUT /reservations/:id` - Update reservation
- `DELETE /reservations/:id` - Delete reservation

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Bootstrap Components**: Cards, forms, buttons, navbar
- **Font Awesome Icons**: Professional iconography
- **Hover Effects**: Interactive UI elements
- **Loading States**: Spinner components during API calls
- **Error Handling**: User-friendly error messages

## 🚀 Getting Started

1. Start both servers:
   ```bash
   # Terminal 1: Start JSON Server
   npm run server
   
   # Terminal 2: Start React app
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:5173`

3. Browse rooms without authentication, or login to make reservations

4. Test the booking system:
   - Click "View Details" on any available room
   - Click "Book Now" (login required)
   - Fill out the reservation form
   - View your reservations in "My Reservations"

## 📝 Development Notes

- The app uses modern React hooks and functional components
- Redux is configured with Redux Thunk for async operations
- All components are responsive and mobile-friendly
- The JSON Server data persists in `db.json`
- Authentication state persists in localStorage

## 🔄 Future Enhancements

- Real backend integration
- Payment processing
- Email notifications
- Advanced search and filters
- Room availability calendar
- User registration
- Admin dashboard
- Multi-language support

## 🐛 Troubleshooting

**JSON Server not starting?**
- Make sure port 3002 is available
- Check if `db.json` exists in the root directory

**Login not working?**
- Use the demo credentials: admin/password
- Clear localStorage if needed

**API errors?**
- Ensure JSON Server is running on port 3002
- Check network connectivity

---

Built with ❤️ using React, Redux, and Bootstrap
