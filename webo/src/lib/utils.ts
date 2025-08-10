export const getCustomStyle = (color: string) => {
  if (color.includes('linear-gradient')) {
    return {
      backgroundImage: color,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }
  }
  return { color }
}
