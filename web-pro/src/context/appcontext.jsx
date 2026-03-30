import { createContext ,useState } from "react";
import React from "react";


export const AppContext = createContext()
export const AppContextProvider = (Props) => {

    const [appTheme, setAppTheme] = useState('dark')

    const [searchFilter, setSearchFilter] = useState({
        title:'',
        location:''
    })

const [isSearched ,setIsSearched] = useState(false)
const [showRecruiterLogin,setShowRecruiterLogin] = useState (false)

    const value = {
 
setSearchFilter,searchFilter,
isSearched, setIsSearched, appTheme,
showRecruiterLogin,setShowRecruiterLogin,

    }
    return (<AppContext.Provider value={value}>
        {Props.children}
    </AppContext.Provider>)
}