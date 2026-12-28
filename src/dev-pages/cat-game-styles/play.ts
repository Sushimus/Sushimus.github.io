/** Mock controls for the photo cut-out room: click a cat to choose it, then click a thing. */

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPEED = 430; // scene units per second
const REACH = 120; // how far from its middle a cat's nose or paw is

export function startCatRoom(room: SVGSVGElement, caption: HTMLElement) {
  const cats = [...room.querySelectorAll<SVGGElement>(".cat")].map((el) => ({
    el,
    name: el.dataset.cat!,
    home: Number(el.dataset.middle),
    at: Number(el.dataset.middle),
    facing: Number(el.dataset.facing),
    /** Counts clicks, so a new order cancels the one in progress. */
    order: 0,
  }));
  type Cat = (typeof cats)[number];
  let active = cats[0];

  const say = (who: Cat, text: string) => {
    caption.dataset.cat = who.name;
    caption.textContent = `${who.name}: ${text}`;
  };

  function choose(cat: Cat) {
    active = cat;
    room.dataset.active = cat.name;
    cats.forEach((c) => c.el.setAttribute("aria-pressed", String(c === cat)));
  }

  function face(cat: Cat, direction: number) {
    cat.el.toggleAttribute("data-turned", direction !== cat.facing);
  }

  async function send(cat: Cat, spot: SVGElement) {
    const order = ++cat.order;
    const stale = () => order !== cat.order;
    const target = Number(spot.dataset.middle);

    // If interrupted mid-walk, carry on from where the cat really is.
    const move = cat.el.querySelector<SVGGElement>(".move")!;
    cat.at = cat.home + new DOMMatrix(getComputedStyle(move).transform).e;

    const side = target >= cat.at ? 1 : -1;
    const goal = Math.max(170, Math.min(1430, target - side * REACH));
    const distance = Math.abs(goal - cat.at);
    const seconds = calm ? 0 : distance / SPEED;
    if (distance > 5) face(cat, Math.sign(goal - cat.at));
    cat.el.dataset.pose = "walk";
    move.style.transitionDuration = `${seconds}s`;
    move.style.transform = `translateX(${goal - cat.home}px)`;
    await wait(seconds * 1000);
    if (stale()) return;

    cat.at = goal;
    face(cat, target >= goal ? 1 : -1);
    const verb = cat.name === "Brew" ? "sniff" : "bat";
    cat.el.dataset.pose = verb;
    await wait(700);
    if (stale()) return;

    say(cat, spot.dataset[verb]!);
    cat.el.dataset.pose = "curious";
    await wait(2200);
    if (!stale()) cat.el.dataset.pose = "idle";
  }

  function act(target: EventTarget | null) {
    if (!(target instanceof Element)) return;
    const catEl = target.closest(".cat");
    const spot = target.closest<SVGElement>(".spot");
    const cat = cats.find((c) => c.el === catEl);
    if (cat) {
      choose(cat);
      say(
        cat,
        cat.name === "Brew"
          ? "Nose ready. (Click something to sniff.)"
          : "Paws ready. (Click something to swat.)",
      );
    } else if (spot) void send(active, spot);
  }

  room.addEventListener("click", (e) => act(e.target));
  room.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    act(e.target);
  });
  choose(active);
}
