import { useState } from "react";

export const usePaginationUI = () => {
    const [page, setPage] = useState(1);
    const [cursorStack, setCursorStack] = useState([]);

    const goNext = (nextCurso, setSearchParams, currentCursor) => {//13 null|18 13
        if (!nextCurso) return;
        setCursorStack(prev => [...prev, currentCursor || null])//[null] |[null,13]
        setSearchParams({ cursor: nextCurso });
        setPage(prev => prev + 1);//2
    }

    const goPrev = (setSearchParams) => {
        setCursorStack(prev => {
            if (prev.length === 0) return prev;

            const newStack = [...prev];//[null]
            const lastCursor = newStack.pop();

            setSearchParams({ cursor: lastCursor || "" });
            return newStack;//[]
        })
        setPage(prev => Math.max(prev - 1, 1))
    }
    return { page, setPage, goNext, goPrev };
}

