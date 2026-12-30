export function getImageUrl(image: unknown): string {
  if (typeof image === "string") return image;
  if (image && typeof image === "object") {
    const url =
      "url" in image
        ? image.url
        : "secure_url" in image
          ? image.secure_url
          : undefined;
    return typeof url === "string" ? url : "";
  }

  return "";
}
