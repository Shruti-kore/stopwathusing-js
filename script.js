var minSec = document.querySelector('#min-sec')
var militxt = document.querySelector('#mili')
var btnStart = document.querySelector('#btn-start')
var btnLap = document.querySelector('#btn-lap')
var lapContainer = document.querySelector('.container .lap-con')
var laps = []
btnLap.disabled = true
var miliseconds = 0, seconds = 0, minutes = 0
var stopwatch = null

btnStart.addEventListener('click', () => {
    if (btnStart.innerHTML === 'Start') {
        btnStart.innerHTML = 'Stop'
        btnStart.classList.add('stop')
        btnLap.disabled = false
        stopwatch = setInterval(() => {
            miliseconds += 50
            if (miliseconds >= 1000) {
                miliseconds = 0
                seconds += 1
            }
            if (seconds > 59) {
                seconds = 0
                minutes += 1
            }

            let milistr = Number(miliseconds/10) < 10 ? `0${Number.parseInt(miliseconds/10)}` : Number.parseInt(miliseconds/10)
            let secondsstr = seconds<10?`0${seconds}`:seconds
            let minstr=minutes<10?`0${minutes}`:minutes

            minSec.innerHTML=`${minstr}:${secondsstr}`
            militxt.innerHTML=milistr
        },50)
    }
    else if(btnStart.innerHTML==='Stop'){
        clearInterval(stopwatch)
        lapContainer.innerHTML=''
        btnStart.classList.remove('stop')
        btnStart.innerHTML='start'
        militxt.innerHTML='00:00'
        minSec.innerHTML='00:00'
        btnLap.setAttribute('disabled',false)
    }
})
btnLap.addEventListener('click', () => {
    let milistr = Number(miliseconds / 10) < 10 ? `0${Number.parseInt(miliseconds / 10)}` : Number.parseInt(miliseconds / 10)
    let secondsstr = seconds < 10 ? `0${seconds}` : seconds
    let minstr = minutes < 10 ? `0${minutes}` : minutes
    let data = `${minstr}:${secondsstr}:${milistr}`
    laps.unshift(data)
    addLaps()
})

function addLaps() {
    lapContainer.innerHTML = ''
    laps.map((lap, index) => {
        let lapDiv = document.createElement('div')
        lapDiv.classList.add('lap')
        let seq = document.createElement('p')
        seq.innerHTML = index + 1
        let lapData = document.createElement('p')
        lapData.innerHTML = lap
        lapData.classList.add('timer')
        lapDiv.appendChild(seq)
        lapDiv.appendChild(lapData)
        lapContainer.appendChild(lapDiv)
})
}