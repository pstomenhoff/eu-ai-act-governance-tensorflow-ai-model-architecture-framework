
export interface ArchitectureComponent {
  componentName: string;
  description: string;
  tensorflowTools: string[];
  governanceConsiderations: string;
}

export interface GovernanceRecommendation {
  principle: string;
  details: string;
}

export interface FrameworkResponse {
  frameworkTitle: string;
  useCase: string;
  euAiActRiskLevel: string;
  architectureComponents: ArchitectureComponent[];
  governanceRecommendations: GovernanceRecommendation[];
  summary: string;
}
