import React from "react";
import ReactDOM from "react-dom/client"
import { Link } from "react-router";
// import About from "./About";




const Home = () =>{
    return(
        <React.Fragment>
         <section className="mt-2 ">
                <div className="">
                    <div>
                        <nav className="navbar navbar-expand-lg import">
                            <div className="container import  ">
                                <img src="/public/Images/Illustration/logo (10).png" alt="" className=""/>
                                <button type="button" className="navbar-toggler border border-0 " data-bs-target="#mymenu" data-bs-toggle="collapse">
                                    <span className="navbar-toggler-icon"></span>
                                </button>

                                <nav className="navbar navbar-collapse" id="mymenu">
                                    <ul className="navbar-nav nav-underline ms-auto w-100 justify-content-evenly mt-3 px-2 ">
                                                         <li className="nav-item">
                                                             <Link className="nav-link" to="/">Home</Link>
                                                         </li>
                                                         <li className="nav-item">
                                                             <Link className="nav-link" to="/Services">Services</Link>
                                                         </li>
                                                         <li className="nav-item">
                                                             <Link className="nav-link" to="/about">About</Link>
                                                         </li>
                                                         <li className="nav-item">
                                                             <Link className="nav-link" to="/project">Project</Link>
                                                         </li>
                                                          <li className="nav-item">
                                                             <Link className="nav-link" to="/contact">Contact</Link>
                                                         </li>
                                        <li className="nav-item search"><div className="search1"><i class="bi bi-search"></i></div></li>
                                        <li className="nav-item">
                                            <div className="link">
                                                <a href="#" className="nav-link  text-light p-3 ">Get Free Quote</a>
                                            </div></li>
                                    </ul>
                                </nav>
                            </div>
                        </nav>
                    </div>


                </div>
        </section>

       
        </React.Fragment>

    )
};
export default Home ;
