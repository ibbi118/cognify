import { useDispatch, useSelector } from 'react-redux'
import { setMobileSidebarOpen } from '../../redux/slices/uiSlice'
import Sidebar from '../sidebar/Sidebar'

const MobileSidebar = () => {
  const dispatch = useDispatch()
  const isOpen = useSelector((s) => s.ui.mobileSidebarOpen)

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black bg-opacity-60 md:hidden"
        onClick={() => dispatch(setMobileSidebarOpen(false))}
      />
      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 z-50 md:hidden">
        <Sidebar mobile />
      </div>
    </>
  )
}

export default MobileSidebar
