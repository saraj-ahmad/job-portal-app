import React from "react";
import {useNavigate} from'react-router-dom'
const JobCard = ({job})=>{

const navigate = useNavigate()
 

return(
    <div className="border p-6 shadow rounded">
        <div className="flex justify-between items-center">
            <img className="h-7" src="c.svg" alt="" />
        </div>
        <h4 className="font-medium text-xl mt-3">{job.title}</h4>
        <div className="flex items-center gap-3 mt-2 text-xs">
            <span className="bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">job.location</span>
            <span className="bg-red-50 border border-red-200 px-4 py-1.5 rounded">job.level</span>
        </div>
        <p className="text-gray-500 text-sm mt-4" >We are seeking a highly skilled Full Stack Developer to join our dynamic and innovative team. The ideal candidate will have a passion for developing scalable web applications and working across 
        the entire technology stack, including front-end and back-end d</p>
        <div className="mt-4 flex gap-4 text-sm">
            <button onClick={()=>{navigate('applyjob/${job._id}'); scrollTo(0,0)}} className="bg-blue-600 text-white px-4 py-2 rounded">Apply now</button>
            <button onClick={()=>{navigate('applyjob/${job._id}'); scrollTo(0,0)}} className="text-gray-500 border border-gray-500 rounded px-4 py-2">Lern more</button>
        </div>
    </div>
)

}
export default JobCard