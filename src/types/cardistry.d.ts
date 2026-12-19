declare module "cardistry" {
  type StateValue = number | ((index: number, total: number) => number);

  interface CardistryState {
    moveX?: StateValue;
    moveY?: StateValue;
    rotate?: StateValue;
    flipX?: StateValue;
    flipY?: StateValue;
    scale?: StateValue;
    order?: StateValue;
    duration?: number;
    delay?: StateValue;
  }

  interface CardistryOptions {
    target: string;
    states: CardistryState[];
    initialState?: CardistryState;
    autoplay?: boolean;
    loop?: number;
    relative?: boolean;
    timing?: string;
  }

  export default class Cardistry {
    constructor(options: CardistryOptions);

    play(): Promise<void>;
    pause(): void;
    stop(): void;

    speed: number;
  }
}
