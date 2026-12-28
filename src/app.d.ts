import { type Lang } from "./lib/i18n/common";

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
	interface Locals {
      lang: Lang;
    }
    interface PageData {
      lang: Lang;
    }
  }
}

export {};
