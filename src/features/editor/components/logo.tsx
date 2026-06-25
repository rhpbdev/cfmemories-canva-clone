import Link from 'next/link';
import Image from 'next/image';

export const Logo = () => {
  return (
    <Link href='/' className='flex items-center gap-x-2'>
      <div className='size-12 relative shrink-0'>
        <Image
          src='/logo-print.svg'
          alt='CF Memories Logo'
          fill
          className='shrink-0 hover:opacity-75 transition'
          loading='eager'
          fetchPriority='high'
        />
      </div>
    </Link>
  );
};
