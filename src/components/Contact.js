const Contact =() =>{
    return(
        <div>
            <h1 className="about-heading"> This is contact page</h1>

            <form className="contact-form">
                <input type="text" placeholder="Name" className="form-control"/>
                <input type="text" placeholder="Message" className="form-control"/>
                <button className="">Submit </button>
            </form>
        </div>
    )
}

export default Contact;