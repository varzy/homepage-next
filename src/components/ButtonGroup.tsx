'use client';

import clsx from 'clsx';

export interface ButtonGroupOption<T extends string | number> {
  value: T;
  label: string;
}

interface ButtonGroupProps<T extends string | number> {
  options: readonly ButtonGroupOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** 文字按钮组（单选）：当前项高亮并加下划线。受控组件，状态由调用方持有。 */
export default function ButtonGroup<T extends string | number>({
  options,
  value,
  onChange,
  className,
}: ButtonGroupProps<T>) {
  return (
    <div className={clsx('flex justify-start uppercase', className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={clsx(
              'g-label ms-5 cursor-pointer uppercase first:ms-0 hover:text-ink underline-offset-4',
              active && 'text-ink underline',
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
