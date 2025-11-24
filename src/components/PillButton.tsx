import React from 'react';

interface PillButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    icon?: React.ElementType;
    href?: string;
    variant?: 'default' | 'primary';
}

export const PillButton: React.FC<PillButtonProps> = ({
    children,
    onClick,
    icon: Icon,
    href,
    variant = 'default'
}) => {
    const isPrimary = variant === 'primary';
    const baseClasses = "flex items-center gap-3 px-8 py-3 rounded-full backdrop-blur-md transition-all duration-300 group cursor-pointer border";
    const styles = isPrimary
        ? "bg-white text-black border-white hover:bg-gray-200"
        : "bg-black/40 text-white border-white/20 hover:bg-white/10 hover:border-white/50";

    const content = (
        <div className={`${baseClasses} ${styles}`}>
            {Icon && <Icon size={18} className={`transition-colors ${isPrimary ? 'text-black' : 'text-white group-hover:text-cyan-400'}`} />}
            <span className="text-sm font-medium tracking-wide uppercase font-sans">{children}</span>
        </div>
    );

    if (href) return <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>;
    return <button onClick={onClick}>{content}</button>;
};

export const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-400 font-mono tracking-wider">
        {children}
    </span>
);
