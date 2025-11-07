import React from "react";
import { Route, Routes, } from "react-router";
import Homesection from "./component/Homesection";
import About from "./component/About";
import Services from "./component/Services"
import Project from "./component/Projects";
import Contact from "./component/Contact";





const App = () => {
    return (
        <React.Fragment>
           
            <Routes>
                <Route path="/" element={<Homesection />} />
                <Route path="/Services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/project" element={<Project />} />
                <Route path="/contact" element={<Contact />} />

            </Routes>
        </React.Fragment>
    )
}
export default App;