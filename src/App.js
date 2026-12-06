import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';
export const produce = [
  { name: 'Apple', type: 'Fruit' }, { name: 'Banana', type: 'Fruit' },
  { name: 'Orange', type: 'Fruit' }, { name: 'Pineapple', type: 'Fruit' },
  { name: 'Carrot', type: 'Vegetable' }, { name: 'Broccoli', type: 'Vegetable' },
  { name: 'Spinach', type: 'Vegetable' }, { name: 'Potato', type: 'Vegetable' }
];
export default class App extends Component {
  render() { return <main className="app"><header><p className="eyebrow">CW-06 / REACT FUNDAMENTALS</p><HelloWorld /><h2>Fresh Harvest</h2><p>Search, filter and explore fresh produce.</p></header><div className="layout"><Counter /><FilteredList items={produce} /></div><footer>Thirunavukkarasu Palaniappa · Graduate coursework</footer></main>; }
}
