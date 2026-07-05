import React, { Component } from 'react';

/**
 * StatsPanel — FIXED version (Bug #3 resolved)
 *
 * Fix: Read `this.props.members` instead of `this.props.data`
 */
class StatsPanel extends Component {
  render() {
    // ✅ FIX #3: `members` matches the prop name passed by App.js
    const { members, activeCount } = this.props;

    const total    = members ? members.length : 0;
    const inactive = total - (activeCount || 0);

    const stats = [
      { label: 'Total Members', value: total,           icon: '👥', cls: 'stat-total'   },
      { label: 'Active',        value: activeCount || 0, icon: '✅', cls: 'stat-active'  },
      { label: 'Inactive',      value: inactive,         icon: '💤', cls: 'stat-inactive' },
    ];

    return (
      <section className="stats-panel">
        <h2 className="section-title">📊 Team Stats</h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className={`stat-card ${s.cls}`}>
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-number">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }
}

export default StatsPanel;
