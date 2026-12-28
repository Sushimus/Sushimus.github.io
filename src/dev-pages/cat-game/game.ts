/**
 * The game engine: walking, sniffing, swatting, talking, moving between rooms and worlds, hints and
 * saving. Each later part adds one trick: the notebook, the staring contest, and blinking.
 */
import {
  BLINKS,
  ENDINGS,
  ITEMS,
  applyRule,
  findDeduction,
  findRule,
  worldOf,
  type Flag,
  type Item,
  type Part,
  type Room,
  type Rule,
  type State,
} from "./rules";
import {
  arrivals,
  hints,
  nothingLeft,
  plans,
  putBack,
  roomTitles,
  scenes,
  spots,
  talks,
  throneMoved,
  type Cat as CatName,
  type Line,
  type SceneName,
  type Spot,
  type Topic,
  type Who,
} from "./script";
import { clues, wrongPairs, type Clue } from "./script-city";
import { called, makeNarrator } from "./narrator";
import { load, save, type Saved } from "./save";
import { isPaw, parts, soundMaker, wordsOf, type Place } from "./sounds";

const SPEED = 520; // scene units per second
const REACH = 120; // from the middle of a cat to its nose or paw
const PICTURE = 1140; // where the fish picture hangs
const BOX_TOP = -128; // how much higher Marble stands on the box
/** Marble keeps her paws off these until the story gives her a reason. */
const NO_PAPS = [
  "torn corner",
  "cardboard box",
  "toothbrush",
  "bath plug",
  "bathtub",
  "glasses",
  "oil can",
  "crane",
  "soap crates",
  "rain barrel",
  "alley",
  "evidence",
];

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

interface Page {
  /** Holds every room and the actors. */
  section: HTMLElement;
  /** The scrolling frame around the room (it only scrolls on upright phones). */
  stage: HTMLElement;
  caption: HTMLElement;
  /** Where conversation choices appear. */
  choices: HTMLElement;
  hintButton: HTMLButtonElement;
  /** The notebook in Part Two, blinking in Part Four. */
  toolButton: HTMLButtonElement;
  /** The list of goals at the top. */
  plan: HTMLElement;
  onEnd: (part: Part) => void;
}

export function startGame({ section, stage, caption, choices, hintButton, toolButton, plan, onEnd }: Page) {
  const saved = load();
  const state: State = { flags: new Set(saved?.flags), item: saved?.item, smell: saved?.smell };
  const visits: Saved["visits"] = saved?.visits ?? {};
  let room: Room = saved?.room ?? "living";
  const has = (flag?: Flag) => !flag || state.flags.has(flag);

  const actors = section.querySelector<SVGSVGElement>(".actors")!;
  const cats = [...actors.querySelectorAll<SVGGElement>(".cat")].map((el) => ({
    el,
    name: el.dataset.cat as CatName,
    mover: el.querySelector<SVGGElement>(".move")!,
    home: Number(el.dataset.middle),
    facing: Number(el.dataset.facing),
    /** Counts orders, so a new one cancels the one in progress. */
    order: 0,
    /** The way out this cat is walking to, if any. */
    leaving: "",
  }));
  type Cat = (typeof cats)[number];
  const [brew, marble] = ["Brew", "Marble"].map((name) => cats.find((c) => c.name === name)!);
  /** Whoever was used last: they do the talking until the other one is used. */
  let active = brew;
  /** The cat the player has picked up to use. Nobody, most of the time: a click then just looks. */
  let held: Cat | undefined;

  // ---- Making the picture match the story ----

  const visible = (el: HTMLElement | SVGElement, show: boolean) => (el.style.display = show ? "" : "none");

  function show() {
    section
      .querySelectorAll<SVGElement>("svg[data-room]")
      .forEach((el) => visible(el, el.dataset.room === room));
    // Scenery marked data-when / data-until / data-item comes and goes with the story.
    section.querySelectorAll<SVGElement>("[data-when], [data-until], [data-item]").forEach((el) => {
      const { when, until, item } = el.dataset;
      const taken = item && (state.item === item || has(ITEMS[item as Item]));
      visible(el, has(when as Flag) && !(until && has(until as Flag)) && !taken);
    });
    actors.querySelectorAll<SVGElement>(".spot").forEach((el) => {
      const spot = spotFor(el);
      visible(el, el.dataset.room === room && has(spot.when) && !(spot.until && has(spot.until)));
    });
    section.classList.toggle("has-balcony", has("balcony"));
    // The living room's own moving parts.
    [actors, section.querySelector<SVGElement>('svg[data-room="living"]')!].forEach((svg) => {
      svg.dataset.box = has("box") ? "moved" : "home";
      if (has("piece")) svg.dataset.piece = "found";
      if (has("prologue") && !inScene) svg.dataset.door = "open";
    });
    if (has("box")) {
      actors.querySelector<SVGElement>('[data-spot="cardboard box"]')!.dataset.middle = String(PICTURE);
    }
    for (const [cat, carried] of [
      [brew, state.smell],
      [marble, state.item],
    ] as const) {
      cat.el.toggleAttribute("data-carry", !!carried);
      cat.el
        .querySelectorAll<SVGElement>("[data-icon]")
        .forEach((icon) => visible(icon, icon.dataset.icon === carried));
    }
    actors.dataset.world = worldOf(room);
    actors.toggleAttribute("data-sea", room === "realm" || room === "grotto");
    const goals = plans.find((p) => has(p.from) && !has(p.until))?.goals ?? [];
    plan.hidden = !goals.length;
    plan.replaceChildren(
      ...goals.map(([flag, text]) =>
        Object.assign(document.createElement("li"), {
          textContent: text,
          className: has(flag) ? "done" : "",
        }),
      ),
    );
    const notebook = has("cityIntro") && !has("partTwo");
    const blinking = has("truthIntro") && !has("partFour") && !!BLINKS[room];
    toolButton.hidden = !notebook && !blinking;
    toolButton.textContent = notebook ? "Notebook" : "Blink";
  }

  const remember = () =>
    save({ flags: [...state.flags], room, item: state.item, smell: state.smell, visits });
  const spotFor = (el: SVGElement) =>
    spots[el.dataset.room as Room].find((s) => s.name === el.dataset.spot) as Spot;

  // ---- Talking ----

  /** True while a scene plays: clicks then skip lines instead of giving orders. */
  let inScene = false;
  let skip = () => {};
  let quiet = 0;

  const sounds = soundMaker(section.querySelector<HTMLElement>(".sounds")!, calm);
  /** What the active cat last walked up to: its sounds come from there. */
  let target: (Place & { name: string }) | undefined;

  /** Brew has no use for commas, whoever wrote the line. */
  const inVoice = (who: Who, text: string) => (who === "Brew" ? text.replace(/, */g, "  ") : text);

  function middleOf(el: Element): Place {
    const box = el.getBoundingClientRect();
    const all = section.getBoundingClientRect();
    return {
      x: ((box.left + box.width / 2 - all.left) / all.width) * 1600,
      y: ((box.top + box.height * 0.3 - all.top) / all.height) * 900,
    };
  }

  /** Where a sound comes from: the thing being pawed or sniffed, or else whoever is making it. */
  function sourceOf(who: Who): Place {
    const onScreen = (el: Element) => el.getClientRects().length > 0;
    if (who === "Vacuum" || who === "???") {
      const doors = ["closet", "Vacuum's closet", ...(target ? [] : ["door"])];
      const door = [...actors.querySelectorAll<SVGElement>(".spot")].find(
        (el) => onScreen(el) && doors.includes(el.dataset.spot!),
      );
      if (door && (who === "Vacuum" || !target)) return middleOf(door);
    }
    if (target && (who === active.name || who === "???")) return target;
    const cat = cats.find((c) => c.name === who);
    const speaker =
      cat?.el.querySelector(".hit") ??
      [...section.querySelectorAll("[data-speaker]")].find(
        (el) => (el as SVGElement).dataset.speaker === who && onScreen(el),
      );
    return speaker ? middleOf(speaker) : (target ?? { x: 800, y: 400 });
  }

  function say(who: Who, line: string) {
    const text = inVoice(who, line);
    caption.dataset.who = who;
    caption.replaceChildren(
      Object.assign(document.createElement("b"), { textContent: `${who}: ` }),
      ...parts(text).map((part) =>
        part.sound
          ? Object.assign(document.createElement("em"), { textContent: part.sound })
          : document.createTextNode(part.text!),
      ),
    );
    const words = wordsOf(text);
    sounds.loop(
      words,
      who,
      () => sourceOf(who),
      (word) => {
        // The thing shakes with every pap.
        if (who === "Marble" && !inScene && target && isPaw(word)) hit(target.name);
      },
    );
    const ms = 1300 + text.length * 48 + (words.length ? 700 : 0);
    const speakers = [...cats.map((c) => c.el), ...section.querySelectorAll<SVGElement>("[data-speaker]")];
    speakers.forEach((el) =>
      el.toggleAttribute("data-talking", (el.dataset.cat ?? el.dataset.speaker) === who),
    );
    clearTimeout(quiet);
    quiet = window.setTimeout(() => speakers.forEach((el) => el.removeAttribute("data-talking")), ms * 0.6);
    return ms;
  }

  /** A plain note under the room, said by nobody. */
  function label(text: string) {
    delete caption.dataset.who;
    caption.textContent = text;
  }

  // ---- The Narrator, who sometimes speaks where a cat would have ----

  const narrator = makeNarrator(visits);
  const mood = () => {
    if (has("partThree")) return "truth";
    const world = worldOf(room);
    return world === "city" || world === "realm" ? world : "home";
  };
  /** Things in this room he can send a cat to. */
  const elsewhere = (here: string) =>
    spots[room]
      .filter((s) => !s.to && s.name !== here && has(s.when) && !(s.until && has(s.until)))
      .map((s) => s.name);
  /** Says his line if he has one, or else lets the cat speak. */
  function sayOr(aside: string | undefined, cat: () => void) {
    if (!aside) return cat();
    say("Narrator", aside);
    remember();
  }
  const interrupt = async (aside: string | undefined) => {
    if (aside) await speak([["Narrator", aside]]);
  };

  /**
   * Runs one story moment: nothing can interrupt it, and progress is saved after it.
   * Returns true if it ended a part of the story.
   */
  async function moment(run: () => Promise<void>) {
    const before = new Set(state.flags);
    inScene = true;
    closeTalk();
    cats.forEach((c) => {
      c.order++;
      c.leaving = "";
    });
    await run();
    const ended = (Object.keys(ENDINGS) as (keyof typeof ENDINGS)[]).find((p) => has(p) && !before.has(p));
    if (ended) {
      state.item = state.smell = undefined;
      hintButton.hidden = true;
      await reveal(ENDINGS[ended]);
      onEnd(ended); // carryOn() picks the story up again
      return true;
    }
    inScene = false;
    show();
    remember();
    cats.forEach((c) => (c.el.dataset.pose = "idle"));
    return false;
  }

  const picture = (name: Room) => section.querySelector<SVGElement>(`svg[data-room="${name}"]`)!;

  /** The next part's world is cut open around the cats. */
  async function reveal(next: Room) {
    const old = picture(room);
    sounds.stop();
    target = undefined;
    const same = next === room;
    room = next;
    remember();
    if (!same) {
      cats.forEach((c) => {
        void glide(c, c.home, 0, 0);
        c.el.removeAttribute("data-turned");
      });
      section.classList.remove("dark", "closet-open");
    }
    cats.forEach((c) => (c.el.dataset.pose = "idle"));
    show();
    look(830, "auto");
    if (same) return;
    old.style.display = ""; // stays underneath while the new world opens
    picture(next).classList.add("opening");
    await wait(calm ? 0 : 2000);
    picture(next).classList.remove("opening");
    old.style.display = "none";
  }

  /** The scene for coming into this room for the first time, if there is one. */
  async function arrive() {
    const arrival = arrivals[room];
    if (!arrival || !has(arrival.needs) || has(arrival.sets)) return;
    state.flags.add(arrival.sets);
    show();
    await moment(async () => {
      await interrupt(narrator.beforeScene(arrival.scene));
      await play(arrival.scene);
    });
  }

  async function speak(lines: Line[]) {
    for (const [who, text] of lines) {
      const ms = say(who, text);
      await Promise.race([wait(ms), new Promise<void>((done) => (skip = done))]);
    }
  }
  const play = (name: SceneName) => speak(scenes[name]);

  /** The next line for this cat and thing; the last one repeats. */
  function nextLine(key: string, lines: string[]) {
    const n = visits[key] ?? 0;
    visits[key] = n + 1;
    remember();
    return lines[Math.min(n, lines.length - 1)];
  }

  function closeTalk() {
    choices.hidden = true;
    choices.classList.remove("notebook");
    choices.replaceChildren();
  }

  /** Whoever the cats are talking to; the page doesn't talk back. */
  const hostOf = (spot: Spot) =>
    spot.talk === "page"
      ? undefined
      : (talks[spot.talk!] as Topic[])
          .flatMap((t) => t.answer)
          .map(([who]) => who)
          .find((who) => who !== "Brew" && who !== "Marble" && who !== "???");

  function paperButton(text: string, className: string, onclick: () => void) {
    return Object.assign(document.createElement("button"), {
      type: "button",
      textContent: text,
      className,
      onclick,
    });
  }

  /** The staring contest: Marble pushes something precious, one click at a time. */
  async function contest(topic: Topic) {
    // Each "..." from Marble is another push. Things nobody cares about fall at the first one.
    const beats: Line[][] = [[]];
    for (const line of topic.answer) {
      if (line[0] === "Marble" && line[1] === "...") beats.push([]);
      else beats[beats.length - 1].push(line);
    }
    say("Marble", topic.ask);
    const ledge = Object.assign(document.createElement("div"), { className: "ledge" });
    const thing = document.createElement("span");
    thing.textContent = topic.ask.replace(/^(your|the) (very )?|\.+$/gi, "");
    ledge.append(thing);
    for (const [i, beat] of beats.entries()) {
      await new Promise<void>((done) => {
        const push = paperButton(i ? "Push it a bit more" : "Push it a little", "push", done);
        choices.replaceChildren(ledge, push);
        choices.hidden = false;
        push.focus({ preventScroll: true });
      });
      choices.replaceChildren(ledge);
      thing.style.setProperty("--at", String((i + 1) / beats.length));
      if (target) sounds.once(topic.sets ? "SKRRRT" : "SKRRT CRASH", "Marble", target);
      if (!topic.sets) thing.className = "fell";
      else if (i === beats.length - 1) thing.className = "teetering";
      await pose(marble, "bat", 350);
      marble.el.dataset.pose = "idle";
      await speak(beat);
    }
    closeTalk();
  }

  /** Brew's notebook: pick two smells, and he says what they mean together. */
  function openNotebook() {
    let first: Clue | undefined;
    const known = (Object.keys(clues) as Clue[]).filter(has);
    const title = Object.assign(document.createElement("p"), {
      textContent:
        known.length < 2
          ? "Brew's notebook: sniff out at least two smells first."
          : "Brew's notebook: which two smells belong together?",
    });
    const buttons = known.map((clue) => {
      const button = paperButton(clues[clue], "clue", () => {
        if (first === clue) first = undefined;
        else if (first) return void deduce(first, clue);
        else first = clue;
        button.setAttribute("aria-pressed", String(first === clue));
      });
      button.setAttribute("aria-pressed", "false");
      return button;
    });
    choices.replaceChildren(title, ...buttons, paperButton("Close", "bye", closeTalk));
    choices.classList.add("notebook");
    choices.hidden = false;
  }

  async function deduce(a: Clue, b: Clue) {
    const found = findDeduction(a, b);
    if (!found) {
      const n = (visits["wrong pair"] = (visits["wrong pair"] ?? 0) + 1);
      sayOr(narrator.speaks() ? narrator.remark("pair") : undefined, () =>
        say("Brew", wrongPairs[(n - 1) % wrongPairs.length]),
      );
      return openNotebook();
    }
    if (has(found.sets)) {
      say("Brew", "I know that one! Is good one.");
      return openNotebook();
    }
    const ready = (found.needs ?? []).every(has);
    await moment(async () => {
      brew.el.dataset.pose = "curious";
      if (ready) state.flags.add(found.sets);
      if (ready) await interrupt(narrator.beforeScene(found.scene));
      await play(ready ? found.scene : found.early!);
    });
  }

  function openTalk(spot: Spot, again = false) {
    const name = spot.talk!;
    const topics = (talks[name] as Topic[]).filter(
      (t) => (!t.by || t.by === active.name) && (t.needs ?? []).every(has) && !(t.until && has(t.until)),
    );
    if (!topics.length) {
      closeTalk();
      const host = hostOf(spot);
      if (!again && host) say(host, nothingLeft);
      return;
    }
    choices.replaceChildren(
      ...topics.map((topic) => {
        const button = Object.assign(document.createElement("button"), {
          type: "button",
          textContent: inVoice(active.name, topic.ask),
        });
        button.classList.toggle("asked", !!visits[`${name}: ${topic.ask}`]);
        button.addEventListener("click", async () => {
          const by = active.name;
          const ended = await moment(async () => {
            visits[`${name}: ${topic.ask}`] = 1;
            await interrupt(narrator.speaks() ? narrator.remark(topic.push ? "contest" : "talk") : undefined);
            if (topic.push) await contest(topic);
            else await speak([[by, topic.ask], ...topic.answer]);
            if (topic.sets) state.flags.add(topic.sets);
          });
          if (!ended) openTalk(spot, true);
        });
        return button;
      }),
      Object.assign(document.createElement("button"), {
        type: "button",
        textContent: "Goodbye",
        className: "bye",
        onclick: () => {
          closeTalk();
          label(roomTitles[room]);
        },
      }),
    );
    choices.hidden = false;
  }

  // ---- Moving ----

  const position = (c: Cat) => c.home + new DOMMatrix(getComputedStyle(c.mover).transform).e;
  const inRoom = (x: number) => Math.max(170, Math.min(1430, x));

  function face(c: Cat, direction: number) {
    c.el.toggleAttribute("data-turned", direction !== c.facing);
  }

  /** On an upright phone the room is wider than the screen, so follow the action. */
  function look(x: number, behavior: ScrollBehavior = calm ? "auto" : "smooth") {
    const left = (x / 1600) * stage.scrollWidth - stage.clientWidth / 2;
    stage.scrollTo({ left, behavior });
  }

  async function glide(c: Cat, x: number, y: number, seconds: number) {
    c.mover.style.transitionDuration = `${calm ? 0 : seconds}s`;
    c.mover.style.transform = `translate(${x - c.home}px, ${y}px)`;
    await wait(calm ? 0 : seconds * 1000);
  }

  async function walk(c: Cat, x: number) {
    const from = position(c);
    if (Math.abs(x - from) > 5) face(c, Math.sign(x - from));
    c.el.dataset.pose = "walk";
    await glide(c, x, 0, Math.abs(x - from) / SPEED);
  }

  /** The other cat steps aside if `c` is about to stand on the same spot. */
  async function makeWay(c: Cat, goal: number, distance = 330) {
    const other = c === brew ? marble : brew;
    const from = position(other);
    if (Math.abs(from - goal) > distance - 70 || /walk|sniff|bat/.test(other.el.dataset.pose!)) return;
    const side = from >= goal ? 1 : -1;
    const wanted = goal + side * distance;
    const order = ++other.order;
    await walk(other, inRoom(wanted) === wanted ? wanted : goal - side * distance);
    if (order !== other.order) return;
    face(other, Math.sign(goal - position(other)));
    other.el.dataset.pose = "idle";
  }

  async function pose(c: Cat, name: string, ms: number) {
    c.el.dataset.pose = name;
    await wait(ms);
  }

  function hit(name: string) {
    section.querySelectorAll(`svg[data-room="${room}"] [data-prop="${name}"]`).forEach((prop) => {
      prop.classList.remove("hit");
      void prop.getBoundingClientRect(); // restarts the animation
      prop.classList.add("hit");
    });
  }

  /** Puts both cats just inside `next`, by the door they came through. */
  async function enter(next: Room) {
    const from = room;
    cats.forEach((c) => {
      c.order++;
      c.leaving = "";
    });
    closeTalk();
    sounds.stop();
    target = undefined;
    section.classList.add("leaving");
    await wait(calm ? 0 : 260);
    // Finished animations would play again when their room comes back on screen.
    section.querySelectorAll(".prop.hit, .falling").forEach((el) => el.classList.remove("hit", "falling"));
    room = next;
    label(roomTitles[next]);
    const door = spots[next].find((s) => s.to === from);
    const x = door ? door.box[0] + door.box[2] / 2 : 800;
    const into = x < 800 ? 1 : -1;
    const near = inRoom(x + into * 60);
    const places = active === brew ? [near + into * 380, near] : [near, near + into * 380];
    [brew, marble].forEach((c, i) => {
      void glide(c, places[i], 0, 0);
      face(c, into);
      c.el.dataset.pose = "idle";
    });
    show();
    look(near + into * 190, "auto");
    section.classList.remove("leaving");
    remember();
    await wait(calm ? 0 : 260);
    await arrive();
  }

  /** Part Four: the same place, seen as another world. The cats stay where they are. */
  async function blink() {
    const next = BLINKS[room];
    if (!next) return;
    inScene = true;
    skip = () => {};
    closeTalk();
    cats.forEach((c) => {
      c.order++;
      c.leaving = "";
      c.el.dataset.pose = "idle";
    });
    sounds.stop();
    target = undefined;
    section.classList.add("blink");
    await wait(calm ? 0 : 240);
    room = next;
    label(roomTitles[next]);
    show();
    remember();
    section.classList.remove("blink");
    await wait(calm ? 0 : 200);
    inScene = false;
  }

  // ---- Special animations, named by `run` in rules.ts ----

  const specials: Record<NonNullable<Rule["run"]>, (lines: SceneName) => Promise<void>> = {
    async jump(scene) {
      await pose(marble, "leap", 760);
      marble.el.dataset.pose = "idle";
      await play(scene);
    },

    /** Marble drags her box across the room, backwards. */
    async drag(scene) {
      const [first, ...rest] = scenes[scene];
      await speak([first]);
      show();
      look(PICTURE);
      marble.el.dataset.pose = "walk";
      face(marble, -1);
      void makeWay(marble, PICTURE, 440);
      await glide(marble, PICTURE + REACH, 0, 1.6);
      await speak(rest);
    },

    /** From the top of the box she reaches the picture, and the first piece falls. */
    async swat(scene) {
      hintButton.hidden = true;
      await glide(marble, PICTURE, BOX_TOP, 0.25);
      await pose(marble, "leap", 340);
      sounds.once("WHAP", "Marble", { x: PICTURE, y: 260 });
      hit("fish picture");
      section.querySelector('svg[data-room="living"]')!.classList.add("falling");
      show();
      remember();
      look(925);
      await wait(420);
      marble.el.dataset.pose = "idle";
      await wait(calm ? 0 : 2100);
      await play(scene);
      await openHall();
    },

    async finale(scene) {
      hintButton.hidden = true;
      await play(scene);
      sounds.once("WHAP WHAP", "Marble", sourceOf("Vacuum"));
      hit("closet");
      section.classList.add("closet-open");
      // Out of the way, so the zero in the Vacuum's bag can be seen.
      await walk(marble, 1170);
      face(marble, -1);
      cats.forEach((c) => (c.el.dataset.pose = "curious"));
      await wait(900);
      await play("closetOpens");
      section.classList.add("dark");
      await wait(500);
      await play("lightsOut");
    },
  };

  /** The end of the prologue. */
  async function openHall() {
    look(170);
    target = undefined;
    section.querySelector<SVGElement>('svg[data-room="living"]')!.dataset.door = "open";
    cats.forEach((c) => {
      face(c, -1);
      c.el.dataset.pose = "curious";
    });
    await wait(calm ? 0 : 1900);
    await play("doorOpens");
    onEnd("prologue");
  }

  async function follow(rule: Rule, c: Cat, verdict?: string) {
    await moment(async () => {
      const key = `scene ${rule.scene}`;
      const scene = visits[key] && rule.again ? rule.again : rule.scene;
      visits[key] = 1;
      const dropped = applyRule(state, rule);
      await interrupt(verdict ?? narrator.beforeScene(scene));
      if (rule.run) return specials[rule.run](scene);
      if (c === marble) hit(rule.spot);
      if (rule.goes) {
        await enter(rule.goes);
        inScene = true;
      }
      show();
      if (dropped) await speak([["Marble", putBack(dropped)]]);
      await play(scene);
    });
  }

  // ---- Clicks ----

  /** Picks a cat up like a tool, or puts the tool down again. */
  function hold(c?: Cat) {
    held = c;
    if (c) active = c;
    actors.dataset.held = c?.name ?? "";
    cats.forEach((other) => other.el.setAttribute("aria-pressed", String(other === c)));
  }

  /** Without a cat in hand, the Narrator says what there is to see. */
  function inspect(spot: Spot) {
    closeTalk();
    say("Narrator", narrator.look(room, spot, has));
    remember();
  }

  async function send(c: Cat, el: SVGElement) {
    const spot = spotFor(el);
    const exit = spot.to && has(spot.opens) && !findRule(state, c.name, spot.name) ? spot.to : undefined;
    c.leaving = exit ? spot.name : "";
    closeTalk();

    sounds.stop();
    const order = ++c.order;
    const stale = () => order !== c.order;
    const middle = Number(el.dataset.middle);
    const onBox = c === marble && spot.name === "fish picture" && has("behindFish");
    const side = middle >= position(c) ? 1 : -1;
    const goal = onBox ? PICTURE : inRoom(exit ? middle : middle - side * REACH);
    look(goal);
    if (!exit) void makeWay(c, goal, onBox ? 440 : 330);
    await walk(c, goal);
    if (stale()) return;
    if (exit) {
      await enter(exit);
      const left = narrator.walkedOut();
      if (left && !inScene) say("Narrator", left);
      return;
    }
    const verdict = narrator.verdict(c.name, spot.name);
    face(c, middle >= goal ? 1 : -1);
    const [, top, , height] = spot.box;
    // At paw height on tall things, and at the middle of anything higher up.
    target = {
      name: spot.name,
      x: middle,
      y: Math.max(top + height * 0.15, Math.min(top + height * 0.85, 480)),
    };

    const talking = spot.talk && has(spot.opens);
    const rule = findRule(state, c.name, spot.name);
    // Marble leaves pictures and boxes alone until she has a reason.
    const spared = NO_PAPS.includes(spot.name) || (spot.name === "fish picture" && !has("piece"));
    if (c === brew && (!talking || rule)) {
      sounds.once("SNIFF SNIFF", c.name, target);
      await pose(c, "sniff", 700);
    } else if (c === marble && !onBox && !talking && !(spared && !rule)) await pose(c, "bat", 350);
    if (stale()) return;

    if (rule) return follow(rule, c, verdict);

    const carrying = c === marble ? state.item : state.smell !== "page" && state.smell;
    if (talking) {
      const host = hostOf(spot);
      const greeting = () => say(c.name, host ? `Hello, ${host.replace(/^The /, "")}.` : "Hello, page.");
      if (carrying && spot.wrong) say(...spot.wrong);
      else {
        const there = called(spot.name);
        const aside = narrator.speaks() ? narrator.remark("greet", { cat: c.name, there }) : undefined;
        sayOr(verdict ?? aside, greeting);
      }
      c.el.dataset.pose = "idle";
      return openTalk(spot);
    }

    if (c === marble && !spared) hit(spot.name);

    const wrong = carrying && c === marble && spot.wrong;
    // Somebody else's "no thank you" is theirs to say; Marble's can be the Narrator's.
    const aside =
      verdict ??
      (!wrong
        ? narrator.atThing(c.name, spot.name, elsewhere(spot.name), mood())
        : wrong[0] === "Marble" && narrator.speaks()
          ? narrator.remark("wrong")
          : undefined);
    sayOr(aside, () => {
      if (wrong) say(...wrong);
      else if (c === marble && spot.name === "cardboard box" && has("box")) say("Marble", throneMoved);
      else if (c === brew && state.smell === "page" && spot.withSmell)
        say("Brew", nextLine(`smell ${spot.name}`, [...spot.withSmell, ...spot.Brew]));
      else say(c.name, nextLine(`${c.name} ${spot.name}`, spot[c.name]));
    });
    if (aside && c === marble && !spared) sounds.once("PAP PAP", c.name, target);

    const pawing =
      c === marble && !!caption.querySelector("em") && isPaw(caption.querySelector("em")!.textContent!);
    await pose(c, pawing ? "bat" : "curious", pawing ? 1500 : 2200);
    if (!stale()) c.el.dataset.pose = "idle";
  }

  /** Something that can be done now, in this room if possible. */
  function currentHint() {
    const open = hints.filter((h) => !has(h.done) && (h.needs ?? []).every(has));
    return open.find((h) => h.room === room) ?? open[0];
  }

  function hint() {
    if (inScene) return;
    const next = currentHint();
    if (!next) return;
    closeTalk();
    const line = nextLine(`hint ${next.done}`, next.say);
    sayOr(narrator.speaks() ? narrator.remark("hint", { hint: line }) : undefined, () =>
      say(active === brew ? "Marble" : "Brew", line),
    );
  }

  function act(target: EventTarget | null) {
    if (inScene) return skip();
    if (!(target instanceof Element)) return;
    const c = cats.find((one) => one.el === target.closest(".cat"));
    const spot = target.closest<SVGElement>(".spot");
    if (c && c === held) {
      hold();
      label(roomTitles[room]);
    } else if (c) {
      closeTalk();
      hold(c);
      sayOr(narrator.speaks() ? narrator.remark(c === brew ? "pickBrew" : "pickMarble") : undefined, () =>
        say(c.name, c === brew ? "Nose ready." : "Paws ready."),
      );
    } else if (spot && held) {
      const c = held;
      hold(); // each cat is good for one use
      void send(c, spot);
    } else if (spot) {
      const { to, name } = spotFor(spot);
      // Another click on the way out a cat is already walking to skips the walk.
      if (to && cats.some((one) => one.leaving === name)) void enter(to);
      else inspect(spotFor(spot));
    }
  }

  actors.addEventListener("click", (e) => act(e.target));
  actors.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    act(e.target);
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !held || inScene) return;
    hold();
    label(roomTitles[room]);
  });
  caption.addEventListener("click", () => inScene && skip());
  hintButton.addEventListener("click", hint);
  toolButton.addEventListener("click", () => {
    if (inScene) return;
    if (toolButton.textContent === "Blink") return void blink();
    if (choices.classList.contains("notebook")) return closeTalk();
    closeTalk();
    openNotebook();
  });

  // ---- Begin, or pick up where we left off ----

  hold();
  show();
  const waiting = arrivals[room];
  if (has("partFour")) {
    inScene = true;
    hintButton.hidden = true;
    onEnd("partFour");
  } else if (waiting && has(waiting.needs) && !has(waiting.sets)) void arrive();
  else if (saved?.flags.length) {
    const line = currentHint().say[0];
    sayOr(narrator.speaks() ? narrator.remark("back", { hint: line }) : undefined, () =>
      say("Marble", `We are back. ${line}`),
    );
  } else
    void moment(async () => {
      await interrupt(narrator.beforeScene("intro"));
      await play("intro");
    }).then(() => {
      label("Click anything to look at it. To use a cat, click the cat, then the thing.");
    });

  return {
    /** Starts the next part, after the card at the end of the last one. */
    carryOn() {
      hintButton.hidden = false;
      inScene = false;
      void (has("hallIntro") ? arrive() : enter("hall"));
    },
  };
}
