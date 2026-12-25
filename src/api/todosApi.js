
const STORAGE_KEY = 'todos';

// Временно увеличена задержка для проверки отмены запросов
const MOCK_DELAY_MS = 2000;

// Получение задач из localStorage
function readStoredTodos() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return [];
        }

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed)
            ? parsed.filter(
                todo => todo && typeof todo.text === 'string'
            )
            : [];
    } catch {
        return [];
    }
}

// Создание ошибки отменённого запроса
function createAbortError() {
    return new DOMException(
        'Поиск отменён',
        'AbortError'
    );
}

// Асинхронный поиск задач
export function searchTodos(query, { signal } = {}) {
    const normalized = query.trim().toLowerCase();

    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(createAbortError());
            return;
        }

        console.info(`[API] Поиск "${normalized}" запущен`);

        let timerId = null;
        let settled = false;

        // Очистка таймера и обработчика
        function cleanup() {
            if (timerId !== null) {
                clearTimeout(timerId);
            }

            signal?.removeEventListener('abort', handleAbort);
        }

        // Отмена запроса
        function handleAbort() {
            if (settled) return;

            settled = true;
            cleanup();

            console.info(`[API] Запрос "${normalized}" отменён`);

            reject(createAbortError());
        }

        // Имитация задержки ответа сервера
        timerId = setTimeout(() => {
            if (settled) return;

            settled = true;
            cleanup();

            const todos = readStoredTodos();

            const matched = normalized
                ? todos.filter(todo =>
                    todo.text.toLowerCase().includes(normalized)
                )
                : todos;

            console.info(
                `[API] Запрос "${normalized}" завершён. Найдено: ${matched.length}`
            );

            resolve(matched);
        }, MOCK_DELAY_MS);

        // Подписка на отмену запроса
        signal?.addEventListener('abort', handleAbort, {
            once: true
        });

        // Дополнительная проверка сигнала
        if (signal?.aborted) {
            handleAbort();
        }
    });
}
