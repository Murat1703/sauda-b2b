export type TabItem<T extends string> = {
    value: T;
    label: string;
    count?: number;
    disabled?: boolean;
};

export type TabsProps<T extends string> = {
    items: TabItem<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
};