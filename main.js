import {STORY, REFLECTION} from './story.js';

// ===== AUDIO PLACEHOLDERS =====
// Replace these paths with your uploaded files (e.g. assets/audio/my-music.mp3).
const AUDIO_FILES = {
    music: 'assets/audio/pastoral-music.mp3',
    // PLACEHOLDER: background music
    wolf: 'assets/audio/wolf-howl.mp3',
    // PLACEHOLDER: wolf sound effect
    bell: 'assets/audio/bell-ring.mp3' // PLACEHOLDER: warning bell
};
// PLACEHOLDER: recorded narration. Map "nodeId-lineIndex" -> file path, e.g. { "intro-0": "assets/audio/narr-intro-0.mp3" }.
// Lines without a file are read aloud by browser speech synthesis.
const NARRATION_FILES = {};

const SPRITES = {
    boy: 'assets/boy.webp',
    villager: 'assets/villager.webp',
    sheep: 'assets/sheep.webp',
    wolf: 'assets/wolf-bloodied.webp',
    wolfTwo: 'assets/scarred-wolf-two.webp',
    wolfThree: 'assets/scarred-wolf-three.webp',
    bell: 'assets/bell.webp'
};

const music = new Audio(AUDIO_FILES.music);
music.loop = true;
music.volume = 0.35;
const sfx = {
    wolf: new Audio(AUDIO_FILES.wolf),
    bell: new Audio(AUDIO_FILES.bell)
};
const narrationPlayer = new Audio();

let musicOn = true;
let sfxOn = true;
let voiceOn = true;
let audioUnlocked = false;

// Player state
let path = choiceFreeStart();
let flags = {
    opening: null,
    response: null
};

function choiceFreeStart() {
    return [{
        node: 'title',
        line: 0
    }];
}

const $ = (id) => document.getElementById(id);

function current() {
    return path[path.length - 1];
}

function getLines(id) {
    const node = STORY[id];
    if (node.lines === 'council') {
        const intro = {
            lie: ["Villager", "That boy lied to us! A false alarm could cost us dearly one day."],
            silent: ["Villager", "The shepherd boy seems so unhappy. He never says a word."],
            honest: ["Villager", "The boy was brave to tell us he feels alone. What should we do?"]
        }[flags.opening];
        return [["Narrator", "That evening, the villagers met beside the well."], intro, ["Narrator", "<b>You decide:</b> how should the village respond?"]];
    }
    if (node.lines === 'reflect') {
        return [["", REFLECTION]];
    }
    return node.lines;
}

function resolveNext(node) {
    if (node.next !== 'ending') {
        return node.next;
    }
    if (flags.response === 'rule') {
        return 'end3';
    }
    if (flags.response === 'support') {
        return 'end2';
    }
    return 'end1';
}

function renderActors(node) {
    const layer = $('actors');
    layer.innerHTML = '';
    $('bg').classList.toggle('night', node.bg === 'night');
    node.actors.forEach( ([kind,left,width,cls], i) => {
        const el = document.createElement('div');
        el.className = 'actor ' + (cls || '');
        el.style.width = width + '%';
        el.style.left = (cls === 'enter' ? 115 : left) + '%';
        const img = document.createElement('img');
        img.src = SPRITES[kind];
        img.style.animationDelay = (i * 0.3) + 's';
        el.appendChild(img);
        layer.appendChild(el);
        if (cls === 'enter') {
            setTimeout( () => {
                el.style.left = left + '%';
            }
            , 100);
        }
    }
    );
}

function playSfx(name) {
    if (!sfxOn || !sfx[name]) {
        return;
    }
    sfx[name].currentTime = 0;
    sfx[name].play().catch( () => {}
    );
}

function narrate(id, index, speaker, html) {
    speechSynthesis.cancel();
    narrationPlayer.pause();
    if (!voiceOn || !audioUnlocked) {
        return;
    }
    const file = NARRATION_FILES[id + '-' + index];
    if (file) {
        narrationPlayer.src = file;
        narrationPlayer.play().catch( () => {}
        );
        return;
    }
    const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const utter = new SpeechSynthesisUtterance(plain);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    utter.pitch = speaker === 'Boy' ? 1.4 : speaker === 'Villager' ? 1.1 : 0.9;
    speechSynthesis.speak(utter);
}

function renderText() {
    const {node: id, line} = current();
    const node = STORY[id];
    const lines = getLines(id);
    const [speaker,html] = lines[line];
    $('speaker').textContent = speaker;
    $('text').innerHTML = html;
    $('scene-label').textContent = node.label;
    const lastLine = line === lines.length - 1;
    const choicesBox = $('choices');
    choicesBox.innerHTML = '';
    if (lastLine && node.choices) {
        node.choices.forEach( ([label,target,flag], i) => {
            const b = document.createElement('button');
            b.textContent = label;
            b.style.animationDelay = (i * 0.1) + 's';
            b.onclick = () => choose(target, flag, id);
            choicesBox.appendChild(b);
        }
        );
    }
    $('next-btn').disabled = (lastLine && node.choices) || node.final;
    $('back-btn').disabled = path.length <= 1;
    $('page').scrollTop = 0;
    if (speaker) {
        narrate(id, line, speaker, html);
    }
}

function goToNode(id) {
    const fade = $('fade');
    fade.classList.add('on');
    setTimeout( () => {
        path.push({
            node: id,
            line: 0
        });
        renderActors(STORY[id]);
        renderText();
        if (STORY[id].sfx) {
            playSfx(STORY[id].sfx);
        }
        fade.classList.remove('on');
    }
    , 450);
    window.ProgressLogger?.logProgress('scene', {
        id
    });
}

function choose(target, flag, fromId) {
    if (fromId === 'intro') {
        flags.opening = flag;
    } else {
        flags.response = flag;
    }
    goToNode(target);
}

function next() {
    const {node: id, line} = current();
    const node = STORY[id];
    if (line < getLines(id).length - 1) {
        path.push({
            node: id,
            line: line + 1
        });
        renderText();
        return;
    }
    if (node.next) {
        goToNode(resolveNext(node));
    }
}

function back() {
    if (path.length <= 1) {
        return;
    }
    const prev = path.pop();
    const now = current();
    if (prev.node !== now.node) {
        if (now.node === 'intro') {
            flags.opening = null;
        }
        if (now.node === 'council') {
            flags.response = null;
        }
        renderActors(STORY[now.node]);
    }
    renderText();
}

function restart() {
    path = choiceFreeStart();
    flags = {
        opening: null,
        response: null
    };
    speechSynthesis.cancel();
    renderActors(STORY.title);
    renderText();
}

function unlockAudio() {
    if (audioUnlocked) {
        return;
    }
    audioUnlocked = true;
    if (musicOn) {
        music.play().catch( () => {}
        );
    }
}

function toggle(btn, label, getter, setter) {
    setter(!getter());
    btn.textContent = label + (getter() ? ' On' : ' Off');
}

$('next-btn').onclick = next;
$('back-btn').onclick = back;
$('restart-btn').onclick = restart;
$('music-btn').onclick = (e) => {
    toggle(e.currentTarget, '♫', () => musicOn, (v) => {
        musicOn = v;
    }
    );
    if (musicOn) {
        music.play().catch( () => {}
        );
    } else {
        music.pause();
    }
}
;
$('sfx-btn').onclick = (e) => toggle(e.currentTarget, '🔔', () => sfxOn, (v) => {
    sfxOn = v;
}
);
$('voice-btn').onclick = (e) => {
    toggle(e.currentTarget, '🗣', () => voiceOn, (v) => {
        voiceOn = v;
    }
    );
    if (!voiceOn) {
        speechSynthesis.cancel();
        narrationPlayer.pause();
    }
}
;
window.addEventListener('pointerdown', unlockAudio, {
    capture: true
});

renderActors(STORY.title);
renderText();
