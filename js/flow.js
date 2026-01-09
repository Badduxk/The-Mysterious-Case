const videoIntroId = VIDEOS.INTRO; 
const choicesOverlay = document.getElementById('choices');
let player;

player = new Vimeo.Player('player', {
    id: videoIntroId,
    autoplay: true, 
    muted: false,
    controls: true, 
    responsive: true
});

player.play().catch(function(error) {
    if (error.name === 'NotAllowedError') {
        console.log('Autoplay suara diblokir, video di-mute.');
        player.setMuted(true);
        player.play();
    }
});

player.on('ended', onVideoEnded);

function onVideoEnded() {
    player.getVideoId().then(currentId => {
        
        if (currentId === VIDEOS.INTRO) {
            showChoices([
                { label: 'Melerai', action: () => playNext(VIDEOS.MELERAI1) },
                { label: 'Diam Saja', action: () => playNext(VIDEOS.DIAM1) },
                { label: 'Roasting', action: () => playNext(VIDEOS.ROASTING1) }
            ]);
        }
        
        else if (currentId === VIDEOS.MELERAI1) {
            showChoices([
                { label: 'Tonton Lagi', action: () => playNext(VIDEOS.INTRO) },
                { label: 'Kembali ke Menu', action: () => window.location.href = 'index.html' }
            ]);
        }

        else if (currentId === VIDEOS.DIAM1) {
            playNext(VIDEOS.SCENE_2);
        }

        else if (currentId === VIDEOS.ROASTING1) {

             playNext(VIDEOS.SCENE_2);
        }

        else if (currentId === VIDEOS.SCENE_2) {
            showChoices([
                { 
                    label: 'Diam', 
                    action: () => playNext(VIDEOS.DIAM2)                     },
                    { 
                        label: 'Marah', 
                        action: () => playNext(VIDEOS.MARAH2) 
                    }
                ]);
            }

        else if (currentId === VIDEOS.DIAM2 || currentId === VIDEOS.MARAH2) {
            playNext(VIDEOS.SCENE_3);
        }

        else if (currentId === VIDEOS.SCENE_3) {
            showChoices([
                { label: 'Cek Tubuh Upi', action: () => playNext(VIDEOS.CEKTUBUH3) },
                { label: 'Cek Sekitar', action: () => playNext(VIDEOS.CEKSEKITAR3) }
            ]);
        }

        else if (currentId === VIDEOS.CEKTUBUH3 || currentId === VIDEOS.CEKSEKITAR3) {
            playNext(VIDEOS.SCENE_4);
        }

        else if (currentId === VIDEOS.SCENE_4) {
            showChoices([
                { label: 'Pukul Menggunakan Kaki', action: () => playNext(VIDEOS.PUKULKAKI4) },
                { label: 'Pukul Menggunakan Tangan', action: () => playNext(VIDEOS.PUKULTANGAN4) }
            ]);
        }

        else if (currentId === VIDEOS.PUKULKAKI4 || currentId === VIDEOS.PUKULTANGAN4) {
            playNext(VIDEOS.SCENE_5);
        }

        else if (currentId === VIDEOS.SCENE_5) {
            showChoices([
                { label: 'Lempar Pisau', action: () => playNext(VIDEOS.LEMPARPISAU5) },
                { label: 'Rendra Lanjut Memukul', action: () => playNext(VIDEOS.LANJUTPUKUL5) }
            ]);
        }

        else if (currentId === VIDEOS.LEMPARPISAU5) {
            showChoices([
                { label: 'Tonton Lagi', action: () => playNext(VIDEOS.INTRO) },
                { label: 'Kembali ke Menu', action: () => window.location.href = 'index.html' }
            ]);
        }

        else if (currentId === VIDEOS.LANJUTPUKUL5) {
            playNext(VIDEOS.SCENE_6);
        }
        

    });
}

function playNext(videoId) {
    choicesOverlay.classList.remove('active');
    
    player.loadVideo(videoId).then(() => {
        player.setMuted(false); 
        player.play();
    });
}

function showChoices(choicesData) {
    let htmlContent = `
        <div class="choices-container">
            <h2 class="choices-title">PILIHANMU?</h2>
            <div class="choices-buttons"></div>
        </div>
    `;

    choicesOverlay.innerHTML = htmlContent;
    const buttonsContainer = choicesOverlay.querySelector('.choices-buttons');

    choicesData.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerText = choice.label;
        btn.onclick = choice.action;
        buttonsContainer.appendChild(btn);
    });

    choicesOverlay.classList.add('active');
}