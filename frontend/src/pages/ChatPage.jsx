import Sidebar from '../components/sidebar/Sidebar'
import ChatWindow from '../components/chat/ChatWindow'
import ChatHeader from '../components/layout/ChatHeader'
import MobileSidebar from '../components/layout/MobileSidebar'

const ChatPage = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-base">
      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      <MobileSidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Mobile header */}
        <ChatHeader />

        {/* Chat window */}
        <ChatWindow />
      </div>
    </div>
  )
}

export default ChatPage
