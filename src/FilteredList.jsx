import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';
export default class FilteredList extends Component {
  state = { search: '', type: 'All' };
  handleSearch = event => this.setState({ search: event.target.value });
  handleSelect = type => this.setState({ type });
  // Both conditions must hold; All bypasses only the category check.
  filterItem = item => item.name.toLowerCase().includes(this.state.search.toLowerCase()) &&
    (this.state.type === 'All' || item.type === this.state.type);
  reset = () => this.setState({ search: '', type: 'All' });
  render() {
    const items = this.props.items.filter(this.filterItem);
    const label = this.state.type === 'Vegetable' ? 'Vegetables' : this.state.type;
    return <section className="panel-card"><h2>Explore produce</h2>
      <label htmlFor="search">Search by name</label>
      <input id="search" className="form-control" type="search" value={this.state.search} onChange={this.handleSearch} placeholder="Try apple" />
      <div className="controls"><DropdownButton id="produce-type" title={'Category: ' + label} onSelect={this.handleSelect}>
        <MenuItem eventKey="Fruit">Fruit</MenuItem><MenuItem eventKey="Vegetable">Vegetables</MenuItem><MenuItem eventKey="All">All</MenuItem>
      </DropdownButton><button className="action" onClick={this.reset}>Reset filters</button></div>
      <p role="status">{items.length ? `${items.length} items found` : 'No matching produce found.'}</p><List items={items} />
    </section>;
  }
}
