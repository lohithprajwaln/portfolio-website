interface SplitOptions {
  type?: string;
  linesClass?: string;
}

export class SplitText {
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  private snapshots: Array<{ el: HTMLElement; html: string }> = [];

  constructor(
    target: string | Element | Array<string | Element>,
    options: SplitOptions = {}
  ) {
    const selectors = Array.isArray(target) ? target : [target];
    const elements: HTMLElement[] = [];

    selectors.forEach((item) => {
      if (typeof item === "string") {
        document.querySelectorAll<HTMLElement>(item).forEach((el) => {
          elements.push(el);
        });
      } else if (item instanceof HTMLElement) {
        elements.push(item);
      }
    });

    const splitChars = options.type?.includes("chars") ?? false;
    const lineClass = options.linesClass;

    elements.forEach((el) => {
      this.snapshots.push({ el, html: el.innerHTML });
      if (lineClass) {
        el.classList.add(lineClass);
      }
      this.splitNode(el, splitChars);
    });
  }

  private splitNode(parent: Node, splitChars: boolean) {
    const children = Array.from(parent.childNodes);
    children.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? "";
        if (!text.trim()) {
          return;
        }
        const fragment = document.createDocumentFragment();
        const tokens = text.split(/(\s+)/);
        tokens.forEach((token) => {
          if (!token) return;
          if (/^\s+$/.test(token)) {
            fragment.appendChild(document.createTextNode(token));
            return;
          }
          const wordSpan = document.createElement("span");
          wordSpan.style.display = "inline-block";
          if (splitChars) {
            for (const ch of token) {
              const charSpan = document.createElement("span");
              charSpan.style.display = "inline-block";
              charSpan.textContent = ch;
              wordSpan.appendChild(charSpan);
              this.chars.push(charSpan);
            }
          } else {
            wordSpan.textContent = token;
          }
          this.words.push(wordSpan);
          fragment.appendChild(wordSpan);
        });
        parent.replaceChild(fragment, child);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        this.splitNode(child, splitChars);
      }
    });
  }

  revert() {
    this.snapshots.forEach(({ el, html }) => {
      el.innerHTML = html;
    });
    this.chars = [];
    this.words = [];
  }
}
