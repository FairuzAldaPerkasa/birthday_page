export const mediaUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}media/${path.replace(/^\/+/, '')}`;
