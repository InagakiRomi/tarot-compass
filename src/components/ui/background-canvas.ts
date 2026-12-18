// Generated from registry/react/components/background-canvas.tsx by scripts/write-vue-registry.mts.
import { defineComponent, h, onBeforeUnmount, onMounted, onUpdated, shallowRef, type IntrinsicElementAttributes } from "vue"
import { cn } from "@/lib/utils"
import { mountBackground } from "@/lib/background-runtime"
import type { AsChildComponent, PolymorphicProps } from "@ark-ui/vue/factory"

// React's `React.ComponentProps<T>`: the props an element or a Vue component
// takes, writable as in React so interfaces can extend several. `class` and
// `style` typed alike whatever declares them (an element `any`, a component
// `unknown`), so those interfaces agree; and without the `[key: string]:
// unknown` vue-tsc gives a component's props, where `Omit` keeps nothing else.
type ComponentProps<T> = {
  -readonly [K in keyof DeclaredProps<T> as K extends "class" | "style"
    ? never
    : string extends K
      ? never
      : number extends K
        ? never
        : K]: DeclaredProps<T>[K]
} & { class?: any; style?: any }

// The props an element or a Vue component declares.
type DeclaredProps<T> = T extends keyof IntrinsicElementAttributes
  ? IntrinsicElementAttributes[T]
  : T extends AsChildComponent<infer E extends keyof IntrinsicElementAttributes>
    ? IntrinsicElementAttributes[E] & PolymorphicProps
    : T extends new (...args: any) => { $props: infer P }
      ? P
      : T extends (props: infer P, ...args: any) => any
        ? P
        : never

const toPx = <T,>(value: T): T | string =>
  typeof value === "number" && value !== 0 ? `${value}px` : value

// Effects whose deps are computed while rendering: run after mount/update
// when a dep changed, cleaning up the previous run first (React semantics).
const useRenderEffects = () => {
  const effects: Array<{ cleanup?: unknown; deps?: unknown[]; run?: () => unknown }> = []
  const flush = () => {
    for (const effect of effects) {
      if (!effect.run) continue
      if (typeof effect.cleanup === "function") effect.cleanup()
      effect.cleanup = effect.run()
      effect.run = undefined
    }
  }
  onMounted(flush)
  onUpdated(flush)
  onBeforeUnmount(() => {
    for (const effect of effects) {
      if (typeof effect.cleanup === "function") effect.cleanup()
    }
  })
  return (index: number, run: () => unknown, deps?: unknown[]) => {
    const effect = (effects[index] ??= {})
    const previous = effect.deps
    const changed =
      !(deps && previous) ||
      deps.length !== previous.length ||
      deps.some((dep, i) => !Object.is(dep, previous[i]))
    if (changed) {
      effect.deps = deps
      effect.run = run
    }
  }
}

export interface BackgroundCanvasProps extends ComponentProps<"div"> {
  /**
   * Glyphs drawn once into a texture the scene samples (`uAtlas`, one square
   * cell each in a row, `uAtlasCount` of them).
   */
  atlas?: { chars: string; font?: string; weight?: number };
  /** The scene's colour uniforms (`vec3`), each as any CSS colour. */
  colors?: Record<string, string | undefined>;
  /**
   * Which edges fade out to the surface: `radial` keeps the middle, the
   * others name the side that fades.
   *
   * @default "none"
   */
  fade?: "none" | "radial" | "top" | "bottom" | "left" | "right";
  /**
   * What shows until the first frame and in browsers without WebGL2: a CSS
   * `background` value that looks like the scene.
   */
  fallback?: string;
  /**
   * Film grain over the scene, from 0 to 1.
   *
   * @default 0
   */
  grain?: number;
  /**
   * Whether the scene follows the pointer and answers a press. Touch never
   * moves it, so scrolling a page on a phone isn't disturbed.
   *
   * @default true
   */
  interactive?: boolean;
  /**
   * How strongly the scene shows over the surface, from 0 to 1.
   *
   * @default 1
   */
  opacity?: number;
  /**
   * The scene's colour-list uniforms (`vec3 name[8]` and `int nameCount`),
   * each up to eight CSS colours.
   */
  palettes?: Record<string, readonly string[] | undefined>;
  /**
   * Holds the current frame.
   *
   * @default false
   */
  paused?: boolean;
  /**
   * Render scale, from 0.25 to 1, of the screen's pixels (capped at 2×).
   * Lower is cheaper and softer.
   *
   * @default 1
   */
  quality?: number;
  /** The GLSL: the scene's uniforms and `vec4 scene(vec2 frag)`. */
  scene: string;
  /**
   * A simulation the scene reads back as `uState`: GLSL with
   * `vec4 simulate(vec2 frag)`, run each frame on last frame's result.
   */
  simulation?: { scale?: number; source: string; steps?: number };
  /**
   * Animation speed: 1 is normal, 0 holds the frame.
   *
   * @default 1
   */
  speed?: number;
  /**
   * The moment, in seconds, drawn first and kept with reduced motion.
   *
   * @default 0
   */
  still?: number;
  /** A fixed moment, in seconds: draws it and doesn't animate. */
  time?: number;
  /** The scene's own uniforms: numbers, booleans (0 or 1) and vectors. */
  uniforms?: Record<string, number | boolean | readonly number[] | undefined>;
}

const FADE = {
  bottom: "[mask-image:linear-gradient(to_bottom,black_45%,transparent)]",
  left: "[mask-image:linear-gradient(to_left,black_45%,transparent)]",
  none: "",
  radial: "[mask-image:radial-gradient(farthest-side,black_45%,transparent)]",
  right: "[mask-image:linear-gradient(to_right,black_45%,transparent)]",
  top: "[mask-image:linear-gradient(to_top,black_45%,transparent)]",
} as const;

export const BackgroundCanvas = defineComponent(
  (props: BackgroundCanvasProps, { attrs, slots }) => {
    const rootRef = shallowRef<HTMLDivElement | null>(null)
    const canvasRef = shallowRef<HTMLCanvasElement | null>(null)
    const renderEffect = useRenderEffects()
    return () => {
      const {
        atlas,
        colors,
        fade = "none",
        fallback,
        grain = 0,
        interactive = true,
        opacity,
        palettes,
        paused = false,
        quality = 1,
        scene,
        simulation,
        speed = 1,
        still = 0,
        time,
        uniforms,
      } = props;
      const {
        class: className,
        ...rest
      } = attrs;
      renderEffect(0, () => {
        const root = rootRef.value;
        const canvas = canvasRef.value;
        if (!(root && canvas)) {
          return;
        }
        // Calling it again with new props updates the running scene.
        const background = mountBackground(root, canvas, {
          atlas,
          colors,
          grain,
          interactive,
          palettes,
          paused,
          quality,
          scene,
          simulation,
          speed,
          still,
          time,
          uniforms,
        });
        return () => background.destroy();
      }, [
        atlas,
        colors,
        grain,
        interactive,
        palettes,
        paused,
        quality,
        scene,
        simulation,
        speed,
        still,
        time,
        uniforms,
      ])
      return (
        h("div" as never, { class: cn(
            "group/background relative isolate overflow-hidden bg-background",
            className
          ), "data-slot": "background-canvas", ref: rootRef, ...rest }, [h("div" as never, { "aria-hidden": "true", class: cn("pointer-events-none absolute inset-0 -z-10", FADE[fade]), "data-slot": "background-canvas-layer", style: { opacity } }, [fallback ? (
              h("div" as never, { class: "absolute inset-0 transition-opacity duration-300 group-data-[state=live]/background:opacity-0 group-data-[state=still]/background:opacity-0", "data-slot": "background-canvas-fallback", style: { background: toPx(fallback) } })
            ) : null, h("canvas" as never, { class: "absolute inset-0 block size-full opacity-0 transition-opacity duration-300 group-data-[state=live]/background:opacity-100 group-data-[state=still]/background:opacity-100", "data-slot": "background-canvas-canvas", ref: canvasRef })]), slots.default?.()])
      );
    }
  },
  { name: "BackgroundCanvas", inheritAttrs: false, props: ["atlas", "colors", "fade", "fallback", "grain", "interactive", "opacity", "palettes", "paused", "quality", "scene", "simulation", "speed", "still", "time", "uniforms"] }
)
