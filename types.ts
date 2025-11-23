export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface Attachment {
  name: string;
  type: string;
  data: string; // Base64 string
  size: number;
}

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: Date;
  attachments?: Attachment[];
  isStreaming?: boolean;
  sources?: Array<{ title: string; uri: string }>;
}

export interface Recommendation {
  action: string;
  riskOpportunity: string;
  nextStep: string;
}

export enum UploadStatus {
  IDLE = 'idle',
  UPLOADING = 'uploading',
  DONE = 'done',
  ERROR = 'error',
}