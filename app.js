const checks = document.querySelector('#checks');
const cameraButton = document.querySelector('#camera-start');
const stopButton = document.querySelector('#camera-stop');
const preview = document.querySelector('#preview');
const result = document.querySelector('#camera-result');
let cameraStream;

function row(label, detail, status, kind = 'neutral') {
  return `<div class="check"><div><div class="check-label">${label}</div><div class="check-detail">${detail}</div></div><span class="badge ${kind}">${status}</span></div>`;
}

async function permissionState(name) {
  if (!navigator.permissions?.query) return 'Not reported by this browser';
  try { return (await navigator.permissions.query({ name })).state; }
  catch { return 'Not supported'; }
}

async function refreshChecks() {
  const secure = window.isSecureContext;
  const camera = await permissionState('camera');
  const notifications = await permissionState('notifications');
  const cameraKind = camera === 'granted' ? 'warn' : camera === 'denied' ? 'good' : 'neutral';
  const notificationKind = notifications === 'granted' ? 'warn' : notifications === 'denied' ? 'good' : 'neutral';
  checks.innerHTML = [
    row('Secure connection', secure ? 'Browser marks this page as a secure context' : 'Camera APIs generally require HTTPS or localhost', secure ? 'Secure' : 'Needs HTTPS', secure ? 'good' : 'warn'),
    row('Camera permission', `Browser-reported state: ${camera}`, camera, cameraKind),
    row('Notifications', `Browser-reported state: ${notifications}`, notifications, notificationKind),
    row('Message access', 'Web pages cannot read other apps’ chats', 'Unavailable', 'good'),
  ].join('');
}

cameraButton.addEventListener('click', async () => {
  result.classList.remove('error');
  if (!navigator.mediaDevices?.getUserMedia) {
    result.textContent = 'Camera access is unavailable here. Open this page over HTTPS in a supported browser.';
    result.classList.add('error');
    return;
  }
  cameraButton.disabled = true;
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    preview.srcObject = cameraStream;
    preview.hidden = false;
    stopButton.hidden = false;
    result.textContent = 'Camera is active in this page. The preview is not recorded or uploaded.';
    await refreshChecks();
  } catch (error) {
    result.textContent = error.name === 'NotAllowedError' ? 'Permission was denied or blocked in browser settings.' : 'Camera could not start. Check that it is available and try again.';
    result.classList.add('error');
    await refreshChecks();
  } finally { cameraButton.disabled = false; }
});

function stopCamera() {
  cameraStream?.getTracks().forEach(track => track.stop());
  cameraStream = undefined;
  preview.srcObject = null;
  preview.hidden = true;
  stopButton.hidden = true;
  result.textContent = 'Camera stopped.';
  refreshChecks();
}

stopButton.addEventListener('click', stopCamera);
document.querySelector('#refresh').addEventListener('click', refreshChecks);
window.addEventListener('pagehide', () => cameraStream?.getTracks().forEach(track => track.stop()));
refreshChecks();
