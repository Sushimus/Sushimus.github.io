/**
 * Comic book sounds. In the scripts, *PAP PAP* marks a sound: it is printed big in the caption, and
 * its words are slapped over the scene on scraps of paper that drop off, until the text moves on.
 */
const SCENE = { width: 1600, height: 900 };
const BEAT = 430; // between one word and the next
const REST = 700; // before the sounds start over
const PAWS = /^(PAP|WHAP|POMF|SCRITCH|SCRATCH|FLICK|CLACK)\b/;
/** Noises the cats hear, on dark paper. Everything else is something they do. */
const NOISES =
  /^(HMMM|TICK|DRIP|CREE|SCREE|VRR|ZZZ|BZZ|POP|CLANG|SLAM|FWOOSH|CLICK|CLUNK|CRASH|SPLASH|RUSTLE|SNAP|THUMP)/;

export interface Place {
  x: number;
  y: number;
}

/** Splits "It hums. *WHAP*" into plain text and sounds. */
export const parts = (line: string) =>
  line
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((text) => (/^\*.+\*$/.test(text) ? { sound: text.slice(1, -1) } : { text }));

export const wordsOf = (line: string) =>
  parts(line).flatMap((part) => (part.sound ? part.sound.split(" ") : []));

/** True for something Marble does with her paws, rather than a noise she hears. */
export const isPaw = (word: string) => PAWS.test(word);

/** `calm` visitors see each word once, standing still. */
export function soundMaker(layer: HTMLElement, calm: boolean) {
  let timer = 0;
  let count = 0;

  function pop(word: string, who: string, at: Place, looped = false) {
    const el = document.createElement("span");
    el.append(Object.assign(document.createElement("i"), { textContent: word }));
    el.dataset.who = who;
    el.toggleAttribute("data-noise", !/Brew|Marble/.test(who) || NOISES.test(word));
    el.toggleAttribute("data-looped", looped);
    // Neighbours land left, right and in the middle, so they can all be read.
    const lane = [0, -1, 1][count++ % 3];
    const x = Math.max(150, Math.min(SCENE.width - 150, at.x + lane * 95));
    const y = Math.max(150, Math.min(SCENE.height - 200, at.y + Math.random() * 50 - (lane ? 0 : 55)));
    el.style.left = `${(x / SCENE.width) * 100}%`;
    el.style.top = `${(y / SCENE.height) * 100}%`;
    el.style.setProperty("--tilt", `${lane * 6 + Math.random() * 8 - 4}deg`);
    el.style.setProperty("--side", String(lane || 0.4));
    el.addEventListener("animationend", () => el.remove());
    layer.append(el);
  }

  function stop() {
    clearTimeout(timer);
    layer.querySelectorAll("[data-looped]").forEach((el) => el.remove());
  }

  return {
    stop,
    /** One round of sounds, for something seen happening. */
    once(words: string, who: string, at: Place) {
      if (calm) return;
      words.split(" ").forEach((word, i) => setTimeout(() => pop(word, who, at), i * 260));
    },
    /** Round after round, until `stop`. */
    loop(words: string[], who: string, at: () => Place, onWord?: (word: string) => void) {
      stop();
      if (!words.length) return;
      if (calm) return words.slice(0, 3).forEach((word) => pop(word, who, at(), true));
      let i = 0;
      const next = () => {
        const word = words[i++ % words.length];
        pop(word, who, at(), true);
        onWord?.(word);
        timer = window.setTimeout(next, i % words.length ? BEAT : BEAT + REST);
      };
      next();
    },
  };
}
