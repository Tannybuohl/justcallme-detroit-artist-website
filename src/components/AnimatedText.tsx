import React from 'react';

interface SplitTextProps {
  text: string;
  mode?: 'chars' | 'words';
  className?: string;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  mode = 'words',
  className = '',
}) => {
  if (mode === 'chars') {
    const tokens = text.split(' ');
    return (
      <span className={`gsap-split-container inline-block ${className}`} aria-label={text}>
        {tokens.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap" aria-hidden="true">
            {Array.from(word).map((char, cIdx) => (
              <span key={cIdx} className="gsap-split-char inline-block">
                {char}
              </span>
            ))}
            {wIdx < tokens.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
          </span>
        ))}
      </span>
    );
  }

  const words = text.split(' ');
  return (
    <span className={`gsap-split-container inline-block ${className}`} aria-label={text}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <span className="gsap-split-word inline-block" aria-hidden="true">
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};
