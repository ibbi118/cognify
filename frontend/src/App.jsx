import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCurrentUser } from './redux/slices/authSlice'
import { AppRoutes } from './routes/AppRoutes'
import Toast from './components/ui/Toast'
import { useSocket } from './hooks/useSocket'

const SocketInitializer = () => {
  useSocket()
  return null
}

function App() {
  const dispatch = useDispatch()
  const token = useSelector((s) => s.auth.token)

  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser())
    } else {
      dispatch({ type: 'auth/setInitialized' })
    }
  }, [dispatch, token])

  return (
    <>
      <SocketInitializer />
      <Toast />
      <AppRoutes />
    </>
  )
}

export default App
