import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Magnet from '@/components/Magnet';
import { SITE } from '@/data/profile';
import { cn } from '@/lib/utils';

interface CopyEmailButtonProps {
  className?: string;
  label?: string;
  email?: string;
  variant?: 'solid' | 'ghost';
}

export function CopyEmailButton({
  className,
  label = 'Copy email',
  email = SITE.email,
  variant = 'ghost',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Magnet padding={40} magnetStrength={4} maxOffset={6}>
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        className={cn(
          'inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40',
          variant === 'solid'
            ? 'bg-[#E6E8EE] text-[#090A0D] hover:bg-white'
            : 'border border-white/[0.14] bg-[#101318] text-[#E6E8EE] hover:border-white/[0.28] hover:bg-[#151921]',
          className,
        )}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[#8B92A1]" />
            <span>{label}</span>
          </>
        )}
      </button>
    </Magnet>
  );
}
