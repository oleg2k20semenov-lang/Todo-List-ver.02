
import { useEffect, useState } from 'react';

export function useDebounce(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timerId = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Отменяем предыдущий таймер
        return () => clearTimeout(timerId);
    }, [value, delay]);

    return debouncedValue;
}
