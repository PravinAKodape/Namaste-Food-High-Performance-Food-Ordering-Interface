import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log(props); //object

    this.state = {
      count: 0,
      count1: 1,

      userInfo: {
        login: "pravin",
        location: "nagpur",
        type: "student",
      },
    };
  }

  async componentDidMount() {
    console.log("child component did mount"); //

    const data = await fetch("https://api.github.com/users/akshaymarch7");
    const json = await data.json();

    console.log(json);

    this.setState({
      userInfo: json,
    });
  }

  componentDidUpdate() {
    console.log(" component did update");
  }

  componentWillUnmount() {
    console.log(" component will unmoint ");
  }

  render() {
    const { name } = this.props;
    const { count, count1 } = this.state;
    const { login, location, type } = this.state.userInfo;

    return (
      <div className="user-crad">
        <h2> Name : {name}</h2>
        <h3> Location : Sakoli </h3>
        <h4> Contact : pravink1605@gmail.com </h4>

        <h5>Count : {count}</h5>
        <button
          onClick={() => {
            this.setState(
              { count: this.state.count + 1 } // this is how we update state in class COMPONENT
            );
          }}
        >
          Click me
        </button>

        <h5>Count1 : {count1}</h5>

        <h6>{login}</h6>
        <h6>{location}</h6>
        <h6>{type}</h6>
      </div>
    );
  }
}

export default UserClass;
