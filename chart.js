const chartFont = 'Pretendard, "Noto Sans KR", "Malgun Gothic", sans-serif';
const lineColor = '#879711';

function shortDate(date) {
  const [, month, day] = date.split('-');
  return `${Number(month)}.${Number(day)}`;
}

export function drawRankChart(canvas, history, { maxRank, window = 'day' } = {}) {
  const points = history.filter(({ date, rank }) => (
    /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isInteger(rank) && rank > 0
  ));
  const chartDescription = points.map(({ date, rank }) => `${date}: rank ${rank}`).join(', ');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', chartDescription
    ? `${window === 'week' ? 'Weekly' : 'Daily'} rank history. ${chartDescription}`
    : 'No rank history.');

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (width < 90 || height < 75) return;

  let context;
  try {
    context = canvas.getContext('2d');
  } catch {
    return;
  }
  if (!context) return;

  const scale = Math.min(canvas.ownerDocument.defaultView?.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.textBaseline = 'middle';

  if (points.length === 0) {
    context.font = `12px ${chartFont}`;
    context.textAlign = 'center';
    context.fillStyle = '#6b6f65';
    context.fillText('No rank history.', width / 2, height / 2);
    return;
  }

  const highestRankNumber = Math.max(maxRank || 4, ...points.map(({ rank }) => rank));
  const left = 32;
  const right = width - 15;
  const top = 21;
  const bottom = height - 24;
  const rankRange = Math.max(1, highestRankNumber - 1);
  const rankToY = (rank) => top + (rank - 1) / rankRange * (bottom - top);
  const positions = points.map((point, index) => ({
    ...point,
    x: points.length === 1 ? (left + right) / 2 : left + index * (right - left) / (points.length - 1),
    y: rankToY(point.rank),
  }));

  const intervals = Math.max(1, Math.min(3, Math.floor((bottom - top) / 25)));
  const tickStep = Math.ceil(rankRange / intervals);
  context.font = `11px ${chartFont}`;
  context.textAlign = 'right';
  context.fillStyle = '#696d62';
  context.strokeStyle = '#e6e9e0';
  context.lineWidth = 1;
  context.setLineDash([3, 4]);
  for (let tick = 1; tick <= highestRankNumber; tick += tickStep) {
    const y = rankToY(tick);
    context.fillText(`#${tick}`, left - 7, y);
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();
  }
  context.setLineDash([]);

  const first = positions[0];
  const last = positions[positions.length - 1];
  if (positions.length > 1) {
    const fill = context.createLinearGradient(0, top, 0, bottom);
    fill.addColorStop(0, 'rgba(207, 229, 72, .27)');
    fill.addColorStop(1, 'rgba(207, 229, 72, .04)');
    context.beginPath();
    context.moveTo(first.x, first.y);
    positions.slice(1).forEach(({ x, y }) => context.lineTo(x, y));
    context.lineTo(last.x, bottom);
    context.lineTo(first.x, bottom);
    context.closePath();
    context.fillStyle = fill;
    context.fill();

    context.beginPath();
    context.moveTo(first.x, first.y);
    positions.slice(1).forEach(({ x, y }) => context.lineTo(x, y));
    context.strokeStyle = lineColor;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.lineWidth = 2;
    context.stroke();
  }

  const labelStep = Math.max(1, Math.ceil(32 * (positions.length - 1) / (right - left)));
  context.textAlign = 'center';
  for (const [index, point] of positions.entries()) {
    const active = point === last;
    if (active) {
      context.beginPath();
      context.arc(point.x, point.y, 7, 0, Math.PI * 2);
      context.fillStyle = '#edf5b2';
      context.fill();
    }
    context.beginPath();
    context.arc(point.x, point.y, active ? 3.8 : 2.7, 0, Math.PI * 2);
    context.fillStyle = active ? '#69770b' : '#fff';
    context.strokeStyle = active ? '#69770b' : lineColor;
    context.lineWidth = 1.5;
    context.fill();
    context.stroke();

    if (active || (index % labelStep === 0 && positions.length - 1 - index >= labelStep)) {
      context.font = `${active ? 700 : 500} 11px ${chartFont}`;
      context.fillStyle = active ? '#424a16' : '#696d62';
      context.fillText(shortDate(point.date), point.x, height - 8);
    }
  }
}
