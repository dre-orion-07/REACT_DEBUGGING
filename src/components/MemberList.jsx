import React from 'react';
import MemberCard from './MemberCard';

/**
 * MemberList — renders the grid of MemberCard components.
 *
 * BUGS PLANTED HERE:
 *
 * Bug #1 ❌  Missing `key` prop on the mapped MemberCard elements.
 *            React will log a console warning:
 *            "Each child in a list should have a unique 'key' prop."
 *            In React DevTools you'll see duplicate node indicators.
 *
 * Bug #4 ❌  The `onSelect` prop received from App is never forwarded
 *            to MemberCard. Clicking any card does nothing — the selected
 *            banner in App never appears. In DevTools, inspect MemberCard
 *            props and you will see `onSelect` is `undefined`.
 *
 * Props received:
 *   members    {Array}    — full member array
 *   onSelect   {Function} — handler to lift selected member up to App
 *   selectedId {number}   — id of the currently selected member
 */
function MemberList({ members, onSelect, selectedId }) {
  return (
    <section className="member-list-section">
      <div className="section-header">
        <h2 className="section-title">👥 Team Members</h2>
        <span className="member-count">{members.length} people</span>
      </div>
      <div className="member-grid">
        {members.map((member) => (
          // BUG #1 ❌ — `key` prop is missing (should be key={member.id})
          // BUG #4 ❌ — `onSelect` is not passed (should be onSelect={onSelect})
          <MemberCard
            member={member}
            selectedId={selectedId}
          />
        ))}
      </div>
    </section>
  );
}

export default MemberList;
