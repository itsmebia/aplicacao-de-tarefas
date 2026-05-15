export const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f5f2eb;
    --surface: #edeae1;
    --border: #d4cfc3;
    --ink: #1a1814;
    --ink-muted: #7a7570;
    --accent: #c84b2f;
    --accent-light: #f0d9d3;
    --done: #5a8a6a;
    --done-light: #d6eadc;
    --font-display: 'Syne', sans-serif;
    --font-mono: 'DM Mono', monospace;
  }

  body { background: var(--bg); color: var(--ink); font-family: var(--font-display); }

  /* Layout */
  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* Nav */
  .nav {
    border-bottom: 1px solid var(--border);
    padding: 0 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 60px;
    background: var(--bg);
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .nav-brand {
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--ink);
    text-decoration: none;
  }

  .nav-links { display: flex; gap: 4px; }

  .nav-link {
    padding: 6px 14px;
    border-radius: 2px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--ink-muted);
    transition: background 0.15s, color 0.15s;
  }

  .nav-link:hover { background: var(--surface); color: var(--ink); }
  .nav-link.active { background: var(--ink); color: var(--bg); }

  /* Page wrapper */
  .page { max-width: 720px; margin: 0 auto; padding: 48px 24px; width: 100%; }

  .page-header { margin-bottom: 40px; }

  .page-title {
    font-size: 40px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .page-subtitle {
    margin-top: 6px;
    font-size: 13px;
    color: var(--ink-muted);
    font-family: var(--font-mono);
  }

  /* Task list */
  .task-list { display: flex; flex-direction: column; gap: 2px; }

  .task-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 16px 20px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 3px;
    transition: border-color 0.15s;
    animation: slideIn 0.2s ease;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .task-item:hover { border-color: var(--ink-muted); }
  .task-item.done { opacity: 0.55; }

  .task-check {
    width: 18px;
    height: 18px;
    border: 1.5px solid var(--border);
    border-radius: 2px;
    cursor: pointer;
    flex-shrink: 0;
    margin-top: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.15s, border-color 0.15s;
    background: var(--bg);
  }

  .task-check.checked {
    background: var(--done);
    border-color: var(--done);
    color: #fff;
    font-size: 10px;
  }

  .task-body { flex: 1; min-width: 0; }

  .task-title {
    font-size: 15px;
    font-weight: 600;
    line-height: 1.3;
    word-break: break-word;
  }

  .task-item.done .task-title { text-decoration: line-through; color: var(--ink-muted); }

  .task-desc {
    margin-top: 3px;
    font-size: 12px;
    font-family: var(--font-mono);
    color: var(--ink-muted);
    line-height: 1.5;
  }

  .task-meta {
    margin-top: 6px;
    font-size: 10px;
    font-family: var(--font-mono);
    color: var(--border);
    letter-spacing: 0.05em;
  }

  .task-actions { display: flex; gap: 4px; flex-shrink: 0; }

  .icon-btn {
    width: 30px;
    height: 30px;
    border: 1px solid transparent;
    border-radius: 2px;
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    color: var(--ink-muted);
    transition: background 0.15s, border-color 0.15s, color 0.15s;
  }

  .icon-btn:hover { background: var(--bg); border-color: var(--border); color: var(--ink); }
  .icon-btn.danger:hover { background: var(--accent-light); border-color: var(--accent); color: var(--accent); }

  /* Empty state */
  .empty {
    padding: 60px 0;
    text-align: center;
    color: var(--ink-muted);
    font-family: var(--font-mono);
    font-size: 13px;
    border: 1px dashed var(--border);
    border-radius: 3px;
  }

  .empty-icon { font-size: 32px; margin-bottom: 12px; }

  /* Stats bar */
  .stats-bar {
    display: flex;
    gap: 1px;
    margin-bottom: 24px;
    border: 1px solid var(--border);
    border-radius: 3px;
    overflow: hidden;
  }

  .stat-pill {
    flex: 1;
    padding: 10px 12px;
    background: var(--surface);
    text-align: center;
  }

  .stat-pill-value {
    font-size: 20px;
    font-weight: 800;
    line-height: 1;
  }

  .stat-pill-label {
    font-size: 9px;
    font-family: var(--font-mono);
    color: var(--ink-muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-top: 2px;
  }

  /* Form */
  .form { display: flex; flex-direction: column; gap: 20px; }

  .field { display: flex; flex-direction: column; gap: 6px; }

  .field-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--ink-muted);
  }

  .field-input, .field-textarea {
    padding: 12px 14px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 3px;
    font-family: var(--font-display);
    font-size: 14px;
    color: var(--ink);
    outline: none;
    transition: border-color 0.15s;
    width: 100%;
  }

  .field-input:focus, .field-textarea:focus { border-color: var(--ink); }
  .field-textarea { resize: vertical; min-height: 90px; }

  .btn-submit {
    align-self: flex-start;
    padding: 12px 32px;
    background: var(--ink);
    color: var(--bg);
    border: none;
    border-radius: 3px;
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: opacity 0.15s;
  }

  .btn-submit:hover { opacity: 0.85; }
  .btn-submit:disabled { opacity: 0.35; cursor: not-allowed; }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(26,24,20,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 24px;
    animation: fadeIn 0.15s ease;
  }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .modal {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 32px;
    width: 100%;
    max-width: 480px;
    animation: slideUp 0.2s ease;
  }

  @keyframes slideUp {
    from { transform: translateY(12px); opacity: 0; }
    to   { transform: translateY(0); opacity: 1; }
  }

  .modal-title {
    font-size: 20px;
    font-weight: 800;
    margin-bottom: 24px;
    letter-spacing: -0.01em;
  }

  .modal-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    margin-top: 24px;
  }

  .btn-cancel {
    padding: 10px 20px;
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 3px;
    font-family: var(--font-display);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    color: var(--ink-muted);
    transition: border-color 0.15s, color 0.15s;
  }

  .btn-cancel:hover { border-color: var(--ink-muted); color: var(--ink); }
`;
