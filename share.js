const share = document.querySelector('#share');
if (['https:', 'http:'].includes(location.protocol)) {
  share.hidden = false;
  share.addEventListener('click', () => {
    const url = new URL(location.href);
    url.search = '';
    url.hash = '';
    const code = new ArchiveQRCode(0, 0); // Automatic version, medium error correction.
    code.addData(url.href);
    code.make();
    const modules = code.getModuleCount();
    const scale = 16;
    const margin = 4;
    const canvas = document.querySelector('#code');
    canvas.width = canvas.height = (modules + 2 * margin) * scale;
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#000';
    for (let row = 0; row < modules; row++) {
      for (let column = 0; column < modules; column++) {
        if (code.isDark(row, column)) {
          context.fillRect((column + margin) * scale, (row + margin) * scale, scale, scale);
        }
      }
    }
    document.querySelector('#address').textContent = url.href;
    document.querySelector('#save').href = canvas.toDataURL('image/png');
    document.querySelector('#qr-dialog').showModal();
  });
}
