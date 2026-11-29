// src/types/deal.ts — SHARED CONTRACT (DO NOT MODIFY WITHOUT TEAM APPROVAL)

export type PerspectiveMode = "sell-side" | "buy-side";
export type ExecutionMode = "demo" | "live";

export interface PnlInputs {
  upfrontCash: number;        // default 4_000_000
  maxEarnout: number;         // default 500_000
  targetEbitda: number;       // default 1_000_000
  floorEbitda: number;        // default 800_000 (used when sliding_scale is active)
  revenue: number;            // default 3_200_000
  cogs: number;               // default 640_000
  opex: number;               // default 1_410_000
}

export interface ContractClause {
  id: string;                 // "4.1" | "4.2" | "4.3" | "4.4"
  title: string;
  v1Text: string;
  v2RemovedText: string;
  v2AddedText: string;
  v2FullText: string;
  severity: "critical" | "high" | "medium";
}

export interface ContractRules {
  payoutStructure: "cliff" | "sliding_scale";
  hqAllocationCap: number | null;      // null = uncapped, 50_000 in V2
  bundlingLossCap: number | null;      // null = uncapped, 60_000 in V2
  integrationCostCap: number | null;   // null = uncapped, 50_000 in V2
  allowUnilateralSetOff: boolean;      // true in V1, false in V2
}

export interface AttackScenario {
  id: "hq_overhead" | "bundling" | "erp_integration" | "warranty_setoff" | "rd_starvation" | "efforts_litigation" | "uncapped_windfall";
  perspective: PerspectiveMode;
  title: string;
  clauseId: string;
  buyerMoveSummary: string;
  ebitdaImpact: number;       // negative reduces EBITDA (e.g. -180000), positive increases it
  directSetOff: number;       // e.g. 150000 withheld from payout
  patchId: keyof ContractRules;
  patchLabel: string;
  redlineSummary: string;
}

export interface ScenarioResult {
  scenario: AttackScenario;
  adjustedEbitda: number;
  payout: number;
  payoutDelta: number;        // payout minus baselinePayout
}

export interface SimulationSummary {
  baselineEbitda: number;
  baselinePayout: number;
  scenarios: ScenarioResult[];
  combinedEbitda: number;
  combinedPayout: number;
  worstCasePayout: number;
  valueProtectedVsV1: number;
}

export interface AgentTraceStep {
  agent: "Clause Compiler" | "Buyer Red Team" | "Payout Engine" | "Blue Team Counsel";
  status: "running" | "done";
  message: string;
  timestamp: string;
}
