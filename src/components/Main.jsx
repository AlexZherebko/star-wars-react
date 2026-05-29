import Home from "./Home.jsx";
import {arrNavItems} from "../utils/constants.js";
import AboutMe from "./AboutMe.jsx";
import StarWars from "./StarWars.jsx";
import Contact from "./Contact.jsx";

const Main = ({page}) => {

switch (page) {
    case arrNavItems[1]:
        return <AboutMe/>
    case arrNavItems[2]:
        return <StarWars />
    case arrNavItems[3]:
        return <Contact/>
    default:
        return <Home/>
    }

};

export default Main;