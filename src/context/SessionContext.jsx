import { createContext, useContext, useState, useCallback } from "react";
import { generateCSID } from "../utils/api";

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [csid, setCsid] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [initDone, setInitDone] = useState(false);
  const [username, setUsername] = useState("");

  // Called on login: generate fresh CSID and push it to the SDK
  const startSession = useCallback((name) => {
    const newCsid = generateCSID();
    setCsid(newCsid);
    setIsLoggedIn(true);
    setInitDone(false);
    setUsername(name);

    if (typeof window.cdApi !== "undefined") {
      window.cdApi.setCustomerSessionId(newCsid);
      console.log("[SDK] setCustomerSessionId →", newCsid);
    } else {
      console.warn("[SDK] cdApi not available yet");
    }

    return newCsid;
  }, []);

  // Called on logout: clear session state (new CSID generated on next login)
  const endSession = useCallback(() => {
    setIsLoggedIn(false);
    setInitDone(false);
    setCsid(null);
    setUsername("");
  }, []);

  const markInitDone = useCallback(() => setInitDone(true), []);

  return (
    <SessionContext.Provider
      value={{ csid, isLoggedIn, initDone, username, startSession, endSession, markInitDone }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
