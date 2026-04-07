// status configs
export const TASK_STATUS = [
    { value: "pending", id: 1, label: "Pending" },
    { value: "in_progress", id: 2, label: "In Progress" },
    { value: "completed", id: 3, label: "Completed" },
];

export const TASK_STATUS_FILTER = [
    { value: "all_status", id: "all", label: "All Status" },
    ...TASK_STATUS
];

export const STATUS_TO_ID = Object.fromEntries(
    TASK_STATUS.map(ts => [ts.value, ts.id])//[[pending,1],[in_progress,2]...] ={pending:1,in_progress:2} 
);

export const STATUS_LABEL = Object.fromEntries(
    TASK_STATUS.map(ts => [ts.value, ts.label])
);

// priority configs
export const TASK_PRIORITY = [
    { value: "low", id: 1, label: "Low" },
    { value: "medium", id: 2, label: "Medium" },
    { value: "high", id: 3, label: "High" },
];
export const TASK_PRIORITY_FILTER = [
    { value: "all_oriority", id: "all", label: "All Priority" },
    ...TASK_PRIORITY
];

export const PRIORITY_TO_ID = Object.fromEntries(
    TASK_PRIORITY.map(tp => [tp.value, tp.id])
);

export const PRIORITY_LABEL = Object.fromEntries(
    TASK_PRIORITY.map(tp => [tp.value, tp.label])
);




export const SORT_BY = [
    { value: 1, label: "Due Date" },
    { value: 2, label: "Created" },

];

