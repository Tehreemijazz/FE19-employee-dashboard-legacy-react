import React from "react";

// Composition: Card is a generic container; callers decide what goes inside.
export default class Card extends React.Component {
  render() {
    const { title, actions, children } = this.props;
    return (
      <section className="card">
        <header>
          <h2>{title}</h2>
          {actions}
        </header>
        <div className="card-body">{children}</div>
      </section>
    );
  }
}
