import React, { Component } from 'react';
import { render } from 'react-dom';
import Hello from './Hello';
import './style.css';


const Item = ({name, color}) => (
    <div className={`bg-${color}-light rounded-lg p-6 m-2 shadow flex`}>
        <div className={`bg-white rounded-full sm:w-24 sm:h-24`}>
        </div>
        <div className="p-4" >
          <Hello name={name} color={color} />
          <p className={`text-${color}-darker`}>
            Start editing to see some magic happen :)
          </p>
        </div> 
      </div>
);

class App extends Component {
  constructor() {
    super();
    this.state = {
      name: 'React'
    };
  }

  render() {
    return (
      <div className="flex flex-col">
        <Item name="John" color="pink" />
        <Item name="Maria" color="orange" />
        <Item name="Steve" color="green" />
      </div>
    );
  }
}

render(<App />, document.getElementById('root'));
