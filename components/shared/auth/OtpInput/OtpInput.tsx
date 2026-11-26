'use client';

import { useRef } from 'react';
import type { KeyboardEvent, ClipboardEvent } from 'react';
import { Input } from '../../ui/Input';
import cls from './OtpInput.module.css';

type Props = {
    value: string[];
    onChange: (value: string[]) => void;
    disabled?: boolean;
    invalid?: boolean;
};

export default function OtpInput({
    value,
    onChange,
    disabled,
    invalid
}: Props) {

    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (index: number, input: string) => {
        const digit = input.replace(/\D/g, '').slice(-1);

        if (input && !digit) return;

        const next = [...value];
        next[index] = digit;

        onChange(next);

        if (digit && index < value.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (
        index: number,
        e: KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === 'Backspace' && !value[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === 'ArrowLeft' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === 'ArrowRight' && index < value.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();

        const digits = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, value.length);

        const next = Array.from(
            { length: value.length },
            (_, index) => digits[index] || ''
        );

        onChange(next);

        inputRefs.current[
            Math.min(digits.length, value.length - 1)
        ]?.focus();
    };

    return (
        <div className={`${cls.wrapper} ${invalid ? cls.error : ``}`}>
            {value.map((digit, index) => (
                <Input
                    key={index}
                    ref={(el) => {
                        inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    onFocus={(e) => e.target.select()}
                    className={cls.input}
                    aria-label={`Цифра ${index + 1}`}
                    aria-invalid={invalid}
                    disabled={disabled}
                />
            ))}
        </div>
    );
}