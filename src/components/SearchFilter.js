import React from "react";

/**
 * Render Props: owns the search state/logic and hands it to a function.
 * The caller decides what UI to draw with it.
 */
export default class SearchFilter extends React.Component {
  state = { query: "" };
  setQuery = (query) => this.setState({ query });

  render() {
    const q = this.state.query.trim().toLowerCase();
    const filtered = this.props.items.filter((item) =>
      Object.values(item).some((v) => String(v).toLowerCase().includes(q))
    );
    return this.props.render({ query: this.state.query, setQuery: this.setQuery, filtered });
  }
}
