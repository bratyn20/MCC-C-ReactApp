function Header({ onReset }) {
  return (
    <header className="app-header">
      <h1>Древовидная структура</h1>
      <button onClick={onReset} className="btn reset-btn">
        🔄 Сбросить
      </button>
    </header>
  );
}

export default Header;
