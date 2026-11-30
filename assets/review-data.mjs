const reviewIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function publicReview(data) {
  const { review_id: id, author, rating, comment } = data;
  if (typeof id !== 'string' || !reviewIdPattern.test(id)) return null;
  if (typeof rating !== 'string' || !/^[1-5]$/.test(rating)) return null;
  if (typeof comment !== 'string' || !comment.trim() || comment.length > 600) return null;
  const alias = typeof author === 'string' ? author.trim() : '';
  return {
    id,
    author: alias && alias.length <= 80 && !alias.includes('@') ? alias : 'Anonyme',
    rating: Number(rating),
    comment: comment.trim().replace(/[^\s<>()[\]]+@[^\s<>()[\]]+/g, '[adresse masquée]'),
  };
}
