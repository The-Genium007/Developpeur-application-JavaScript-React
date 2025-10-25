import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import User from './pages/User'
import Transactions from './pages/Transactions'
import ProtectedRoute from './routes/ProtectedRoute'
import DevModeBanner from './components/DevModeBanner'

// Layout qui calcule le nom à afficher en fonction de la route
function Layout() {
  const location = useLocation()
  const userName = location.pathname === '/user' ? 'Tony' : undefined
  return (
    <>
      <Header userName={userName} />
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        {/* Groupe de routes privées */}
        <Route element={<ProtectedRoute />}>
          <Route path="/user" element={<User />} />
          <Route path="/transactions" element={<Transactions />} />
        </Route>
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
      <DevModeBanner />
    </BrowserRouter>
  )
}
