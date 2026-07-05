import React from 'react';
import MemberCard from './MemberCard';

/**
 * MemberList — FIXED version (Bugs #1 and #4 resolved)
 *
 * Fix #1: Added key={member.id} to each MemberCard
 * Fix #4: Forwarded onSelect prop to MemberCard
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
          // ✅ FIX #1: key prop added
          // ✅ FIX #4: onSelect forwarded
          <MemberCard
            key={member.id}
            member={member}
            onSelect={onSelect}
            selectedId={selectedId}
          />
        ))}
      </div>
    </section>
  );
}

export default MemberList;
