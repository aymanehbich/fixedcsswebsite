// utils/normalizeImageData.ts

export interface ImageItem {
  image: string;
  author: string;
  memberStatus: string;
  date: string;
  filename: string;
  imageMessage: string;
  authorEmail: string;
  imageSource: string;
  authorStatus: string | null;
}

export function normalizeImageData(data: any, source: string): ImageItem[] {
  return data.map((item: any) => {
    const normalizedItem: ImageItem = {
      image: item.image_link || item.image || item.image_path,
      author: item.image_author || item.author || "Unknown",
      memberStatus: item.image_status || "unknown", // Default to "unknown" if no status
      date: item["Image Date"] || item.image_date || new Date().toISOString(),
      filename: item.image_name || item.filename || "Unnamed.jpg",
      imageMessage: item.content || item.content || "No description available",
      authorEmail: item.authorEmail || item.authorEmail || "Not provided",
      imageSource: source,  // This will be the source (attachments, proxy, broken)
      authorStatus: item.memberStatus || item.memberStatus || null,
    };

    return normalizedItem;
  });
}
