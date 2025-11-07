import React from "react";
import Home from "./Home";

const Project = () => {
    return(
        <React.Fragment>
            <Home />
              <section className="image006">
            <div className="logos ">
                <h1 className=" para0p">Our Projects</h1>
            </div>
        </section>
        <section className="mt-5">
            <h1 className="para123 text-center">Some of our awesome project</h1>
           <div className="container mt-5">
             <div className="row">
                <div className="col-lg-4 col-md-6">
                    <img src="/public/Images/Illustration/project1.jpg" alt="" className="img-fluid" />
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project2.jpg" alt="" className="img-fluid"/>
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project3.jpg" alt="" className="img-fluid" />
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project4.jpg" alt="" className="img-fluid"/>
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project5.jpg" alt="" className="img-fluid" />
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project6.jpg" alt="" className="img-fluid" />
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project7.jpg" alt="" className="img-fluid"/>
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project8.jpg" alt="" className="img-fluid"/>
                </div>
                <div  className="col-lg-4 col-md-6 mt-2">
                    <img src="/public/Images/Illustration/project9.jpg" alt="" className="img-fluid"/>
                </div>
            </div>
           </div>
        </section>
         <footer className="container-fluid mt-5 img008">
                <div className="row pt-5 ">
                    <div className="col-lg-3 pt-5">
                        <div>
                            <img src="/public/Images/Illustration/logo (10).png" alt="" />
                        </div>
                        <div className="mt-3">
                            <p className="para09">Get the breathing space now, and we’ll extend your term at the other end</p>
                        </div>
                        <div className="d-flex ">
                            <a href="" className="nav rounded-5 border border-2 px-1"><i class="bi bi-facebook"></i></a>
                            <a href="" className="nav  rounded-5 border border-2 px-1"><i class="bi bi-instagram"></i></a>
                            <a href="" className="nav  rounded-5 border border-2 px-1"><i class="bi bi-linkedin"></i></a>
                            <a href="" className="nav  rounded-5 border border-2 px-1"><i class="bi bi-youtube"></i></a>
                        </div>
                    </div>

                    <div className="col-lg-3">
                        <h1 className="para07">Services</h1>
                        <a href="" className="nav-link para01 fs-5">Lawn removal</a>
                        <a href="" className="nav-link para01 fs-5">Landscaping</a>
                        <a href="" className="nav-link para01 fs-5">Planting</a>
                        <a href="" className="nav-link para01 fs-5">Watering</a>
                    </div>

                    <div className="col-lg-3 ">
                        <h1 className="para07" >Navigation</h1>
                        <a href="" className="nav-link para01 fs-5">Home</a>
                        <a href="" className="nav-link para01 fs-5">Services</a>
                        <a href="" className="nav-link para01 fs-5">About</a>
                        <a href="" className="nav-link para01 fs-5">Projects</a>
                        <a href="" className="nav-link para01 fs-5">Contact</a>
                    </div>

                    <div className="col-lg-3">
                        <h3 className="para07">Contact us</h3>
                        <a href="" className=" para01 fs-5">consulto98@gmail.com</a>
                        <a href="" className="nav-link para01 fs-5">76/A, Green road, NYC</a>
                        <a href="" className="para02">(80) 783 367-3904</a>
                    </div>

                </div>
                <section className=""></section>

            </footer>
        </React.Fragment>
        

    )
}
export default Project;