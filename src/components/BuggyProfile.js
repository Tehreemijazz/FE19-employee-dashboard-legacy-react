import React from "react";

// Throws during render when asked to, so the boundary has something to catch.
export default class BuggyProfile extends React.Component {
  state = { crash: false };
  render() {
    if (this.state.crash) throw new Error("Profile data is corrupted (simulated render error).");
    return (
      <div>
        <p>Selected: <strong>{this.props.employee?.name || "nobody yet"}</strong></p>
        <button onClick={() => this.setState({ crash: true })}>Simulate render error</button>
      </div>
    );
  }
}
