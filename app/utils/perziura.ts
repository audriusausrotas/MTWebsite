export function startPreview(platform: string) {
  const say = (type: string, id = "") => window.parent.postMessage({ type: `platforma:${type}`, id }, platform);
  const find = (id: string) => [...document.querySelectorAll<HTMLElement>("[data-blokas]")].find((el) => el.dataset.blokas === id);

  // Rėmelis ant pasirinkto bloko; mygtukas – naujas blokas prieš jį
  const frame = document.createElement("div");
  frame.style.cssText = "position:absolute;z-index:60;pointer-events:none;border:3px solid #1a56db;display:none";
  const add = document.createElement("button");
  add.type = "button";
  add.textContent = "+ blokas";
  add.style.cssText =
    "position:absolute;top:-2px;left:50%;transform:translate(-50%,-50%);pointer-events:auto;cursor:pointer;border-radius:99px;background:#1a56db;color:#fff;font:700 16px/1 sans-serif;padding:10px 18px";
  frame.append(add);
  document.body.append(frame);

  let selected = "";
  const place = () => {
    const box = find(selected)?.getBoundingClientRect();
    frame.style.display = box ? "block" : "none";
    if (!box) return;
    frame.style.left = `${box.left + scrollX}px`;
    frame.style.top = `${box.top + scrollY}px`;
    frame.style.width = `${box.width}px`;
    frame.style.height = `${box.height}px`;
    // viršutinis blokas: mygtukas viduje, kad neatsidurtų už puslapio
    add.style.marginTop = box.top + scrollY < 30 ? "30px" : "0";
  };
  new ResizeObserver(place).observe(document.body);

  add.addEventListener("click", (event) => {
    event.stopPropagation();
    say("prideti", selected);
  });
  window.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element;
      if (frame.contains(target)) return;
      // nuorodos peržiūroje neveikia: puslapis renkamasi redaktoriuje
      if (target.closest("a")) {
        event.preventDefault();
        event.stopPropagation();
      }
      const id = target.closest<HTMLElement>("[data-blokas]")?.dataset.blokas;
      if (!id) return;
      selected = id;
      place();
      say("blokas", id);
    },
    true,
  );
  window.addEventListener("message", async (event) => {
    if (event.origin !== platform || event.source !== window.parent) return;
    const { type, id } = (event.data ?? {}) as { type?: string; id?: string };
    if (type === "platforma:atnaujinti") {
      await refreshNuxtData();
      await nextTick();
      place();
    }
    if (type === "platforma:rodyti" && typeof id === "string") {
      const moved = selected !== id;
      selected = id;
      place();
      // ne scrollIntoView: jis paslinktų ir patį redaktoriaus langą
      const box = moved && find(id)?.getBoundingClientRect();
      if (box)
        window.scrollTo({
          top: box.top + scrollY - Math.max(120, (innerHeight - box.height) / 2),
          behavior: "smooth",
        });
    }
  });
  say("paruosta");
}
