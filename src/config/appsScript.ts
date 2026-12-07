/**
 * Google Apps Script 웹 앱 연동 설정
 */
export const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbztlBkye6VOKI2zQ3PopB_cXfD1ZHMSI_j88YatcOFZMnFQJmTHC0xvyRqY9EuJXWjj/exec";

export interface QuizSubmissionPayload {
  studentId: string;
  name: string;
  department: string;
  totalScore: number;
  scores: number[];
  answers: string[];
  comment1: string;
  comment2: string;
}
