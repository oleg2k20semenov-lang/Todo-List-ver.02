
import { useState } from 'react';

import { validateTodoTitle } from '../utils/todoValidation.js';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);
    const [editError, setEditError] = useState('');

    // Начало редактирования
    const handleStartEdit = () => {
        setDraft(todo.text);
        setEditError('');
        setIsEditing(true);
    };

    // Сохранение изменений
    const handleSave = () => {
        const error = validateTodoTitle(draft);

        if (error) {
            setEditError(error);
            return;
        }

        onEdit(todo.id, draft.trim());

        setIsEditing(false);
        setEditError('');
    };

    // Отмена редактирования
    const handleCancel = () => {
        setDraft(todo.text);
        setEditError('');
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        }

        if (e.key === 'Escape') {
            handleCancel();
        }
    };

    return (
        <li className="todo-item">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />

            {isEditing ? (
                <div className="todo-edit-area">
                    <input
                        className={`todo-edit-input${
                            editError ? ' is-invalid' : ''
                        }`}
                        value={draft}
                        onChange={(e) => {
                            setDraft(e.target.value);
                            setEditError('');
                        }}
                        onKeyDown={handleKeyDown}
                        aria-invalid={Boolean(editError)}
                        aria-label="Редактирование задачи"
                        autoFocus
                    />

                    {editError && (
                        <p className="form-error" role="alert">
                            {editError}
                        </p>
                    )}
                </div>
            ) : (
                <span
                    className="todo-text"
                >
                    {todo.text}
                </span>
            )}

            {isEditing ? (
                <>
                    <button
                        type="button"
                        className="save-button"
                        onClick={handleSave}
                    >
                        Сохранить
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={handleCancel}
                    >
                        Отмена
                    </button>
                </>
            ) : (
                <>
                    <button
                        type="button"
                        className="edit-button"
                        onClick={handleStartEdit}
                    >
                        Изменить
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => onDelete(todo.id)}
                    >
                        Удалить
                    </button>
                </>
            )}
        </li>
    );
}

export default TodoItem;
