import "./App.css";

const orgStats = [
  { name: "部署1", note: "フィルタ適用前で表示されます" },
  { name: "部署2", note: "フィルタ適用前で表示されます" },
  { name: "部署3", note: "フィルタ適用前で表示されます" },
];

export default function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div>
          <p className="brand">HRSearch（名簿ビューア／フレコンJS版）</p>
        </div>
        <div className="actions">
          <button className="btn primary">Excelをインポート</button>
          <button className="btn ghost">検索結果をコピー</button>
        </div>
      </header>

      <main className="content">
        <section className="card fade-up">
          <div className="card-header">
            <h2>検索</h2>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>氏名</span>
              <input type="text" placeholder="例：山田 / 辰巳" />
            </label>

            <label className="field">
              <span>在籍</span>
              <select>
                <option>在籍者のみ</option>
                <option>退職者のみ</option>
                <option>すべて</option>
              </select>
            </label>

            <label className="field checkbox">
              <span> </span>
              <div className="check-row">
                <input type="checkbox" id="mailOnly" />
                <label htmlFor="mailOnly">メールありのみ</label>
              </div>
            </label>

            <label className="field span-2">
              <span>部署1（候補から選択可）</span>
              <input type="text" placeholder="例：コーポレート" />
            </label>

            <label className="field span-2">
              <span>職位（候補から選択可）</span>
              <input type="text" placeholder="例：部長／課長 など" />
            </label>
          </div>
          <p className="hint">
            ※ 部署1と職位はAND、職位同士はORで絞り込み。クリックで選択、ダブルクリックで解除。
          </p>
        </section>

        <section className="card fade-up delay-1">
          <div className="card-header">
            <h2>組織別統計（フィルタ結果）</h2>
          </div>
          <div className="stats-list">
            {orgStats.map((item) => (
              <div className="stat-row" key={item.name}>
                <div className="stat-title">{item.name}</div>
                <div className="stat-note">{item.note}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
