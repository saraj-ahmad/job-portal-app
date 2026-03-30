import React from 'react'
import { useContext } from 'react'
import { Route,Routes} from 'react-router-dom'
import RecruiterLogin from './componints/recruterlogin'
import { AppContext } from './context/appcontext'
import Addjob from './pages/addjob'
import Application from './pages/application'
import Applyjob from './pages/applyjob'
import Dashboard from './pages/dashboard'
import Home from './pages/Home'
import Managejob from './pages/managejob'
import Viewapplication from './pages/viewapplication'
import'quill/dist/quill.snow.css'


const App = () =>{
    const {showRecruiterLogin}= useContext(AppContext)
    return(
        <div>
            {showRecruiterLogin && <RecruiterLogin/> }
            <Routes>
            <Route path='/' element={<Home />}/>    
            <Route path='/Application' element={<Application />}/> 
            <Route path='/Applyjob/:id' element={<Applyjob />}/> 
            <Route path='/dashboard' element={<Dashboard/>}>
                <Route path='add-job' element={<Addjob />} />
                <Route path='manage-jobs' element={<Managejob />} />
                <Route path='view-application' element={<Viewapplication />} />
            </Route>
            </Routes>
            </div>
    )
}

export default App;