export interface SearchErrorIn {
  search_error_question: string;
  search_error_response: number;
  search_error_explication: string;
  search_error_img: string;
  subject_id: number;
  student_response?: number;
}

export interface SearchErrorOut {
  search_error_id: number;
  search_error_question: string;
  search_error_response: number;
  search_error_explication: string;
  search_error_img: string;
  subject_id: number;
  student_response?: number;
}
