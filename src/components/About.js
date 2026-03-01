import User from "./User"
import UserClass from "./UserClass";

const About =() =>{
    return(
        <div>
            <h1 className="about-heading"> This is About page</h1>
            <User name= "Pravin (function)" />
            <UserClass  name= "Pravin (class)" />
        </div>
    )
}

export default About;