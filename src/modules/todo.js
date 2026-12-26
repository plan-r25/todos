export function nme() {
  return "Plan";
}

export function des() {
  return "hard value";
}

export function dte() {
  let tdy = new Date();

  return {
    date: tdy.toDateString(),
    time: tdy.toTimeString()
  };
}