import { useState, useEffect } from 'react';

interface TypewriterOptions {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  loop?: boolean;
}

export const useTypewriter = ({
  texts,
  typingSpeed = 150,
  deletingSpeed = 100,
  pauseDuration = 2000,
  loop = true,
}: TypewriterOptions) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const handleTyping = () => {
      const currentText = texts[textIndex];
      
      if (isDeleting) {
        // Deleting text
        setDisplayText(prev => prev.substring(0, prev.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        // Typing text
        setDisplayText(currentText.substring(0, displayText.length + 1));
        if (displayText.length === currentText.length) {
          if (!loop && textIndex === texts.length - 1) {
            setTyping(false); // Stop if not looping
            return;
          }
          setIsDeleting(true);
          // Pause before deleting
          return; 
        }
      }
    };

    if (!typing) return;

    // Determine delay based on state
    let delay = typingSpeed;
    if (isDeleting) {
      delay = deletingSpeed;
    }
    // Pause when full text is typed
    if (!isDeleting && displayText === texts[textIndex]) {
      delay = pauseDuration;
    }
    // Shorter pause when text is fully deleted
    if (isDeleting && displayText === '') {
      delay = 500;
    }

    timer = setTimeout(handleTyping, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration, loop, typing]);

  return displayText;
};