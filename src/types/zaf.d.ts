declare global {
  interface Window {
    ZAFClient?: {
      init: () => {
        get: (paths: string[]) => Promise<Record<string, any>>;
      };
    };
  }
}
export {};
