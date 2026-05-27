export interface StudentDto {
  userID: number;
  id: string;
  fullName: string;
  myTeacherID: number;
}

export interface AddStudentDto {
  fullNameUser: string;
  id: string;
}