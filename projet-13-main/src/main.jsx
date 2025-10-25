import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/index.scss'
import App from './App.jsx'
import { store } from './app/store';
import { Provider } from "react-redux";


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
