
import {
    useState,
    useEffect,
    useMemo
} from 'react';

import TodoForm from './components/TodoForm.jsx';
import TodoSearch from './components/TodoSearch.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';

import { useDebounce } from './hooks/useDebounce.js';
import { searchTodos } from './api/todosApi.js';

import './App.css';

function App() {
    // Загрузка задач из localStorage
    const [todos, setTodos] = useState(() => {
        try {
            const saved = localStorage.getItem('todos');
            const parsed = saved ? JSON.parse(saved) : [];

            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    });

    // Фильтр задач
    const [filter, setFilter] = useState('all');

    // Поисковый запрос
    const [searchQuery, setSearchQuery] = useState('');

    // Результаты поиска и состояние запроса
    const [searchResults, setSearchResults] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState('');

    // Сохранение задач
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    // Добавление задачи
    const addTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false
        };

        setTodos(prevTodos => [...prevTodos, newTodo]);
    };

    // Изменение статуса
    const toggleTodo = (id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    // Удаление задачи
    const deleteTodo = (id) => {
        setTodos(prevTodos =>
            prevTodos.filter(todo => todo.id !== id)
        );
    };

    // Редактирование задачи
    const updateTodo = (id, newText) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id
                    ? { ...todo, text: newText }
                    : todo
            )
        );
    };

    // Нормализация и отложенное значение поиска
    const trimmedQuery = searchQuery.trim();
    const debouncedQuery = useDebounce(trimmedQuery, 300);

    // Асинхронный поиск с отменой предыдущих запросов
    useEffect(() => {
        if (!debouncedQuery) {
            setSearchResults(null);
            setIsSearching(false);
            setSearchError('');

            return undefined;
        }

        const controller = new AbortController();

        setIsSearching(true);
        setSearchError('');

        searchTodos(debouncedQuery, {
            signal: controller.signal
        })
            .then(matched => {
                setSearchResults(matched);
                setIsSearching(false);
            })
            .catch(err => {
                if (err.name === 'AbortError') {
                    return;
                }

                setSearchError(
                    err.message || 'Не удалось выполнить поиск задач'
                );

                setIsSearching(false);
            });

        // Отменяем запрос при изменении поисковой строки
        return () => controller.abort();
    }, [debouncedQuery]);

    // Определяем, активен ли поиск
    const isSearchActive =
        Boolean(trimmedQuery) && Boolean(debouncedQuery);

    // Синхронизация результатов поиска с актуальными задачами
    const visibleBaseTodos = useMemo(() => {
        if (!isSearchActive || searchResults === null) {
            return todos;
        }

        const todosById = new Map(
            todos.map(todo => [todo.id, todo])
        );

        return searchResults
            .map(item => todosById.get(item.id))
            .filter(Boolean);
    }, [isSearchActive, searchResults, todos]);

    // Применяем фильтр поверх результатов поиска
    const filteredTodos = visibleBaseTodos.filter(todo => {
        if (filter === 'active') {
            return !todo.completed;
        }

        if (filter === 'completed') {
            return todo.completed;
        }

        return true;
    });

    return (
        <main className="app">
            <h1>Мой ToDo-лист</h1>

            <TodoForm onAdd={addTodo} />

            <TodoSearch
                value={searchQuery}
                onChange={setSearchQuery}
                isSearching={isSearching}
                onClear={() => setSearchQuery('')}
            />

            <TodoFilters
                filter={filter}
                onFilterChange={setFilter}
            />

            <TodoList
                todos={filteredTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={updateTodo}
                searchError={searchError}
                isSearchActive={isSearchActive}
                isSearching={isSearching}
                totalCount={todos.length}
                filter={filter}
            />

            <p className="task-counter">
                Всего задач: {todos.length}
            </p>
        </main>
    );
}

export default App;
