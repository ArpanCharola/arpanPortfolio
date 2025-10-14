declare module 'gsap/all' {
  import gsap from 'gsap';
  export class ScrollTrigger {
    static getAll(): ScrollTrigger[];
    static create(vars: object): ScrollTrigger;
    kill(): void;
  }
  export default gsap;
}
