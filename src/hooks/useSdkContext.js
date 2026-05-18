import { useEffect } from "react";

/**
 * Calls cdApi.changeContext() whenever the view name changes.
 * Safe to call even if the SDK hasn't loaded yet — logs a warning instead of throwing.
 */
export function useSdkContext(contextName) {
  useEffect(() => {
    if (typeof window.cdApi !== "undefined") {
      window.cdApi.changeContext(contextName);
      console.log("[SDK] changeContext →", contextName);
    } else {
      console.warn("[SDK] cdApi not ready, context not set:", contextName);
    }
  }, [contextName]);
}
