import Link from 'next/link';
import type { PropsWithChildren } from 'react';

type ButtonProps = PropsWithChildren<{
  href: string;
  variant?: 'primary' | 'secondary';
}>;

export function Button({ href, variant = 'primary', children }: ButtonProps) {
  return (
    <Link href={href} className={`ui-button ui-button--${variant}`}>
      {children}
    </Link>
  );
}
