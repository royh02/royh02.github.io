const $ = selector => document.querySelector(selector);
const state = { phase: 'frame', photos: [], selected: [], frame: 'milk', filter: 'natural', generation: 0, stream: null };
const frames = { Milk: '#fffdf9', Rose: '#f8e5e8', Lilac: '#ece7f5', Butter: '#f7efcf', Peach: '#ffe1d2', Mint: '#dff0e6', Sky: '#dfeaf8', Cherry: '#fae0e5' };
const filters = { Natural: 'none', Warm: 'sepia(.22) saturate(1.15)', Mono: 'grayscale(1)', Soft: 'brightness(1.08) saturate(.8)' };

function show(name) {
  state.phase = name;
  document.querySelectorAll('.screen').forEach(screen => screen.hidden = true);
  $(`#${name}-screen`).hidden = false;
  document.querySelectorAll('[data-step]').forEach(step => step.classList.toggle('active', step.dataset.step === name));
}

function drawDemo(canvas, index) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = ['#c8d8ca', '#edd1c9', '#ded8ec', '#f0dfb0'][index % 4];
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#f4d1ad'; ctx.beginPath(); ctx.arc(canvas.width / 2, canvas.height * .4, canvas.height * .16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#536458'; ctx.fillRect(canvas.width * .25, canvas.height * .58, canvas.width * .5, canvas.height * .42);
  ctx.fillStyle = '#fff'; ctx.font = '24px sans-serif'; ctx.fillText(`POSE ${index + 1}`, 24, 34);
}

function renderStrip() {
  if (state.selected.length !== 4) return;
  const canvas = $('#strip-preview'), ctx = canvas.getContext('2d');
  ctx.fillStyle = Object.values(frames)[state.frame]; ctx.fillRect(0, 0, 600, 1800);
  const decorations = ['✿', '♡', '✦', '❀', '✧', '♥', '✿', '♡'];
  ctx.fillStyle = '#b76a7e'; ctx.font = '38px Georgia';
  for (let i = 0; i < 4; i++) {
    ctx.fillText(decorations[(state.frame + i) % decorations.length], 10, 235 + i * 420);
    ctx.fillText(decorations[(state.frame + i + 3) % decorations.length], 550, 390 + i * 420);
  }
  state.selected.forEach((photoIndex, slot) => {
    ctx.save(); ctx.filter = Object.values(filters)[state.filter];
    ctx.drawImage(state.photos[photoIndex], 45, 40 + slot * 420, 510, 360); ctx.restore();
  });
  if ($('#show-date').checked) {
    ctx.fillStyle = '#555'; ctx.font = '22px sans-serif';
    ctx.fillText(new Date().toLocaleDateString(), 45, 1680);
  }
  ctx.fillStyle = '#333'; ctx.font = '28px sans-serif'; ctx.fillText($('#caption').value || 'fourfold', 45, 1740);
  $('#pickup-strip').getContext('2d').drawImage(canvas, 0, 0);
}

Object.entries(frames).forEach(([name, color], index) => {
  const button = document.createElement('button'); button.textContent = name; button.style.background = color;
  button.className = 'frame-choice'; button.setAttribute('aria-pressed', String(index === 0));
  button.onclick = () => { state.frame = index; $('#color-name').textContent = name; document.querySelectorAll('#frame-options button').forEach(item => item.setAttribute('aria-pressed', String(item === button))); renderStrip(); };
  $('#frame-options').append(button);
  const swatch = document.createElement('button'); swatch.className = 'color-choice'; swatch.setAttribute('aria-label', name); swatch.setAttribute('aria-pressed', String(index === 0)); swatch.style.background = color; swatch.onclick = () => button.click(); $('#color-options').append(swatch);
});
Object.entries(filters).forEach(([name], index) => {
  const button = document.createElement('button'); button.textContent = name; button.setAttribute('aria-pressed', String(index === 0));
  button.onclick = () => { state.filter = index; document.querySelectorAll('#filter-options button').forEach(item => item.setAttribute('aria-pressed', String(item === button))); renderStrip(); };
  $('#filter-options').append(button);
});

async function capture(demo = false) {
  const generation = ++state.generation;
  state.photos = []; state.selected = [];
  $('#start-capture').hidden = true; $('#cancel-capture').hidden = false;
  if (!demo) {
    try {
      state.stream = await navigator.mediaDevices.getUserMedia({ video: { deviceId: $('#camera-select').value ? { exact: $('#camera-select').value } : undefined }, audio: false });
      if (generation !== state.generation) { state.stream.getTracks().forEach(track => track.stop()); return; }
      $('#video').srcObject = state.stream; $('#video').hidden = false; $('#camera-welcome').hidden = true; await $('#video').play();
    } catch { $('#camera-status').textContent = 'Camera unavailable. Check permission or try demo photos.'; $('#start-capture').hidden = false; $('#cancel-capture').hidden = true; return; }
  } else $('#camera-welcome').hidden = true;
  for (let index = 0; index < 8; index++) {
    if (generation !== state.generation) return;
    $('#shot-progress').textContent = `Photo ${index + 1} of 8`;
    $('#pose-prompt').hidden = false;
    $('#pose-prompt').innerHTML = `Photo ${index + 1} of 8 · Get ready <button type="button" id="ready-shot">I'm ready</button>`;
    await new Promise(resolve => $('#ready-shot').addEventListener('click', resolve, { once: true }));
    $('#pose-prompt').innerHTML = `3 · 2 · 1 <span>Get into your pose!</span>`;
    for (let second = Number($('#timer').value); second > 0; second--) {
      if (generation !== state.generation) return;
      $('#countdown').textContent = String(second);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    if (generation !== state.generation) return;
    const canvas = document.createElement('canvas'); canvas.width = 600; canvas.height = 450;
    if (demo) drawDemo(canvas, index); else canvas.getContext('2d').drawImage($('#video'), 0, 0, 600, 450);
    state.photos.push(canvas); $('#shot-progress').textContent = `${index + 1} of 8 photos`;
  }
  if (state.stream) { state.stream.getTracks().forEach(track => track.stop()); state.stream = null; }
  $('#countdown').textContent = ''; $('#pose-prompt').hidden = true; $('#start-capture').hidden = false; $('#cancel-capture').hidden = true;
  buildSelection(); show('select');
}

function buildSelection() {
  const grid = $('#photo-grid'); grid.replaceChildren(); state.selected = [];
  $('#select-continue').disabled = true; $('#selection-count').textContent = '0 / 4 selected';
  state.photos.forEach((photo, index) => {
    const button = document.createElement('button'); button.className = 'photo-choice'; button.setAttribute('aria-label', `Select photo ${index + 1}`);
    const image = document.createElement('img'); image.src = photo.toDataURL(); button.append(image);
    button.onclick = () => {
      if (state.selected.includes(index)) state.selected = state.selected.filter(value => value !== index);
      else if (state.selected.length < 4) state.selected.push(index);
      button.classList.toggle('selected', state.selected.includes(index));
      button.setAttribute('aria-pressed', String(state.selected.includes(index)));
      button.dataset.order = state.selected.includes(index) ? String(state.selected.indexOf(index) + 1) : '';
      $('#selection-count').textContent = `${state.selected.length} / 4 selected`;
      $('#select-continue').disabled = state.selected.length !== 4;
    };
    grid.append(button);
  });
}

$('#frame-continue').onclick = () => show('camera');
$('#try-demo').onclick = () => capture(true);
$('#enable-camera').onclick = () => capture(false);
$('#start-capture').onclick = () => capture(false);
$('#cancel-capture').onclick = () => { state.generation++; if (state.stream) state.stream.getTracks().forEach(track => track.stop()); state.stream = null; $('#countdown').textContent = ''; $('#camera-welcome').hidden = false; $('#start-capture').hidden = false; $('#cancel-capture').hidden = true; };
$('#select-continue').onclick = () => { show('style'); renderStrip(); };
$('#retake-all').onclick = () => $('#retake-dialog').showModal();
$('#confirm-retake').onclick = () => { $('#retake-dialog').close(); show('camera'); };
$('#keep-photos').onclick = () => $('#retake-dialog').close();
$('#back-select').onclick = () => show('select');
$('#caption').oninput = renderStrip; $('#show-date').onchange = renderStrip;
$('#save-local').onclick = () => { renderStrip(); const link = document.createElement('a'); link.href = $('#strip-preview').toDataURL(); link.download = 'fourfold.png'; link.click(); };
$('#publish')?.addEventListener('click', async () => {
  renderStrip(); $('#publish').disabled = true; $('#upload-status').textContent = 'Saving your photos…';
  try {
    const photos = await Promise.all(state.photos.map(canvas => new Promise(resolve => canvas.toBlob(blob => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(blob); }, 'image/jpeg', .86))));
    const response = await fetch('/api/sessions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ strip: $('#strip-preview').toDataURL('image/png'), photos, eventName: $('#event-name').value }) });
    if (!response.ok) throw new Error((await response.json()).error || 'Upload failed');
    const result = await response.json(); $('#qr-image').src = result.qrDataUrl; $('#pickup-link').href = result.url;
    $('#expiry-label').textContent = `Available for seven days, until ${new Date(result.expiresAt).toLocaleString()}.`;
    $('#local-warning').hidden = Boolean((await (await fetch('/api/config')).json()).publicUrl);
    show('pickup');
  } catch (error) { $('#upload-status').textContent = `${error.message} You can still save the strip here.`; }
  finally { $('#publish').disabled = false; }
});
$('#new-session').onclick = () => { state.generation++; location.reload(); };
$('#pickup-save').onclick = () => $('#save-local').click();
$('#fullscreen').onclick = () => document.documentElement.requestFullscreen?.();
$('#settings-button').onclick = async () => { $('#settings').showModal(); try { const stream = await navigator.mediaDevices.getUserMedia({ video: true }); stream.getTracks().forEach(track => track.stop()); const devices = await navigator.mediaDevices.enumerateDevices(); $('#camera-select').replaceChildren(new Option('Default camera', ''), ...devices.filter(device => device.kind === 'videoinput').map((device, index) => new Option(device.label || `Camera ${index + 1}`, device.deviceId))); } catch { $('#hosting-status').textContent = 'Allow camera access to list connected cameras.'; } };
$('#event-name').oninput = event => { $('#event-label').textContent = event.target.value || 'A little get-together'; };
$('#timer').onchange = event => { $('#timer-hint').textContent = `${event.target.value} seconds to find each pose`; };
$('#hosting-status').textContent = 'Static demo. Photos stay on this device.';
