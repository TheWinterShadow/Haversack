/**
 * Campaign event types
 */

export interface CampaignEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  sessionNumber?: number;
  tags?: string[];
}
