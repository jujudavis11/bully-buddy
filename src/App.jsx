import { useState } from 'react'
import EmotionGate from './screens/EmotionGate'
import CrisisScreen from './screens/CrisisScreen'
import HomeScreen from './screens/HomeScreen'
import MascotPreview from './screens/MascotPreview'
import MoodChatScreen from './screens/MoodChatScreen'
import SplashScreen from './screens/SplashScreen'
import './index.css'

export default function App() {
  const [screen, setScreen] = useState(() =>
    localStorage.getItem('pax_visited') ? 'home' : 'splash'
  )
  const [screenProps, setScreenProps] = useState({})

  const navigate = (screenName, props = {}) => {
    if (screen === 'splash') localStorage.setItem('pax_visited', '1')
    setScreenProps(props)
    setScreen(screenName)
  }

  return (
    <>
      {screen === 'splash'   && <SplashScreen   navigate={navigate} />}
      {screen === 'mascot'   && <MascotPreview  navigate={navigate} />}
      {screen === 'gate'     && <EmotionGate    navigate={navigate} />}
      {screen === 'crisis'   && <CrisisScreen   navigate={navigate} />}
      {screen === 'home'     && <HomeScreen     navigate={navigate} />}
      {screen === 'moodchat' && <MoodChatScreen navigate={navigate} {...screenProps} />}
    </>
  )
}
