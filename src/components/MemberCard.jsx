import React from 'react';

/**
 * MemberCard — displays one team member's details.
 *
 * This component is clean — all bugs affecting it originate elsewhere:
 *   • Bug #1: MemberList doesn't pass `key`, so React warns in the console.
 *   • Bug #4: MemberList never passes `onSelect`, so clicking has no effect
 *             (onSelect is undefined here; the guard `onSelect && onSelect(member)`
 *             prevents a crash but the selection never fires).
 *
 * Props:
 *   member     {Object}   — single member data object
 *   onSelect   {Function} — selection callback (undefined due to Bug #4)
 *   selectedId {number}   — id of the currently highlighted member
 */
function MemberCard({ member, onSelect, selectedId }) {
  const isSelected = member.id === selectedId;

  return (
    <div
      id={`member-card-${member.id}`}
      className={`member-card
        ${isSelected ? 'selected' : ''}
        ${member.active ? 'member-active' : 'member-inactive'}`}
      onClick={() => onSelect && onSelect(member)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect && onSelect(member)}
      aria-label={`Select ${member.name}`}
    >
      {/* Avatar */}
      <div className="card-avatar-wrapper">
        <div className="card-avatar">{member.avatar}</div>
        <div className={`card-status-dot ${member.active ? 'dot-active' : 'dot-inactive'}`} />
      </div>

      {/* Info */}
      <div className="card-info">
        <h3 className="card-name">{member.name}</h3>
        <p className="card-role">{member.role}</p>
        <div className="card-meta">
          <span className={`status-pill ${member.active ? 'pill-active' : 'pill-inactive'}`}>
            {member.active ? '● Active' : '○ Inactive'}
          </span>
          <span className="projects-pill">📁 {member.projects}</span>
        </div>
        <p className="card-joined">Joined {member.joined}</p>
      </div>

      {isSelected && <div className="card-selected-indicator">✓ Selected</div>}
    </div>
  );
}

export default MemberCard;
