import './HomePage.css'
import { Link } from 'react-router-dom'
function HomePage(){

    return(
        
        <div className="home">
            <h1>Welcome to Party Hat!</h1>
            <Link to="/game" className="btn">Try Party Hat</Link>
        </div>
    )
}

export default HomePage;