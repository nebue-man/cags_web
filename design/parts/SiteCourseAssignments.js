class Component extends DCLogic {
  constructor(p) { super(p); this.state = { up: false }; }
  renderVals() {
    const up = this.state.up;
    return { uploaded: up, notUploaded: !up, openCount: up ? 0 : 1, doneCount: up ? 2 : 1,
      badgeText: up ? 'Submitted' : 'Open',
      badge: 'font-size: 12px; font-weight: 700; padding: 6px 12px; border-radius: 99px; align-self: flex-start; ' + (up ? 'background: #DDF3E8; color: #146C43;' : 'background: #FBF3DC; color: #6B5214;'),
      upload: () => this.setState({ up: true }), undo: () => this.setState({ up: false }) };
  }
}
