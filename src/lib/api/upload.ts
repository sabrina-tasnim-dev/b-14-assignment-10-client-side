import { apiFetch } from "@/lib/api";

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const result = await apiFetch("/api/uploads/image", {
    method: "POST",
    body: formData,
  });

  const imageUrl = result?.data?.url;

  if (!imageUrl) {
    throw new Error("Image upload failed. Please try again.");
  }

  return imageUrl;
}
