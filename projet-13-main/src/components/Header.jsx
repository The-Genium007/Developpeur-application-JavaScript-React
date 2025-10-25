import { Link, useNavigate } from 'react-router-dom'
import '../styles/components/Header.scss'
import { useDispatch, useSelector } from 'react-redux'
import { selectUser, selectIsAuthenticated } from '../features/auth/authSelectors'
import { logout } from "../features/auth/authSlice";

export default function Header() {
  const user = useSelector(selectUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const displayName = user?.firstName || user?.lastName || user?.email || ''

  const handleSignOut = (e) => {
    e.preventDefault()
    dispatch(logout())
    navigate('/', { replace: true })
  }

  return (
    <nav className="main-nav">
      <Link className="main-nav-logo" to="/">
        <img
          className="main-nav-logo-image"
          src="/img/argentBankLogo.png"
          alt="Argent Bank Logo"
        />
        <h1 className="sr-only">Argent Bank</h1>
      </Link>
      <div>
        {isAuthenticated ? (
          <>
            <Link className="main-nav-item" to="/user">
              <i className="fa fa-user-circle"></i>
              {` ${displayName}`}
            </Link>
            <Link className="main-nav-item" to="/" onClick={handleSignOut}>
              <i className="fa fa-sign-out"></i> Sign Out
            </Link>
          </>
        ) : (
          <Link className="main-nav-item" to="/sign-in">
            <i className="fa fa-user-circle"></i> Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
