import NavItem from "./NavItem.jsx";
import {arrNavItems} from "../utils/constants.js";

const Navigation = ({changePage}) => {
    return (
        <nav className="fixed-top mt-3 ms-5">
            <ul className="nav">

                {arrNavItems.map(item => <NavItem changePage={changePage} itemTitle={item} key={item}/>)}


                {/*      2 стадия   <NavItem itemTitle={'Home'}/>*/}
                {/*<NavItem itemTitle={'About me'}/>*/}
                {/*<NavItem itemTitle={'Star Wars'}/>*/}
                {/*<NavItem itemTitle={'Contact'}/>*/}

                {/*      1 стадия   <li className="nav-item btn btn-danger mx-1">Home</li>*/}
                {/*<li className="nav-item btn btn-danger mx-1">About me</li>*/}
                {/*<li className="nav-item btn btn-danger mx-1">Star Wars</li>*/}
                {/*<li className="nav-item btn btn-danger mx-1">Contact</li>*/}
            </ul>
        </nav>
    );
};

export default Navigation;