import React, { Component } from 'react';
export default class Counter extends Component {
  state = { count: 0 };
  increment = () => this.setState(previous => ({ count: previous.count + 1 }));
  render() {
    return <section className="panel-card"><h2>Counter</h2><p aria-live="polite">Count: {this.state.count}</p><button className="action" onClick={this.increment}>Increment</button></section>;
  }
}
