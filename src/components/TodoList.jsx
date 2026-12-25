
import TodoItem from './TodoItem.jsx';

const EMPTY_MESSAGES = {
    all: 'Задач пока нет',
    active: 'Активных задач нет',
    completed: 'Выполненных задач нет'
};

function TodoList({
    todos,
    onToggle,
    onDelete,
    onEdit,
    searchError,
    isSearchActive,
    isSearching,
    totalCount,
    filter
}) {
    // Ошибка поиска
    if (searchError) {
        return (
            <p className="empty-state error-state" role="alert">
                {searchError}
            </p>
        );
    }

    // Пустой список или отсутствие результатов
    if (todos.length === 0) {
        let message;

        if (isSearchActive) {
            message = isSearching
                ? 'Поиск...'
                : 'По вашему запросу задачи не найдены';
        } else {
            message = totalCount === 0
                ? EMPTY_MESSAGES.all
                : EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all;
        }

        return (
            <p className="empty-state">
                {message}
            </p>
        );
    }

    return (
        <ul className="todo-items">
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}

export default TodoList;
