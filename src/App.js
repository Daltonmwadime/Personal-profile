import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: "Lionel Messi",
        bio: "Lionel Messi is regarded as one of the greatest football players in history.",
        imgSrc:
          "https://upload.wikimedia.org/wikipedia/commons/c/c1/Lionel_Messi_20180626.jpg",
        profession: "Professional Footballer",
      },
      shows: false,
      timeSinceMounted: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { Person, shows, timeSinceMounted } = this.state;

    return (
      <div className="container">
        <h1>Person Profile</h1>

        <button onClick={this.toggleProfile}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <h3>Component mounted for: {timeSinceMounted} seconds</h3>

        {shows && (
          <div className="card">
            <img src={Person.imgSrc} alt={Person.fullName} />

            <h2>{Person.fullName}</h2>

            <h4>{Person.profession}</h4>

            <p>{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;