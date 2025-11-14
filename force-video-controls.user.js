// ==UserScript==
// @name         Force Video Controls + Remove Instagram Volume Control
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Força a exibição de controles em todos os vídeos e remove o controle de volume flutuante do Instagram
// @author       arthursdo
// @match        *://*/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // Função para forçar controles em todos os vídeos
    function forceVideoControls() {
        document.querySelectorAll('video').forEach(v => {
            v.setAttribute('controls', '');
            v.controls = true;
        });
    }

    // Função para remover o controle de volume flutuante do Instagram
    function removeInstagramVolumeControl() {
        if (window.location.hostname.includes('instagram.com')) {
            document.querySelectorAll('div[data-instancekey^="id-vpuid-"]').forEach(div => {
                // Verifica se contém o controle de volume
                if (div.querySelector('div[aria-label="Adjust volume"][role="slider"]')) {
                    div.remove();
                }
            });
        }
    }

    // Executa imediatamente
    forceVideoControls();
    removeInstagramVolumeControl();

    // Reaplica a cada 1 segundo para novos vídeos
    setInterval(() => {
        document.querySelectorAll('video:not([controls])').forEach(v => {
            v.setAttribute('controls', '');
            v.controls = true;
        });
        removeInstagramVolumeControl();
    }, 1000);

    // Observer para detectar novos elementos adicionados
    const observer = new MutationObserver((mutations) => {
        let shouldCheckVideos = false;
        let shouldCheckInstagram = false;

        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (node.nodeName === 'VIDEO') {
                    shouldCheckVideos = true;
                } else if (node.nodeType === 1) {
                    if (node.querySelector && node.querySelector('video')) {
                        shouldCheckVideos = true;
                    }
                    if (window.location.hostname.includes('instagram.com')) {
                        if (node.getAttribute && node.getAttribute('data-instancekey')?.startsWith('id-vpuid-')) {
                            shouldCheckInstagram = true;
                        } else if (node.querySelector && node.querySelector('div[data-instancekey^="id-vpuid-"]')) {
                            shouldCheckInstagram = true;
                        }
                    }
                }
            });
        });

        if (shouldCheckVideos) {
            forceVideoControls();
        }
        if (shouldCheckInstagram) {
            removeInstagramVolumeControl();
        }
    });

    // Inicia o observer
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    console.log('✅ Force Video Controls + Remove Instagram Volume Control - Ativo');
})();