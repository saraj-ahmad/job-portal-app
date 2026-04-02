import React from "react";

const AppDownload = ()=>{
    return(
        <div className="container px-4 2xl:px-20 mx-auto my-20">
            <div>
                <div>
                    <h1 className="text-2xl sm:text-4xl font-bold mb-8 max-w-md">AppDownload mobile app for beteer expreince</h1>
                </div>
                <div className="flex gap-4">
                    <a href="#" className="inline-block">
                        <img className="h-12" src="assetsplaystore" alt="" />
                    </a>
                    <a href="#" className="inline-block">
                        <img className="h-12" src="assets app store" alt="" />
                        </a>
                </div>
            </div>
            <img className =" w-80 right-0 bottom-0 mr-32 max-lg:hidden" src="app.png" alt="" />
        </div>
    )
}
export default AppDownload