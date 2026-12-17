class Component extends DCLogic {
  constructor(p) { super(p); this.state = { pick: {}, saved: false }; }
  renderVals() {
    const { pick, saved } = this.state;
    const data = [
      { n: 9, slots: [{ id: 'a', day: 'Mon 14', time: '11:30 AM – 1:30 PM', left: 5 }, { id: 'b', day: 'Tue 15', time: '9:00 – 11:00 AM', left: 18 }, { id: 'c', day: 'Thu 17', time: '2:00 – 4:00 PM', left: 0 }] },
      { n: 10, slots: [{ id: 'd', day: 'Mon 14', time: '2:00 – 4:00 PM', left: 22 }, { id: 'e', day: 'Wed 16', time: '9:00 – 11:00 AM', left: 30 }] },
      { n: 11, slots: [{ id: 'f', day: 'Tue 15', time: '11:30 AM – 1:30 PM', left: 9 }, { id: 'g', day: 'Thu 17', time: '9:00 – 11:00 AM', left: 40 }, { id: 'h', day: 'Sat 19', time: '9:00 – 11:00 AM', left: 61 }] },
      { n: 12, slots: [{ id: 'i', day: 'Tue 15', time: '2:00 – 4:00 PM', left: 14 }, { id: 'j', day: 'Sat 19', time: '11:30 AM – 1:30 PM', left: 58 }] }
    ];
    const perDay = { 'Mon 14': 1 };
    data.forEach((t) => { const sid = pick[t.n]; if (sid) { const s = t.slots.find((x) => x.id === sid); perDay[s.day] = (perDay[s.day] || 0) + 1; } });
    const base = 'min-width: 150px; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 14px; border-radius: 12px; cursor: pointer; text-align: left; ';
    const topics = data.map((t) => {
      const chosen = pick[t.n];
      const slots = t.slots.map((s) => {
        const isSel = chosen === s.id;
        let state = 'open', sub = s.time + ' · ' + s.left + ' seats left';
        if (isSel) { state = 'sel'; sub = s.time + ' · selected'; }
        else if (s.left === 0) { state = 'off'; sub = s.time + ' · full'; }
        else if ((perDay[s.day] || 0) >= 3) { state = 'off'; sub = s.time + ' · 3 a day reached'; }
        else if (s.left <= 5) { sub = s.time + ' · only ' + s.left + ' left'; }
        return { when: s.day, sub,
          style: base + (state === 'sel' ? 'background: #E6E7F8; border: 2px solid #1523A2; color: #17193A;' : state === 'off' ? 'background: #F3F3F8; border: 1px solid #ECECF6; color: #6B6E8A; cursor: not-allowed;' : 'background: #FFFFFF; border: 1px solid #D5D5EA; color: #17193A;'),
          pick: () => { if (state === 'off') return; const n = { ...this.state.pick }; if (n[t.n] === s.id) delete n[t.n]; else n[t.n] = s.id; this.setState({ pick: n, saved: false }); } };
      });
      return { n: t.n, slots,
        dot: 'width: 36px; height: 36px; flex-shrink: 0; box-sizing: border-box; border-radius: 99px; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; ' + (chosen ? 'border: 2px dashed #1523A2; color: #1523A2;' : 'border: 1.5px solid #D5D5EA; color: #555874;'),
        badge: chosen ? (saved ? 'Booked' : 'Selected') : 'Pick a slot',
        badgeStyle: 'font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 99px; ' + (chosen ? 'background: #E6E7F8; color: #1523A2;' : 'background: #FBF3DC; color: #6B5214;') };
    });
    const count = Object.keys(pick).length;
    return { topics, bookedCount: 1 + (saved ? count : 0), leftCount: 4 - (saved ? count : 0),
      summary: saved ? count + ' booked · SMS confirmation sent · your timeline is updated' : count ? count + ' slot' + (count > 1 ? 's' : '') + ' selected' : 'Pick a slot for each remaining topic.',
      confirmLabel: saved ? 'Booked' : 'Confirm booking',
      confirmStyle: 'height: 48px; padding: 0 24px; border: none; border-radius: 99px; font-size: 15px; font-weight: 700; ' + (count && !saved ? 'background: #1523A2; color: #FFFFFF; cursor: pointer;' : 'background: #D5D5EA; color: #555874; cursor: not-allowed;'),
      confirm: () => { if (count && !saved) this.setState({ saved: true }); } };
  }
}
