// Повтор запроса при сбое сервера или сети (до двух раз). Без него на экране
// оставались товары, которые отдал сервер сайта, — без дилерских цен.
// Ошибки 4xx не повторяем: ответ будет тот же.
export const retryOnFailure = (failureCount, error) => {
  const status = error?.response?.status;
  return failureCount < 2 && (!status || status >= 500);
};
