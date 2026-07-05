import React, { Component } from 'react';

/**
 * StatsPanel — class component that displays aggregate team statistics.
 *
 * BUG #3 ❌  Wrong prop name.
 *   • App.js passes:    <StatsPanel members={members} activeCount={activeCount} />
 *   • This component reads `this.props.data` — which is `undefined`.
 *   • Result: `total` is always 0, `inactive` is always NaN/0.
 *   • In React DevTools → Components → StatsPanel → props, you will see:
 *       members: [Array(6)]   ← the data is THERE in props
 *       data:    undefined    ← but we're reading the wrong key
 *
 * Fix: change `const { data, activeCount }` to `const { members, activeCount }`
 *      and replace `data` with `members` throughout.
 */
class StatsPanel extends Component {
  render() {
    // BUG #3 ❌ — reading `data` instead of `members`
    const { data, activeCount } = this.props;

    const total    = data ? data.length : 0;            // 0 — data is undefined
    const inactive = total - (activeCount || 0);         // 0 - 0 = 0

    const stats = [
      { label: 'Total Members', value: total,          icon: '👥', cls: 'stat-total'    },
      { label: 'Active',        value: activeCount || 0, icon: '✅', cls: 'stat-active'   },
      { label: 'Inactive',      value: inactive,        icon: '💤', cls: 'stat-inactive'  },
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
