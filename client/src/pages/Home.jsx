import React, { useContext } from 'react';
import AppDownload from '../componints/appdownload';
import Footer from '../componints/footer';
import Hero from '../componints/hero';
import Joblisting from '../componints/joblisting';
import Novbar from '../componints/Novbar';
import { AppContext } from '../context/appcontext';



const Home = () => {

    const {appTheme} = useContext(AppContext);

    console.log(appTheme)

    return(
        <div>
        <Novbar />
        <Hero/>
        <Joblisting />
        <AppDownload/>
        <Footer/>
        </div>
    )
}
export default Home;