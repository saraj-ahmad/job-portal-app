import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useContext } from "react";
import { JobCategories, JobLocations } from "../../public/cat/cat";
import { jobsData } from "../../public/cat/cat";
import { assets } from "../assets/assets";
import { AppContext } from "../context/appcontext";
import JobCard from "./jobcard";



const Joblisting = () => {

    const { isSearched, searchFilter } = useContext(AppContext)

    const [showFilter, setShowFilter] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)

   {/* const [selectedCategories, setSelectedCategories] = useState([])
    const [selectedLocations, setSelectedLocations] = useState([])

    const [filteredJobs, setFilteredJobs] = useState(jobsData)

    const handlecategoryChange = (catagory) => {
        setSelectedCategories(
            prev => prev.includes(catagory) ? prev.filter(c => c !== catagory) : [...prev, catagory]
        )

        const handleLocationChange = (Location) => {
            setSelectedLocations(
                prev => prev.includes(Location) ? prev.filter(c => c !== Location) : [...prev, Location]
            )

        }
        useEffect(() => {
            const matchesCategory = jobsData => selectedCategories.length === 0 || selectedCategories.includes(jobsData.category)
            const matchesLocation = jobsData => selectedLocations.length === 0 || selectedLocations.includes(jobsData.location)
            const matchesTitle = jobsData => searchFilter.title === "" || jobsData.title.toLowerCase().includes(searchFilter.title)
            const matchesSearchLocation = jobsData => searchFilter.location === "" || jobsData.location.toLowerCase().includes(searchFilter.location.toLowerCase())

            const newFilteredJobs = jobsData.slice().reverse().filter(
                jobsData => matchesCategory(jobsData) && matchesLocation(jobsData) && matchesTitle(jobsData) && matchesSearchLocation(jobsData)
            )

            setFilteredJobs(newFilteredJobs)
            setCurrentPage(1)

        }, [jobsData, selectedCategories.selectedLocations, searchFilter])
*/}
        return (
            <div className="container 2xl:px-20 mx-auto flex flex-col lg:flex-row max-lg:space-y-8 pu-8">
                {/*sidbar */}
                <div className="w-full lg:w-1/4 bg-white px-4">
                    {/*search filter from hero componnints */}
                    {
                        isSearched && (searchFilter.title !== "" || searchFilter.location !== "") && (<>
                            <h3 className="font-medium text-lg mb-4">current search</h3>
                            <div className="mb-4 text-gray-600">
                                {searchFilter.title && (
                                    <span className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">{searchFilter.title}</span>
                                )}
                                {searchFilter.location && (
                                    <span className=" ml-2 inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded">{searchFilter.location}</span>
                                )}

                            </div>
                        </>)
                    }
                    <button onClick={e => setShowFilter(prev => !prev)} className="px-6 py-1.5 rounded border border-gray-400 lg:hidden">
                        {showFilter ? "close" : "filters"}
                    </button>
                    {/*ccatagory filter */}
                    <div className={showFilter ? "" : "max-lg:hidden"}>
                        <h4 className="font-medium text-lg py-4 pt-14">search by catagory</h4>
                        <ul className="space-y-4 text-gray-600">
                            {
                                JobCategories.map((location, index) => (
                                    <li className="flex gap-3 items-center" key={index}>
                                        <input type="checkbox"
                                        //  onChange={() => handleLocationChange(location)}
                                          //  checked={selectedLocations.includes(location)}
                                        
                                        />
                                        {location}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    {/*location filter */}
                    <div className={showFilter ? "" : "max-lg:hidden"}>
                        <h4 className="font-medium text-lg py-4 pt-14"> Search By Location</h4>
                        <ul className="space-y-4 text-gray-600">
                            {
                                JobLocations.map((category, index) => (
                                    <li className="flex gap-3 items-center" key={index}>
                                        <input className="scale-125" type="checkbox"
                                         //  onChange={() => handlecategoryChange(category)}
                                           // checked={selectedCategories.includes(category)}
                                        />
                                        {category}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                </div>

                {/*job listing */}
                <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">
                    <h3 className="font-medium text-3xl py-2" id="job-list">  List Jobs  </h3>
                    <p className="mb-8"> get your deseired jobs from top companies</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {
                            jobsData.slice((currentPage - 1) * 6, currentPage * 6).map((job, index) => (
                                <JobCard key={index} job={job} />
                            ))}
                    </div>

                    {/*pagenition */}
                    {
                        jobsData.length > 0 && (
                            <div className="flex items-center justify-center space-x-2 mt-10">
                                <a href="# jobs-list">
                                  <img src={assets.amazon_logo} alt="" />
                                </a>
                                {Array.from({ length: Math.ceil(jobsData.length / 6) }).map((_, index) => (
                                    <a key={index} href="# jobs-list">
                                        <button onClick={() => setCurrentPage(index + 1)} className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded ${currentPage === index+1 ? bg-blue-100 text-blue-500 : text-gray-500}">{index + 1}</button>
                                    </a>
                                ))}
                                <a href="# jobs-list">
                                    <img src="" alt="" />//1.45
                                </a>
                            </div>
                        )}
                </section>

            </div >

        )
    }

export default Joblisting
