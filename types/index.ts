export interface Import {
  id: string;
  type: "patients" | "payments" | "appointments";
  date: Date;
  status: "error" | "processing" | "success";
  duration: number; // Duration in seconds
  successAmount: number;
  errorAmount: number;
}

export interface Process {
  id: string;
  imports: Import[];
  status: "processing" | "ended" | "failed" | "failed-token";
  createdAt: Date;
}
