export interface QcmAnswer {
  answer: string;
  is_correct: boolean;
}

export interface Qcm {
  qcm_num_question: string;
  qcm_question: string;
  qcm_answer: Array<QcmAnswer>;
  subject_name: string;
  student_answer?: number;
}
