export interface Paper {
  id: string;
  college: string;
  branch: string;
  semester: number;
  subject: string;
  year: number;
  examType: string;

  thumbnail: string;
  fileUrl: string;

  fileType: "pdf" | "image";
}
