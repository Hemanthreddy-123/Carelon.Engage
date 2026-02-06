import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import Login from './pages/Login'
import Home from './pages/Home'
import MyActivities from './pages/MyActivities'
import Featured from './pages/Featured'
import Programs from './pages/Programs'
import Profile from './pages/Profile'
import Record from './pages/Record'
import SearchPage from './pages/SearchPage'
import MenuPage from './pages/MenuPage'
import ProgramDetails from './pages/ProgramDetails'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/following" element={<Home />} />
                <Route path="/my-activities" element={<MyActivities />} />
                <Route path="/featured" element={<Featured />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/program/:id" element={<ProgramDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/record" element={<Record />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/menu" element={<MenuPage />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>,
)
