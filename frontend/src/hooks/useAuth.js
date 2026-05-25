import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, isAuthenticated, isLoading, isInitialized, error } =
    useSelector((s) => s.auth)

  const handleLogout = () => dispatch(logout())

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    isInitialized,
    error,
    logout: handleLogout,
  }
}
