
export const MAX_TODO_LENGTH = 100;

export function validateTodoTitle(rawValue) {
    const trimmed = rawValue.trim();

    // Проверка на пустую строку
    if (!trimmed) {
        return 'Название задачи не может быть пустым';
    }

    // Проверка максимальной длины
    if (rawValue.length > MAX_TODO_LENGTH) {
        return `Максимальная длина — ${MAX_TODO_LENGTH} символов (сейчас ${rawValue.length})`;
    }

    return '';
}
