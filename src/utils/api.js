const ZAPIER_URL = "https://hooks.zapier.com/hooks/catch/1888053/bgwofce/";
const IAM = "isaacadis1th@gmail.com";

function generateUUID() {
  return crypto.randomUUID();
}

export function generateCSID() {
  return crypto.randomUUID();
}

export async function callInit(csid) {
  const body = {
    customerId: "dummy",
    action: "init",
    customerSessionId: csid,
    activityType: "LOGIN",
    uuid: generateUUID(),
    brand: "SD",
    solution: "ATO",
    iam: IAM,
  };

  console.log("[API] init request →", body);

  const res = await fetch(ZAPIER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`init failed: ${res.status}`);
  const data = await res.json();
  console.log("[API] init response ←", data);
  return data;
}

export async function callGetScore(csid) {
  const body = {
    customerId: "dummy",
    action: "getScore",
    customerSessionId: csid,
    activityType: "PAYMENT",
    uuid: generateUUID(),
    brand: "SD",
    solution: "ATO",
    iam: IAM,
  };

  console.log("[API] getScore request →", body);

  const res = await fetch(ZAPIER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`getScore failed: ${res.status}`);
  const data = await res.json();
  console.log("[API] getScore response ←", data);
  return data;
}
