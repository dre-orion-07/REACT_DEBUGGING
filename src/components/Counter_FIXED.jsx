import React, { Component } from 'react';

/**
 * Counter — FIXED version (Bug #2 resolved)
 *
 * Fix: Changed `this.props.startCount` to `this.props.initialCount`
 *      in both the constructor and the reset handler.
 */
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // ✅ FIX #2: use `initialCount` — matches the prop passed by App.js
      count: this.props.initialCount,
    };
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  decrement = () => {
    this.setState((prev) => ({ count: prev.count - 1 }));
  };

  reset = () => {
    // ✅ FIX #2 (reset): also use `initialCount`
    this.setState({ count: this.props.initialCount });
  };

  render() {
    const { count } = this.state;
    const { label } = this.props;
    const displayCount = isNaN(count) || count === undefined ? '—' : count;

    return (
      <div className="counter-widget">
        <h3 className="counter-label">{label}</h3>
        <div className="counter-row">
          <button
            id="counter-decrement"
            className="counter-btn counter-minus"
            onClick={this.decrement}
            aria-label="Decrement"
          >
            −
          </button>
          <span className={`counter-value ${displayCount === '—' ? 'counter-nan' : ''}`}>
            {displayCount}
          </span>
          <button
            id="counter-increment"
            className="counter-btn counter-plus"
            onClick={this.increment}
            aria-label="Increment"
          >
            +
          </button>
        </div>
        <button
          id="counter-reset"
          className="counter-reset-btn"
          onClick={this.reset}
        >
          ↺ Reset to initial
        </button>
      </div>
    );
  }
}

export default Counter;
