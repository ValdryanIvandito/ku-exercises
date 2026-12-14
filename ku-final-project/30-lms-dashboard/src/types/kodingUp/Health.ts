export interface HealthCheckResponse {
  machineId: number;
  status: string;
  systemInfo: { debug: boolean };
}
