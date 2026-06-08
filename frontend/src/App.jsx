
import { RouterProvider } from 'react-router-dom'
import { router } from './app.route.jsx'
import './style/button.scss'


const App = () => {
  return (
    
    <RouterProvider router={router} />
   
  )
}

export default App