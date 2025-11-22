import React, { Component } from "react";

class List extends Component {

  
  render() {
    const { category, items } = this.props;

    return (
      <>
        <h2>{category}</h2>
        <ol>
          {items.map(item => (
            <li key={item.id}>
              {item.name}: <b>{item.calories}</b>
            </li>
          ))}
        </ol>
      </>
    );
  }
  static defaultProps = {
    category: "Default Category",
    items: [],
  };

}

export default List;
