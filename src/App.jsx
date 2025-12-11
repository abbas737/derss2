import Navigator from "./components/Navigator"
import Loading from "./components/Loading"
import { useTokens } from "./stores/tokenStore"
import "./Locales/i18n.js"

const App = () => {
  const {loading} = useTokens()
  return (
    <div className={`w-full h-full relative ${loading ? "h-screen overflow-hidden" : ""}`}>
      {loading && <Loading />}
    <Navigator/>
    </div>
    
  )
}

export default App
