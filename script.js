function computeEstimate(){
  const timeStr = document.getElementById('time').value || '12:00';
  const hour = parseInt((timeStr.split(':')[0]||'12'),10);
  const isRush = (hour>=6 && hour<=9) || (hour>=15 && hour<=19);
  const perMile = isRush ? 4.0 : 3.25;
  const pax = Math.max(1, parseInt(document.getElementById('pax').value||'1',10));
  const distance = Math.max(1, parseInt(document.getElementById('distance').value||'1',10));
  const roundtrip = document.getElementById('roundtrip').checked;
  const multiplier = pax>8 ? 1.25 : 1.0;
  let subtotal = distance * perMile * multiplier;
  if (roundtrip) subtotal *= 1.8; // discount
  const total = Math.max(50, Math.round(subtotal));
  document.getElementById('estimateTotal').textContent = `$${total}`;
  document.getElementById('perMile').textContent = `Per‑mile: $${perMile.toFixed(2)} • Min $50 • (Final quote may vary.)`;
  document.getElementById('rushLabel').textContent = isRush ? '⚡ Rush Hour' : '✅ Off‑Peak';
}

['time','pax','distance','roundtrip'].forEach(id=>{
  const el = document.getElementById(id);
  el.addEventListener('input', computeEstimate);
  el.addEventListener('change', computeEstimate);
});
computeEstimate();
document.getElementById('year').textContent = new Date().getFullYear();