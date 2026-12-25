
function TodoSearch({
    value,
    onChange,
    isSearching,
    onClear
}) {
    return (
        <div className="todo-search">
            <div className="todo-search-field">
                <input
                    className="todo-search-input"
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Поиск по задачам..."
                    aria-label="Поиск по задачам"
                />

                {isSearching && (
                    <span
                        className="search-status"
                        aria-live="polite"
                    >
                        Поиск...
                    </span>
                )}
            </div>

            {value !== '' && (
                <button
                    type="button"
                    className="clear-search-button"
                    onClick={onClear}
                >
                    Очистить
                </button>
            )}
        </div>
    );
}

export default TodoSearch;
