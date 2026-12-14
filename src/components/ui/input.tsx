export default function Input({ label, type, placeholder, value, onChange, required, minLength, className }: { label?: string; type: string; placeholder: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean; minLength?: number; className?: string }) {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="text-sm font-medium text-shell-text font-display">{label}</label>}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                minLength={minLength}
                className={`p-1 border font-shell-subbody border-border focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
            />
        </div>
    );
}