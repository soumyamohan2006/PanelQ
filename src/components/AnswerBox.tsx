interface AnswerBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function AnswerBox({ value, onChange, placeholder }: AnswerBoxProps) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Type your answer here..."}
        style={{ 
          width: '100%', 
          height: '16rem', 
          padding: '1.5rem', 
          background: 'rgba(255, 255, 255, 0.03)', 
          border: '1px solid var(--border)', 
          borderRadius: '1.5rem', 
          color: 'white', 
          fontSize: '1.125rem',
          lineHeight: '1.6',
          outline: 'none',
          transition: 'all 0.3s ease',
          resize: 'none'
        }}
        onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
        onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
      />
      <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono">
        {value.length} characters
      </div>
    </div>
  );
}
