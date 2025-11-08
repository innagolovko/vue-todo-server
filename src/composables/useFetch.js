// Composable-функции. Для повторного использования логики. Выносим в отдельный файл

import { ref } from 'vue';

export function useFetch() {
  const error = ref('') // Переменная для хранения ошибок
  const isLoading = ref(false)

  // Функция запроса данных fetchData принимает параметры url и options.
  // Если options не указаны, то по умолчанию это будет пустой объект.
  const fetchData = async (url, options = {}) => {
    error.value = '' // Перед тем, как создать запрос, очищаем ошибку
    isLoading.value = true // Устанавливаем состояние в true, пока идёт загрузка

    try { // Обращаемся за данными
      const response = await fetch(url, { ...options,
        // Если есть тело запроса, то его надо преобразовать в JSON строке
        body: options.body ? JSON.stringify(options.body) : null,
      })

      if (!response.ok) {
        throw new Error('Fetch error') // Если запрос не удался, выбрасываем ошибку
      }
      return await response.json()
    } catch (err) {
      error.value = err.message // Сохраняем ошибку
    } finally {
      isLoading.value = false // Убираем состояние загрузки
    }
  }
  return { isLoading, error, fetchData } // возвращает функция useFetch
}
