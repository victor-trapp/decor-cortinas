export {};

declare global {
  interface Window {
    /** Marcado quando o React hidratou; sem isso o script inline desliga as animações de entrada. */
    __decorReady?: boolean;
    /** performance.now() do momento em que a abertura começou (script inline no <head>). */
    __decorIntroAt?: number;
  }
}
