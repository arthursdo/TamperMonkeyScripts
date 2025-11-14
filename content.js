// Força controles em vídeos existentes
function forceVideoControls() {
  const videos = document.querySelectorAll('video');
  videos.forEach(video => {
    video.setAttribute('controls', '');
    video.controls = true;
  });
}

// Executa imediatamente
forceVideoControls();

// Observa novos vídeos adicionados à página
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeName === 'VIDEO') {
        node.setAttribute('controls', '');
        node.controls = true;
      } else if (node.querySelectorAll) {
        const videos = node.querySelectorAll('video');
        videos.forEach(video => {
          video.setAttribute('controls', '');
          video.controls = true;
        });
      }
    });
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Reaplica periodicamente (backup)
setInterval(forceVideoControls, 2000);