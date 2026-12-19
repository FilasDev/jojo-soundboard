const display=document.getElementById('display')
const videoDisplay=document.getElementById('video-display')
const thumbs=document.querySelectorAll('img')
const audios=document.querySelectorAll('audio')
const toggleBtn=document.getElementById('toggle')

let toggle='stand'
toggleBtn.style.backgroundImage = `url("images/jotaro-user-eyes.png")`

const replacements = {
    'arrivederci': 'sticky-fingers',
    'daga-kotowaru': 'heavens-door',
    'OH-NO': 'clackers',
    'yare-yare': 'ora-ora-ora',
    'sticky-fingers': 'arrivederci',
    'heavens-door': 'daga-kotowaru',
    'clackers': 'OH-NO',
    'ora-ora-ora': 'yare-yare',
}

function updateDisplay(audio){
    const text=audio.src.match(/(?<=\/)[^/]+(?=\.mp3)/)
    display.textContent=text[0].replace(/-/g,' ').toUpperCase()
    videoDisplay.src=audio.src.replace(/3$/,'4')
    videoDisplay.play()
}

function toggleStands(){
    const last=toggle
    toggle=toggle==='stand' ? 'user' : 'stand'
    thumbs.forEach((thumb)=>{
        thumb.src=thumb.src.replace(last,toggle)
    })
    audios.forEach((audio)=>{
        audio.src=audio.src.replaceAll(last,toggle)
        const name=audio.src.match(/(?<=\/)[^/]+(?=\.mp3$)/)?.[0]
        if(name.includes(toggle)){
            return
        }
        audio.src=audio.src.replace(name,replacements[name])
    })
    toggleBtn.textContent=`Switch to ${last}s`
    toggleBtn.style.backgroundImage = `url("images/jotaro-${last}-eyes.png")`
}

toggleBtn.addEventListener('click',toggleStands)

function playAudio(e){
    let copy
    if(e.type==='click'){
        copy=e.currentTarget.querySelector('audio').cloneNode()
        if (!copy) return;
    }else{
        copy=document.getElementById(e.key.toUpperCase())?.cloneNode()
        if (!copy) return;
    }
    copy?.play()
    updateDisplay(copy)
}

const buttons=document.querySelectorAll('.drum-pad')
buttons.forEach((button)=>{
    button.addEventListener('click',playAudio)
})
document.addEventListener('keydown',playAudio)

