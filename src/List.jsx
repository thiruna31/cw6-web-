import React, { Component } from 'react';
export default class List extends Component {
  render() {
    return <ul className="produce-list">{this.props.items.map(item => <li key={item.name}>{item.name}</li>)}</ul>;
  }
}
