import React, { Component } from 'react';

/**
 * Counter — class component with increment / decrement / reset controls.
 *
 * BUG #2 ❌  Wrong prop name in constructor.
 *   • App.js passes:   <Counter initialCount={10} label="Sprint Points" />
 *   • Constructor reads `this.props.startCount` → undefined.
 *   • Initial state:   { count: undefined }
 *   • After clicking + : undefined + 1 = NaN  (permanently broken)
 *   • After clicking − : undefined - 1 = NaN
 *   • In React DevTools → Components → Counter:
 *       props.initialCount = 10      ← data is here
 *       props.startCount   = undefined  ← but we read the wrong key
 *       state.count        = undefined  ← initial state broken
 *
 * Fix: change `this.props.startCount` to `this.props.initialCount` in both
 *      the constructor and the reset handler.
 */
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // BUG #2 ❌ — should be `this.props.initialCount`
      count: this.props.startCount, // undefined → NaN after any arithmetic
    };
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  decrement = () => {
    this.setState((prev) => ({ count: prev.count - 1 }));
  };

  reset = () => {
    // BUG #2 also affects reset — resets back to undefined
    this.setState({ count: this.props.startCount });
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
