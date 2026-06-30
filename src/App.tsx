import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Auth from './pages/Auth'
import Onboarding from './pages/Onboarding'
import Account from './pages/Account'

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path='/profile' element={<Profile />} />
      <Route path='/auth' element={<Auth />} />
      <Route path='/onboarding/:pathname' element={<Onboarding />} />
      <Route path='/account/:pathname' element={<Account />} />
    </Routes>
  )
}

export default App
