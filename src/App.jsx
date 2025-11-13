import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { useState } from 'react'

import Layout from './components/Layout/Layout.jsx'
import Login from './pages/Login.jsx'
import HR from './pages/HR.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
    <Router> 
      <Layout> 
     
      
      <Routes>
        <Route path="/" element={<h1 className="text-3xl font-bold text-center">Hello world!</h1>} />
        <Route path="/employee" element={<h1 className="text-3xl ">employee</h1>} />
        <Route path="/HR" element={<HR /> } />
        <Route path="/login" element={<Login />} />
      </Routes>

        </Layout>
      </Router>
         <div className="mt-20">


    </div>
  
    </>
  )
}

export default App
