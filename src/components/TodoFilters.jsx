
function TodoFilters({ filter, onFilterChange }) {
    return (
        <div className="todo-filters">
            <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => onFilterChange('all')}
            >
                Все
            </button>

            <button
                className={filter === 'active' ? 'active' : ''}
                onClick={() => onFilterChange('active')}
            >
                Активные
            </button>

            <button
                className={filter === 'completed' ? 'active' : ''}
                onClick={() => onFilterChange('completed')}
            >
                Выполненные
            </button>
        </div>
    );
}

export default TodoFilters;
