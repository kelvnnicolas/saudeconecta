import { readFileSync } from "node:fs";
import postcss, { type Rule } from "postcss";
import { describe, expect, it } from "vitest";
import tailwindConfig from "../tailwind.config";

const css = postcss.parse(readFileSync(new URL("../app/globals.css", import.meta.url), "utf8"));

function tokens(rule: Rule) {
  const values: Record<string, string> = {};
  rule.walkDecls(/^--/, ({ prop, value }) => {
    values[prop] = value;
  });
  return values;
}

const light = tokens(css.nodes.find((node): node is Rule => node.type === "rule" && node.selector === ":root")!);
const dark = tokens(css.nodes.find((node): node is Rule => node.type === "rule" && node.selector === ':root[data-theme="dark"]')!);
let systemDark: Record<string, string> = {};
css.walkAtRules("media", (media) => {
  if (media.params !== "(prefers-color-scheme: dark)") return;
  media.walkRules(':root:not([data-theme="light"])', (rule) => {
    systemDark = tokens(rule);
  });
});

const surfaces = ["--bg", "--surface-lowest", "--surface-low", "--surface-container", "--surface-high", "--surface-highest"];

function color(theme: Record<string, string>, name: string) {
  const value = theme[name];
  if (!value || !/^#[\da-f]{6}$/i.test(value)) throw new Error(`Cor ausente ou inválida: ${name}`);
  return value;
}

function luminance(hex: string) {
  function linearize(offset: number) {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }
  return 0.2126 * linearize(1) + 0.7152 * linearize(3) + 0.0722 * linearize(5);
}

function contrast(first: string, second: string) {
  const values = [luminance(first), luminance(second)];
  const low = Math.min(...values);
  const high = Math.max(...values);
  return (high + 0.05) / (low + 0.05);
}

function blend(foreground: string, background: string, opacity: number) {
  const channels = [1, 3, 5].map((offset) => {
    const front = parseInt(foreground.slice(offset, offset + 2), 16);
    const back = parseInt(background.slice(offset, offset + 2), 16);
    return Math.round(front * opacity + back * (1 - opacity)).toString(16).padStart(2, "0");
  });
  return `#${channels.join("")}`;
}

describe("fundação do design system", () => {
  it("mantém os temas escuros explícito e do sistema equivalentes", () => {
    expect(systemDark).toEqual(dark);
  });

  it("expõe níveis de superfície distintos pelo Tailwind em ambos os temas", () => {
    for (const theme of [light, dark]) {
      const values = surfaces.map((surface) => color(theme, surface));
      expect(new Set(values).size).toBe(surfaces.length);
    }

    const colors = tailwindConfig.theme?.extend?.colors as Record<string, unknown>;
    const levels = ["surface", "surface-container-lowest", "surface-container-low", "surface-container", "surface-container-high", "surface-container-highest"];
    expect(levels.map((level) => {
      const resolver = colors[level];
      if (typeof resolver !== "function") throw new Error(`Token Tailwind ausente: ${level}`);
      return resolver({});
    })).toEqual(surfaces.map((surface) => `var(${surface})`));
  });

  for (const [name, theme] of [["claro", light], ["escuro", dark]] as const) {
    it(`garante contraste AA de texto e limites de campo no tema ${name}`, () => {
      for (const surface of surfaces) {
        for (const foreground of ["--ink", "--ink-soft", "--ink-mute", "--accent", "--secondary", "--error", "--tertiary"]) {
          expect(contrast(color(theme, foreground), color(theme, surface)), `${foreground} sobre ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
        expect(contrast(color(theme, "--control-line"), color(theme, surface)), `limite sobre ${surface}`).toBeGreaterThanOrEqual(3);
      }
    });

    it(`garante contraste AA dos pares semânticos no tema ${name}`, () => {
      const pairs = [
        ["--accent-ink", "--accent"], ["--accent-ink", "--accent-2"], ["--accent", "--accent-soft"],
        ["--error-ink", "--error"], ["--error", "--error-soft"], ["--on-error-soft", "--error-soft"],
        ["--secondary", "--secondary-soft"], ["--on-secondary-soft", "--secondary-soft"],
        ["--tertiary", "--tertiary-soft"], ["--tertiary-ink", "--tertiary"],
      ] as const;
      for (const [foreground, background] of pairs) {
        expect(contrast(color(theme, foreground), color(theme, background)), `${foreground} sobre ${background}`).toBeGreaterThanOrEqual(4.5);
      }
    });

    it(`mantém legíveis os textos neutros sobre a tinta do vidro no tema ${name}`, () => {
      const opacity = parseFloat(theme["--vidro-opacidade"] ?? "") / 100;
      expect(opacity).toBeGreaterThan(0);
      for (const background of ["#000000", "#ffffff"]) {
        const fill = blend(color(theme, "--vidro-tinta"), background, opacity);
        for (const foreground of ["--ink", "--ink-soft", "--ink-mute"]) {
          expect(contrast(color(theme, foreground), fill), `${foreground} sobre ${background}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });
  }
});
