const video = document.getElementById('camera')

const photos = document.getElementById('photos')

/* =========================
   IMAGENS
========================= */

const cachorro = new Image()
cachorro.src = './assets/dog.png'

const gato = new Image()
gato.src = './assets/cat.png'

const batman = new Image()
batman.src = './assets/batman.png'

/* =========================
   INICIAR CAMERA
========================= */

async function startCamera() {

    try {

        const stream =
            await navigator.mediaDevices.getUserMedia({
                video: true
            })

        video.srcObject = stream

    } catch (error) {

        alert(
            'Erro ao acessar câmera: ' +
            error.message
        )
    }
}

/* =========================
   CARREGAR MODELOS
========================= */

async function carregarModelos() {

    await faceapi.nets.tinyFaceDetector.loadFromUri(
        './models'
    )

    await faceapi.nets.faceLandmark68Net.loadFromUri(
        './models'
    )

    console.log('Modelos carregados!')
}

/* =========================
   CAPTURAR FOTO
========================= */

async function capturarPhoto(efeito) {

    const photo =
        document.createElement('canvas')

    photo.width = video.videoWidth

    photo.height = video.videoHeight

    const context =
        photo.getContext('2d')

    /* =========================
       ESPELHAR FOTO
    ========================= */

    context.translate(photo.width, 0)

    context.scale(-1, 1)

    /* =========================
       FILTROS BASICOS
    ========================= */

    switch (efeito) {

        case 'cinza':
            context.filter =
                'grayscale(100%)'
            break

        case 'antiga':
            context.filter =
                'sepia(100%)'
            break

        case 'desfoque':
            context.filter =
                'blur(3px)'
            break

        case 'brilho':
            context.filter =
                'brightness(200%)'
            break

        case 'saturacao':
            context.filter =
                'saturate(200%)'
            break

        case 'opacity':
            context.filter =
                'opacity(50%)'
            break

        default:
            context.filter = 'none'
    }

    /* =========================
       DESENHAR VIDEO
    ========================= */

    context.drawImage(
        video,
        0,
        0,
        photo.width,
        photo.height
    )

    /* =========================
       DETECTAR ROSTOS
    ========================= */

    const detections = await faceapi
        .detectAllFaces(
            video,
            new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceLandmarks()

    /* =========================
       EFEITOS FACE API
    ========================= */

    detections.forEach((detection) => {

        const landmarks =
            detection.landmarks

        const leftEye =
            landmarks.getLeftEye()

        const rightEye =
            landmarks.getRightEye()

        const nose =
            landmarks.getNose()

        const olhoEsquerdoX =
            leftEye[0].x

        const olhoEsquerdoY =
            leftEye[0].y

        const olhoDireitoX =
            rightEye[3].x

        const olhoDireitoY =
            rightEye[3].y

        const narizX =
            nose[3].x

        const narizY =
            nose[3].y

        const larguraOlhos =
            olhoDireitoX -
            olhoEsquerdoX

        /* =========================
           BATMAN
        ========================= */

        if (efeito === 'batman') {

            const largura =
                larguraOlhos + 180

            const altura =
                largura * 0.7

            context.drawImage(
                batman,

                photo.width -
                olhoDireitoX -
                100,

                olhoEsquerdoY - 90,

                largura,

                altura
            )
        }

        /* =========================
           CACHORRO
        ========================= */

        if (efeito === 'cachorro') {

            const largura =
                larguraOlhos + 220

            const altura =
                largura * 0.9

            context.drawImage(
                cachorro,

                photo.width -
                olhoDireitoX -
                110,

                olhoEsquerdoY - 150,

                largura,

                altura
            )
        }

        /* =========================
           GATO
        ========================= */

        if (efeito === 'gato') {

            const largura =
                larguraOlhos + 220

            const altura =
                largura * 0.9

            context.drawImage(
                gato,

                photo.width -
                olhoDireitoX -
                110,

                olhoEsquerdoY - 160,

                largura,

                altura
            )
        }

        /* =========================
           CORAÇÃO
        ========================= */

        if (efeito === 'coracao') {

            context.font =
                '70px Arial'

            context.fillStyle =
                '#ff4da6'

            context.shadowColor =
                '#ff4da6'

            context.shadowBlur = 20

            context.fillText(
                '💖',

                photo.width -
                olhoEsquerdoX -
                35,

                olhoEsquerdoY + 20
            )

            context.fillText(
                '💖',

                photo.width -
                olhoDireitoX -
                35,

                olhoDireitoY + 20
            )
        }

        /* =========================
           SCANNER
        ========================= */

        if (efeito === 'scanner') {

            const box =
                detection.detection.box

            const x =
                photo.width -
                box.x -
                box.width

            const y = box.y

            context.strokeStyle =
                '#00ff88'

            context.lineWidth = 4

            context.shadowColor =
                '#00ff88'

            context.shadowBlur = 20

            context.strokeRect(
                x,

                y,

                box.width,

                box.height
            )

            context.font =
                '25px Courier New'

            context.fillStyle =
                '#00ff88'

            context.fillText(
                'FACE DETECTED',

                x,

                y - 20
            )
        }

        /* =========================
           CYBERPUNK
        ========================= */

        if (efeito === 'cyberpunk') {

            const box =
                detection.detection.box

            const x =
                photo.width -
                box.x -
                box.width

            const y = box.y

            /* ESCURECER */

            context.fillStyle =
                'rgba(0,0,40,0.35)'

            context.fillRect(
                0,
                0,
                photo.width,
                photo.height
            )

            /* BORDA */

            context.strokeStyle =
                '#00ffff'

            context.lineWidth = 4

            context.shadowColor =
                '#00ffff'

            context.shadowBlur = 25

            context.strokeRect(
                x,

                y,

                box.width,

                box.height
            )

            /* OLHOS */

            context.fillStyle =
                '#ff00ff'

            context.beginPath()

            context.arc(
                photo.width -
                olhoDireitoX,

                olhoDireitoY,

                10,

                0,

                Math.PI * 2
            )

            context.fill()

            context.beginPath()

            context.arc(
                photo.width -
                olhoEsquerdoX,

                olhoEsquerdoY,

                10,

                0,

                Math.PI * 2
            )

            context.fill()

            /* NARIZ */

            context.strokeStyle =
                '#00ffff'

            context.beginPath()

            context.arc(
                photo.width -
                narizX,

                narizY,

                15,

                0,

                Math.PI * 2
            )

            context.stroke()

            /* TEXTO */

            context.font =
                '25px Courier New'

            context.fillStyle =
                '#00ffff'

            context.fillText(
                'CYBER SCAN',

                x,

                y - 20
            )

            /* LINHAS */

            for (
                let i = 0;
                i < photo.height;
                i += 8
            ) {

                context.strokeStyle =
                    'rgba(0,255,255,0.08)'

                context.beginPath()

                context.moveTo(0, i)

                context.lineTo(
                    photo.width,
                    i
                )

                context.stroke()
            }
        }

    })

    /* =========================
       MOSTRAR FOTO
    ========================= */

    photos.appendChild(photo)
}

/* =========================
   INICIAR
========================= */

async function iniciar() {

    await carregarModelos()

    await startCamera()
}

iniciar()