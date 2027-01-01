/**
 * ChainGuard — SCMS Dataset Analytics Dashboard
 * Shows real insights from SCMS_Delivery_History_Dataset columns:
 * Shipment Mode, Country, Product Group, Vendor INCO Term, delays, freight costs
 */

Chart.defaults.color       = '#6b7a99';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
Chart.defaults.font.family = 'DM Sans';

buildShell('dashboard', 'SCMS Dataset Analytics');

var body = document.getElementById('page-body');

/* ── SCMS dataset insights ────────────────────────────────────────────────
   Values computed from SCMS_Delivery_History_Dataset.csv
   (delayed = Is_Delayed column, i.e. delivered after scheduled date)
─────────────────────────────────────────────────────────────────────────── */

var SCMS_STATS = {
  total_shipments:  10324,
  delayed:          4366,
  on_time:          5958,
  delay_rate:       42.3,
  countries_served: 30
};

var MODE_DATA = [
  { mode:'Air',          total:3652, delayed:1326, avg_days:30 },
  { mode:'Air Charter',  total:322,  delayed:157,  avg_days:14 },
  { mode:'Air Freight',  total:3865, delayed:1434, avg_days:28 },
  { mode:'Sea',          total:1038, delayed:716,  avg_days:90 },
  { mode:'Truck',        total:1447, delayed:733,  avg_days:38 },
];

var COUNTRY_DATA = [
  { country:'Nigeria',       delayed:395, total:749 },
  { country:'South Africa',  delayed:346, total:945 },
  { country:'Uganda',        delayed:372, total:792 },
  { country:'Zimbabwe',      delayed:303, total:597 },
  { country:'Tanzania',      delayed:310, total:708 },
  { country:'Kenya',         delayed:244, total:659 },
  { country:'Zambia',        delayed:187, total:475 },
  { country:'DRC',           delayed:298, total:534 },
];

var PRODUCT_DATA = [
  { group:'ARV',  count:8576 },
  { group:'HRDT', count:1652 },
  { group:'ANTM', count:50   },
  { group:'ACT',  count:23   },
  { group:'MRDT', count:23   },
];

var INCO_DATA = [
  { term:'EXW', delayed:1272, total:2798 },
  { term:'CIP', delayed:732,  total:1876 },
  { term:'FCA', delayed:1007, total:2132 },
  { term:'DDP', delayed:640,  total:1639 },
  { term:'DAP', delayed:464,  total:1157 },
  { term:'CIF', delayed:251,  total:722  },
];

var TOP_VENDORS = [
  { name:'Aurobindo Pharma',     shipments:2024, delay_rate:42 },
  { name:'Cipla Limited',        shipments:1807, delay_rate:42 },
  { name:'Mylan Laboratories',   shipments:1524, delay_rate:42 },
  { name:'Aspen Pharmacare',     shipments:1098, delay_rate:44 },
  { name:'Trinity Biotech, Plc', shipments:861,  delay_rate:41 },
  { name:'ABBVIE Ludwigshafen',  shipments:563,  delay_rate:44 },
];

/* ── Render page ─────────────────────────────────────────────────────────── */
renderPage();

function renderPage() {
  /* Dataset badge */
  var badge = document.createElement('div');
  badge.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:100px;background:rgba(0,102,255,0.1);border:1px solid rgba(0,102,255,0.25);color:#60a5fa;font-size:12px;font-weight:700;margin-bottom:20px';
  badge.innerHTML = '📦 SCMS Delivery History Dataset &nbsp;·&nbsp; USAID / data.usaid.gov &nbsp;·&nbsp; 10,324 shipments &nbsp;·&nbsp; 2006–2015';
  body.appendChild(badge);

  renderKPIs();
  renderCharts();
  renderCountryTable();
  renderVendorTable();
}

/* ── KPI cards ───────────────────────────────────────────────────────────── */
function renderKPIs() {
  var grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:24px';

  var cards = [
    { label:'Total Shipments',    val:'10,324', color:'var(--accent)',  sub:'2006–2015 SCMS data',    line:'green' },
    { label:'On-Time Deliveries', val:'5,958',  color:'var(--accent2)', sub:'57.7% success rate',     line:'blue'  },
    { label:'Delayed Shipments',  val:'4,366',  color:'var(--danger)',  sub:'42.3% delay rate',       line:'red'   },
    { label:'Countries Served',   val:'30',     color:'var(--warn)',    sub:'Avg lead: 36 days',      line:'amber' },
  ];
  var lineColors = { green:'var(--accent)', blue:'var(--accent2)', red:'var(--danger)', amber:'var(--warn)' };

  cards.forEach(function(c) {
    var div = document.createElement('div');
    div.style.cssText = 'background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px 20px;position:relative;overflow:hidden';
    div.innerHTML = '<div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:' + lineColors[c.line] + '"></div>'
      + '<div style="font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:0.07em;margin-bottom:8px">' + c.label + '</div>'
      + '<div style="font-family:var(--font-disp);font-size:30px;font-weight:800;letter-spacing:-0.04em;color:' + c.color + '">' + c.val + '</div>'
      + '<div style="font-size:12px;color:var(--muted);margin-top:3px">' + c.sub + '</div>';
    grid.appendChild(div);
  });
  body.appendChild(grid);
}

/* ── Charts ──────────────────────────────────────────────────────────────── */
function renderCharts() {
  var grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px';

  /* Chart 1: Delay rate by Shipment Mode */
  var c1 = makeChartCard('Delay Rate by Shipment Mode', 'chart-mode');
  /* Chart 2: Delay by INCO Term */
  var c2 = makeChartCard('Delays by INCO Term', 'chart-inco');
  /* Chart 3: Product Group distribution */
  var c3 = makeChartCard('Shipments by Product Group', 'chart-product');
  /* Chart 4: Top countries by delay count */
  var c4 = makeChartCard('Top Countries by Delay Count', 'chart-country');

  [c1,c2,c3,c4].forEach(function(c) { grid.appendChild(c); });
  body.appendChild(grid);

  /* Draw charts after DOM is ready */
  setTimeout(function() {
    drawModeChart();
    drawIncoChart();
    drawProductChart();
    drawCountryChart();
  }, 50);
}

function makeChartCard(title, canvasId) {
  var card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = '<div class="card-title"><span class="dot"></span>' + title + '</div>'
    + '<div style="height:200px;position:relative"><canvas id="' + canvasId + '"></canvas></div>';
  return card;
}

function drawModeChart() {
  var labels  = MODE_DATA.map(function(d) { return d.mode; });
  var delayed = MODE_DATA.map(function(d) { return Math.round(d.delayed/d.total*100); });
  var ontime  = MODE_DATA.map(function(d) { return 100 - Math.round(d.delayed/d.total*100); });
  new Chart(document.getElementById('chart-mode'), {
    type:'bar',
    data:{ labels:labels, datasets:[
      { label:'On-Time %', data:ontime, backgroundColor:'rgba(0,229,160,0.7)', borderRadius:4 },
      { label:'Delayed %', data:delayed, backgroundColor:'rgba(255,77,106,0.7)', borderRadius:4 }
    ]},
    options: barOpts()
  });
}

function drawIncoChart() {
  var labels  = INCO_DATA.map(function(d) { return d.term; });
  var delayed = INCO_DATA.map(function(d) { return d.delayed; });
  var ontime  = INCO_DATA.map(function(d) { return d.total - d.delayed; });
  new Chart(document.getElementById('chart-inco'), {
    type:'bar',
    data:{ labels:labels, datasets:[
      { label:'On-Time', data:ontime,  backgroundColor:'rgba(0,102,255,0.7)', borderRadius:4 },
      { label:'Delayed', data:delayed, backgroundColor:'rgba(245,158,11,0.7)', borderRadius:4 }
    ]},
    options: barOpts()
  });
}

function drawProductChart() {
  new Chart(document.getElementById('chart-product'), {
    type:'doughnut',
    data:{
      labels: PRODUCT_DATA.map(function(d){ return d.group; }),
      datasets:[{
        data: PRODUCT_DATA.map(function(d){ return d.count; }),
        backgroundColor:['rgba(0,229,160,0.8)','rgba(0,102,255,0.8)','rgba(245,158,11,0.8)','rgba(255,77,106,0.8)','rgba(168,85,247,0.8)'],
        borderWidth:0, hoverOffset:6
      }]
    },
    options:{ responsive:true, maintainAspectRatio:false, cutout:'68%',
      plugins:{ legend:{ position:'right', labels:{ padding:12, font:{size:11} } } } }
  });
}

function drawCountryChart() {
  var sorted = COUNTRY_DATA.slice().sort(function(a,b){ return b.delayed-a.delayed; });
  new Chart(document.getElementById('chart-country'), {
    type:'bar',
    data:{
      labels: sorted.map(function(d){ return d.country; }),
      datasets:[{
        label:'Delayed Shipments',
        data: sorted.map(function(d){ return d.delayed; }),
        backgroundColor:'rgba(255,77,106,0.7)', borderRadius:4
      }]
    },
    options:{ ...barOpts(), indexAxis:'y' }
  });
}

function barOpts() {
  return {
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{ labels:{ padding:10, font:{size:11} } } },
    scales:{
      x:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{font:{size:10}} },
      y:{ grid:{color:'rgba(255,255,255,0.04)'}, ticks:{font:{size:10}} }
    }
  };
}

/* ── Country Delay Table ─────────────────────────────────────────────────── */
function renderCountryTable() {
  var card = document.createElement('div');
  card.className = 'card';
  card.style.marginBottom = '20px';
  card.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">'
    + '<span style="font-family:var(--font-disp);font-weight:700;font-size:16px">Delay Rate by Country</span>'
    + '<span class="badge badge-blue">SCMS Dataset</span></div>';

  var sorted = COUNTRY_DATA.slice().sort(function(a,b){ return (b.delayed/b.total) - (a.delayed/a.total); });
  var html = '<div class="table-wrap"><table><thead><tr>'
    + '<th>Country</th><th>Total Shipments</th><th>Delayed</th><th>Delay Rate</th><th>Risk</th>'
    + '</tr></thead><tbody>';

  sorted.forEach(function(d) {
    var rate = Math.round(d.delayed/d.total*100);
    var risk = rate > 50 ? 'High' : rate > 35 ? 'Medium' : 'Low';
    var riskColor = risk === 'High' ? 'var(--danger)' : risk === 'Medium' ? 'var(--warn)' : 'var(--accent)';
    html += '<tr>'
      + '<td style="font-family:var(--font-disp);font-weight:600;color:var(--text)">' + d.country + '</td>'
      + '<td style="color:var(--text2)">' + d.total.toLocaleString() + '</td>'
      + '<td style="color:var(--danger)">' + d.delayed + '</td>'
      + '<td>'
      +   '<div style="display:flex;align-items:center;gap:8px">'
      +     '<div style="width:80px;height:5px;border-radius:3px;background:var(--surface2);overflow:hidden">'
      +       '<div style="width:' + rate + '%;height:100%;background:' + riskColor + '"></div>'
      +     '</div>'
      +     '<span style="font-size:12px;font-weight:600;color:' + riskColor + '">' + rate + '%</span>'
      +   '</div>'
      + '</td>'
      + '<td><span style="display:inline-flex;align-items:center;gap:5px;padding:3px 11px;border-radius:100px;font-size:11px;font-weight:600;background:' + riskColor.replace(')', ',0.1)').replace('var(','rgba(') + ';color:' + riskColor + '">'
      +   '<span style="width:5px;height:5px;border-radius:50%;background:currentColor;display:inline-block"></span>' + risk + '</span></td>'
      + '</tr>';
  });
  html += '</tbody></table></div>';
  card.innerHTML += html;
  body.appendChild(card);
}

/* ── Vendor Performance Table ────────────────────────────────────────────── */
function renderVendorTable() {
  var card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">'
    + '<span style="font-family:var(--font-disp);font-weight:700;font-size:16px">Vendor Performance</span>'
    + '<span class="badge badge-gray">Top Vendors by Volume</span></div>';

  var html = '<div class="table-wrap"><table><thead><tr>'
    + '<th>Vendor</th><th>Shipments</th><th>Delay Rate</th><th>Performance</th>'
    + '</tr></thead><tbody>';

  TOP_VENDORS.forEach(function(v) {
    var perfColor = v.delay_rate < 32 ? 'var(--accent)' : v.delay_rate < 40 ? 'var(--warn)' : 'var(--danger)';
    var perfLabel = v.delay_rate < 32 ? 'Good' : v.delay_rate < 40 ? 'Average' : 'Below Avg';
    html += '<tr>'
      + '<td style="font-weight:600;color:var(--text)">' + v.name + '</td>'
      + '<td style="color:var(--text2)">' + v.shipments.toLocaleString() + '</td>'
      + '<td>'
      +   '<div style="display:flex;align-items:center;gap:8px">'
      +     '<div style="width:70px;height:5px;border-radius:3px;background:var(--surface2);overflow:hidden">'
      +       '<div style="width:' + v.delay_rate + '%;height:100%;background:' + perfColor + '"></div>'
      +     '</div>'
      +     '<span style="font-size:12px;color:var(--text2)">' + v.delay_rate + '%</span>'
      +   '</div>'
      + '</td>'
      + '<td><span class="badge" style="background:' + perfColor.replace(')', ',0.1)').replace('var(','rgba(') + ';color:' + perfColor + '">' + perfLabel + '</span></td>'
      + '</tr>';
  });
  html += '</tbody></table></div>';
  card.innerHTML += html;
  body.appendChild(card);
}
