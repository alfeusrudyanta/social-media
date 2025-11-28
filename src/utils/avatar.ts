const getAvatarImgSrc = (avatarUrl: string | null | undefined) => {
  if (avatarUrl === null || avatarUrl === undefined) {
    return avatarUrl;
  }

  return avatarUrl.startsWith('/uploads')
    ? `https://blogger-api-889893107835.asia-southeast2.run.app${avatarUrl}`
    : avatarUrl;
};

export default getAvatarImgSrc;
