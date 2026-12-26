import { useState } from "react";

export function useJaAbriu(aberto: boolean): boolean {
  const [jaAbriu, setJaAbriu] = useState(aberto);
  if (aberto && !jaAbriu) setJaAbriu(true);
  return jaAbriu;
}
