import { Link } from "react-router-dom";

function NavBar(){
    return(
        <nav>
            <Link to= "mutavel1">Mutavel1</Link>
            <Link to= "mutavel2">Mutavel2</Link>
        </nav>
    )
}

export default NavBar;