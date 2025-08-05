(function () {
  'use strict';

  const path = location.pathname;
  const portalCode = path.startsWith('/k/portal/') ? path.split('/')[3] : null;

  if (portalCode !== 'new_portal') return;

  const space = kintone.portal.getContentSpaceElement();

  const html = `
    <div class="dashboard">
      <div class="card highlight">
        <h2>📢 お知らせ</h2>
        <ul>
          <li>8/15 全社休業日です</li>
          <li>8/20 DX勉強会 開催</li>
        </ul>
      </div>

      <div class="card chart">
        <h2>📊 月別売上推移</h2>
        <canvas id="salesChart" width="400" height="200"></canvas>
      </div>

      <div class="card links">
        <h2>🔗 よく使うリンク</h2>
        <a href="https://www.cybozu.com" target="_blank">
          <i class="fas fa-home"></i> Cybozu公式
        </a>
        <a href="https://developer.cybozu.io/hc/ja" target="_blank">
          <i class="fas fa-code"></i> 開発者ドキュメント
        </a>
      </div>
    </div>
  `;

  const container = document.createElement('div');
  container.innerHTML = html;
  space.appendChild(container);

  // Chart.jsでグラフ描画
  const chartInterval = setInterval(() => {
    const canvas = document.getElementById('salesChart');
    if (!canvas) return;

    clearInterval(chartInterval);

    new Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['4月', '5月', '6月', '7月', '8月'],
        datasets: [{
          label: '売上（万円）',
          data: [120, 150, 130, 160, 180],
          backgroundColor: '#4e79a7',
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
  }, 300);
})();
