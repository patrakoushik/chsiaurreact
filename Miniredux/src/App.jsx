import Login from "./components/Login"
import Profile from "./components/Pro.jsx"
import UsercontextProvider from "./Contexts/UsercontextProvider"
const App = () => {
  return (
    <UsercontextProvider>
     <Login/>
     <Profile/>
    </UsercontextProvider>
  )
}

export default App