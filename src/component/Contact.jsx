import React from "react";
import Home from "./Home";

const Contact = () => {
    return(
        <React.Fragment>
            <Home />
             <section className="image007">
            <div className="logos ">
                <h1 className=" para0p">Contact us</h1>
            </div>
    </section>

    <section className="mt-5">
        <div className="container">
            <div className="row">
                <div className="col-lg-8">
                    <h1 className="para123">Get in Touch</h1>
                    <form action="">
                        <div>
                            <input type="text" placeholder="message " className="form-control w-"/>
                        </div>
                        <div className="d-lg-flex">
                            <div className="mt-3">
                                <input type="text" placeholder="Enter Your Name" className="form-control " />
                            </div>
                            <div className="mt-3">
                                <input type="text" placeholder="Email" className="form-control"/>
                            </div>
                        </div>
                        <div className="mt-3">
                                <input type="text" placeholder="Enter Subject" className="form-control "/>
                            </div>
                       <div className="mt-4">
                         <button className="btn btn-outline-success rounded-0 p-3">SEND</button>
                       </div>
                    </form>
                </div>
                <div className="col-lg-4">
                    <div className="d-flex">
                       <div>
                         <a href="" className="nav1 fs-2"><i class="bi bi-house-door"></i></a>
                       </div>
                        <div className="px-2">
                         <p className="mt-2 ">Buttonwood, California.</p>
                         <p className="">Rosemead, CA 91770</p>
                        </div>
                    </div>
                    <div className="d-flex  mt-4">
                       <div>
                         <a href="" className="nav1 fs-2"><i class="bi bi-tablet"></i></a>
                       </div>
                       <div className="px-2">
                         <p>+1 253 565 2365</p>
                        <p>Mon to Fri 9am to 6pm</p>
                       </div>
                    </div>
                    <div className="d-flex mt-4">
                       <div>
                         <a href="" className="nav1 fs-2"><i class="bi bi-envelope"></i></a>
                       </div>
                      <div className="px-2">
                          <p>support@colorlib.com</p>
                        <p>Send us your query anytime!</p>
                      </div>
                    </div>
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
export default Contact;