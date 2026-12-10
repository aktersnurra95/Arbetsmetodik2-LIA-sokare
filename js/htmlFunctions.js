export function appendArticleToElement(htmlContent, targetElement) {
  const article = document.createElement('article');
  article.innerHTML = htmlContent;
  targetElement.append(article);
}