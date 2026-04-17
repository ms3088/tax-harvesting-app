// src/utils/calculations.ts

import type{ CapitalGains, Holding } from "../types";

export const calculateNet = (profits: number, losses: number) =>
  profits - losses;

export const calculateRealised = (stcg: any, ltcg: any) =>
  calculateNet(stcg.profits, stcg.losses) +
  calculateNet(ltcg.profits, ltcg.losses);

export const applyHarvesting = (
  base: CapitalGains,
  selected: Holding[]
): CapitalGains => {
  const updated: CapitalGains = JSON.parse(JSON.stringify(base));

  selected.forEach((h) => {
    if (h.stcg.gain >= 0) updated.stcg.profits += h.stcg.gain;
    else updated.stcg.losses += Math.abs(h.stcg.gain);

    if (h.ltcg.gain >= 0) updated.ltcg.profits += h.ltcg.gain;
    else updated.ltcg.losses += Math.abs(h.ltcg.gain);
  });

  return updated;
};