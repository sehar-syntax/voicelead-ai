export type Sentiment = 'Positive' | 'Urgent' | 'Inquiry';
export type Urgency = 'High' | 'Medium' | 'Low';

export interface TranscriptLine {
  speaker: 'agent' | 'caller';
  /** Offset from the start of the call, in seconds. */
  at: number;
  text: string;
}

export interface CallRecord {
  id: string;
  name: string;
  phone: string;
  duration: number;
  sentiment: Sentiment;
  score: number;
  intent: string;
  dealValue: number;
  urgency: Urgency;
  slot: string | null;
  receivedAt: string;
  transcript: TranscriptLine[];
  isNew?: boolean;
}

export interface Stats {
  calls: number;
  callsTrend: number;
  hotLeads: number;
  booked: number;
  avgTicket: number;
}

export interface Business {
  id: string;
  name: string;
  city: string;
  stats: Stats;
  calls: CallRecord[];
  /** Leads used by the incoming call simulator. */
  queue: CallRecord[];
}
