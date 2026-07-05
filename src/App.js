import React, { Component } from 'react';
import './App.css';
import Header from './components/Header';
import MemberList from './components/MemberList';
import StatsPanel from './components/StatsPanel';
import Counter from './components/Counter';
import members from './data/members';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      darkMode: true,
      selectedMember: null,
    };
  }

  // ─────────────────────────────────────────────────────────────────────────
  // BUG #5 ❌  Direct state mutation — React is never told to re-render.
  //            The theme button appears to do nothing because setState()
  //            is never called. In React DevTools you will see the state
  //            value remain `true` even after clicking.
  // ─────────────────────────────────────────────────────────────────────────
  toggleTheme = () => {
    this.state.darkMode = !this.state.darkMode; // ← direct mutation (wrong!)
  };

  selectMember = (member) => {
    this.setState({ selectedMember: member });
  };

  clearSelection = () => {
    this.setState({ selectedMember: null });
  };

  render() {
    const { darkMode, selectedMember } = this.state;

    // ───────────────────────────────────────────────────────────────────────
    // BUG #6 ❌  Type-coercion filter: `member.active` is a boolean (true /
    //            false), NOT the string 'true'. The loose equality `== 'true'`
    //            always returns false for booleans, so activeCount is always 0.
    //            React DevTools → Components → App → props/state won't show
    //            the right number when you inspect activeCount.
    // ───────────────────────────────────────────────────────────────────────
    const activeCount = members.filter((m) => m.active == 'true').length; // ← bug

    return (
      <div className={`app ${darkMode ? 'dark' : 'light'}`}>
        <Header
          title="Team Dashboard"
          darkMode={darkMode}
          onToggleTheme={this.toggleTheme}
        />

        <main className="app-main">
          {/* StatsPanel receives `members` prop but internally reads `data` → Bug #3 */}
          <StatsPanel members={members} activeCount={activeCount} />

          {/* Counter receives `initialCount` but internally reads `startCount` → Bug #2 */}
          <Counter initialCount={10} label="🏃 Sprint Points" />

          {/* MemberList: missing key + missing onSelect forward → Bugs #1, #4 */}
          <MemberList
            members={members}
            onSelect={this.selectMember}
            selectedId={selectedMember?.id}
          />

          {selectedMember && (
            <div className="selected-banner">
              <div className="selected-info">
                <span className="selected-avatar">{selectedMember.avatar}</span>
                <div>
                  <strong className="selected-name">{selectedMember.name}</strong>
                  <span className="selected-role"> — {selectedMember.role}</span>
                </div>
              </div>
              <button
                id="clear-selection-btn"
                className="clear-btn"
                onClick={this.clearSelection}
              >
                ✕ Clear
              </button>
            </div>
          )}
        </main>
      </div>
    );
  }
}

export default App;
