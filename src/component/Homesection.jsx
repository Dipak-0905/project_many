import React from "react";
import Slider from "react-slick";
import { Route, Routes, Link, NavLink } from "react-router";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Homesection.css"
import Home from "./Home"

const Homesection = () => {
    const settings = {
        infinite: false,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,

                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
        <React.Fragment>
            <Home />
            <section className="Topimage">
                <section className="carousel slide pt-5 " data-bs-ride="carousel" id="myslider">
                    <div className="carousel-indicators ">
                        <button type="button" data-bs-target="#myslider" data-bs-slide-to="0" className="active"></button>
                        <button type="button" data-bs-target="#myslider" data-bs-slide-to="1"></button>

                    </div>

                    <div className="carousel-inner ">
                        <div className="carousel-item active heading1">
                            <div className="">
                                <h1 className="heading  text-center  text-light">We provide best gardening service</h1>
                                <p className="para1 text-center text-light">Trust The Grounds Guys professionals to take care of your commercial or residential grounds</p>
                            </div>

                        </div>
                        <div className="carousel-item heading1">
                            <div className="">
                                <h1 className="heading text-center  text-light">We provide best gardening service</h1>
                                <p className="para1 text-center text-light">Trust The Grounds Guys professionals to take care of your commercial or residential grounds</p>
                            </div>

                        </div>
                        <button type="button" data-bs-target="#myslider" className="carousel-control-prev" data-bs-slide="prev">

                        </button>

                        <button type="button" data-bs-target="#myslider" className="carousel-control-next" data-bs-slide="next">
                        </button>
                    </div>

                </section>
                <div className="text-center">
                    <a href="" className="text-center hero-btn">View Our Services</a>
                </div>
            </section>

            <section className="container-fluid categories">
                <div className="container  ">
                    <div className="row text-center  ">
                        <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6 single-cat   ">
                            <img src="/public/Images/Illustration/services1 (1).svg" alt="" className="img-fluid" />
                            <p className="fs-5">Landspacping</p>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6 single-cat">
                            <img src="/public/Images/Illustration/services1 (1).svg" alt="" className="img-fluid" />
                            <p className="fs-5">Planting</p>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6 single-cat">
                            <img src="/public/Images/Illustration/download (2).svg" alt="" />
                            <p className="fs-5">Watering</p>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6 single-cat">
                            <img src="/public/Images/Illustration/services3 (1).svg" alt="" />
                            <p className="fs-5">Fence</p>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6 single-cat">
                            <img src="/public/Images/Illustration/services4 (1).svg" alt="" />
                            <p className="fs-5">Removing</p>
                        </div>
                        <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6 single-cat">
                            <img src="/public/Images/Illustration/services5 (1).svg" alt="" />
                            <p className="fs-5">Lawn Moving</p>
                        </div>
                    </div>
                </div>
                <div className="text-center mt-5">
                    <p className="para4">Check out our list of service for your garden anda
                        <a href="" className="anchor2"> get free quote</a>
                    </p>
                </div>
            </section>


            <section className="container-fluid mt-5 color2">
                <div className="container">
                    <div className="row p-3 ">
                        <div className="col-lg-6 mt-5">
                            <h1 className="text-light para0">We have been designing gardens since 1990</h1>
                            <p className="text-light para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis. Aenean placerat ipsum ut velit elementum, in sodales tellus viverra. Phasellus vestibulum, ex non lobortis faucibus.</p>
                            <img src="/public/Images/Illustration/about1.jpg" alt="" className="img-fluid" />
                        </div>
                        <div className="col-lg-6 mt-5">
                            <h3 className="text-light para07">Our Mission</h3>
                            <p className="text-light para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis.</p>
                            <div>
                                <h3 className="text-light para07">Our Mission</h3>
                                <p className="text-light para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis.</p>
                                <div className="link " >
                                    <a href="" className="nav-link p-3">Learn More About Us</a>
                                </div>
                                <div className="mt-5">
                                    <img src="/public/Images/Illustration/about2.jpg" alt="" className=" mt-5 img-fluid" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="container mt-2">
                <div className="row">
                    <div className="col-lg-4 col-md-6 border border-1">
                        <div className="mt-3">
                            <img src="/public/Images/Illustration/check (1).png" alt="" className="img1 img-fluid" />
                        </div>
                        <a href="#" className="anchor2 text-decoration-none fs-3">We prefer quality first</a>
                        <p className="para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis.</p>
                    </div>
                    <div className="col-lg-4  col-md-6 border border-1">
                        <div className="mt-3">
                            <img src="/public/Images/Illustration/check (1).png" alt="" className="img1" />
                        </div>
                        <a href="#" className="anchor2 text-decoration-none fs-3">We prefer quality first</a>
                        <p className="para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis.</p>
                    </div>
                    <div className="col-lg-4 col-md-6 border border-1">
                        <div className="mt-3">
                            <img src="/public/Images/Illustration/check (1).png" alt="" className="img1" />
                        </div>
                        <a href="#" className="anchor2 text-decoration-none fs-3">We prefer quality first</a>
                        <p className="para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis.</p>
                    </div>
                </div>
            </section>



            <section className=" mt-5">
                <div className=" container p-3  mt-5">
                    <h1 className="text-center para07">Feature Projects</h1>
                    <div className="mt-5">
                        <Slider {...settings}>
                            <div>
                                <img src="/public/Images/Illustration/project1.jpg" alt="" className="img-fluid" />
                            </div>
                            <div>
                                <img src="/public/Images/Illustration/project2.jpg" alt="" className="img-fluid" />
                            </div>
                            <div>
                                <img src="/public/Images/Illustration/project3.jpg" alt="" className="img-fluid" />
                            </div>
                            <div>
                                <img src="/public/Images/Illustration/project3.jpg" alt="" className="img-fluid" />
                            </div>
                            <div>
                                <img src="/public/Images/Illustration/project1.jpg" alt="" className="img-fluid" />
                            </div>
                        </Slider>

                    </div>
                </div>
            </section>

            <section className="container">
                <div className="row">
                    <div className="col-lg-4 col-md-6">
                        <img src="/public/Images/Illustration/visit_bg.jpg" alt="" className="img-fluid oppo" />
                    </div>
                    <div className="col-lg-4 col-md-6 demo ">

                        <div className="slider-container">
                            <div>
                                <h3 className="para07">Our Commitment</h3>
                                <p className="para09">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi sollicitudin ante nisl, non feugiat null fermentum lobortis. Aenean placerat ipsum ut velit elementum, in sodales tellus viverra. Phasellus vestibulum, ex non lobortis faucibus, odio nibh luctus massa, id volutpat risus nibh ac felis.</p>
                            </div>



                            <div className="d-flex">
                                <div>
                                    <img src="/public/Images/Illustration/testimonial.png" alt="" />
                                </div>
                                <div>
                                    <div class="founder-text px-4 mt-3">
                                        <span>Reuben Sandwich</span>
                                        <p >CEO of Gardening</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-center ">
                            <button className="button2 para09 text-light">View Source</button>
                        </div>






                    </div>
                    <div className="col-lg-4 col-md-12 mt-5">
                        <h1 className="para07">Get Free Quote</h1>

                        <form action="" className="mt-5">
                            <div>
                                <input type="text" placeholder="Your name" className="form-control rounded-4" />
                            </div>
                            <div className="mt-3">
                                <input type="text" placeholder="Email" className="form-control rounded-4" />
                            </div>
                            <div className="mt-3">
                                <input type="text" placeholder="Landscaping" className="form-control rounded-4" />
                            </div>
                            <div className="mt-3">
                                <input type="text" placeholder="Message`" className="form-control  rounded-4" />
                            </div>
                        </form>
                        <div className="mt-3">
                            <button className="oppos para09 text-light">Send Request</button>
                        </div>
                    </div>


                </div>


            </section>

            <footer className="container-fluid mt-5 img008">
                <div className="row pt-5 ">
                    <div className="col-lg-3">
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
export default Homesection;