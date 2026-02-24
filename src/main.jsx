import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import store from './redux/store'
import App from './App'
import UserContext from './context/UserContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <UserContext>
      <App />
    </UserContext>
  </Provider>
)
