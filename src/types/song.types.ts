export type SongStatus = "Pending" | "ExtractingLyrics" | "Classifying" | "Ready" | "Failed";

export interface TagDto {
  tagId: number;
  tagName: string;
}

export interface SongSearchResultDto {
  songId: number;       
  title: string;
  artist: string | null;
  duration: number;     
  categoryName: string | null;
  status: SongStatus;    
  filePath: string;      
  uploadDate: string;
}

export interface SongSearchParams {
  title?: string;
  artist?: string;
  categoryId?: number;
  tagId?: number;
}

export interface UploadSongRequest {
  title: string;
  artist: string;
  file: File;
}