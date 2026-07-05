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

  // ✅ FIX for Bug #5: Use setState() so React knows to re-render
  toggleTheme = () => {
    this.setState((prev) => ({ darkMode: !prev.darkMode }));
  };

  selectMember = (member) => {
    this.setState({ selectedMember: member });
  };

  clearSelection = () => {
    this.setState({ selectedMember: null });
  };

  render() {
    const { darkMode, selectedMember } = this.state;

    // ✅ FIX for Bug #6: Use strict equality (===) — member.active is boolean, not string
    const activeCount = members.filter((m) => m.active === true).length;

    return (
      <div className={`app ${darkMode ? 'dark' : 'light'}`}>
        <Header
          title="Team Dashboard"
          darkMode={darkMode}
          onToggleTheme={this.toggleTheme}
        />

        <main className="app-main">
          <StatsPanel members={members} activeCount={activeCount} />
          <Counter initialCount={10} label="🏃 Sprint Points" />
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
