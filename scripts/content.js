// Автоклик по ссылке с текстом "mit Unterbrechungen fortfahren"
(() => {
  console.log('Chrome Songster Extension');

  const tryClick = () => {
    document.evaluate(
        '//a[text()="mit Unterbrechungen fortfahren"]',
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
    )?.singleNodeValue?.click()
  };

  // Попытка при готовности DOM
  // Отслеживание динамических изменений (появление попапа/ссылки)
  setInterval(() => {
    tryClick();
  }, 50);


})();


