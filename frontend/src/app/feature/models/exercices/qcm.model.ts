export interface QcmIn {
  qcm_question: string;
  qcm_responses: Array<string>;
  qcm_answer: number;
  student_answer?: number;
}

export interface QcmOut {
  qcm_id: number;
  qcm_question: string;
  qcm_responses: Array<string>;
  qcm_answer: number;
  student_answer?: number;
  subject_id?: number;
}
