import React from 'react';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Login from './pages/Login';
import Registration from './pages/Registration';
import ClientDashboard from './components/clientDashboard';
import ReferralDashboard from './components/ReferralDashboard';
import UserProfile from './components/UserProfile';

const App = () => {
    return (
        <Router>
            {/* The Routes component handles switching between pages based on the URL */}
            <Routes>
                {/* Route for the Login page (accessible via /login) */}
                <Route path="/login" element={<Login />} />
                
                {/* Route for the Registration page (accessible via /register) */}
                <Route path="/register" element={<Registration />} />

                {/* ✅ Client Dashboard Route */}
                <Route path="/dashboard" element={<ClientDashboard />} />
                <Route path="/referral-dashboard" element={<ReferralDashboard />} />

                {/* ✅ Common User Profile Route */}
                <Route path="/profile" element={<UserProfile />} />
            </Routes>
        </Router>
    );
};

export default App;