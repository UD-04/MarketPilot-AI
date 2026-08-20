'use client';

import * as React from 'react';

import { ChevronLeft, ChevronRight, MoreHorizontal } from '@/components/icons';
import { cn } from '@/lib/utils';
import { Button } from './button';

/**
 * Builds a compact page list with ellipses, e.g. 1 … 4 5 6 … 20.
 * Exported so tests and server components can reuse the same logic.
 */
export function buildPageRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 1,
): Array<number | 'ellipsis'> {
  const totalVisible = siblingCount * 2 + 5;

  if (totalPages <= totalVisible) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const left = Math.max(currentPage - siblingCount, 1);
  const right = Math.min(currentPage + siblingCount, totalPages);

  const showLeftEllipsis = left > 2;
  const showRightEllipsis = right < totalPages - 1;

  const range: Array<number | 'ellipsis'> = [1];

  if (showLeftEllipsis) range.push('ellipsis');

  for (let page = Math.max(left, 2); page <= Math.min(right, totalPages - 1); page += 1) {
    range.push(page);
  }

  if (showRightEllipsis) range.push('ellipsis');

  range.push(totalPages);

  return range;
}

export interface PaginationProps extends Omit<
  React.ComponentPropsWithoutRef<'nav'>,
  'onChange'
> {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  disabled?: boolean;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  disabled = false,
  className,
  ...props
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = buildPageRange(page, totalPages, siblingCount);

  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      className={cn('flex items-center justify-center gap-1', className)}
      {...props}
    >
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Go to previous page"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft />
      </Button>

      {pages.map((item, index) =>
        item === 'ellipsis' ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden="true"
            className="flex size-8 items-center justify-center text-muted-foreground"
          >
            <MoreHorizontal className="size-4" />
          </span>
        ) : (
          <Button
            key={item}
            variant={item === page ? 'primary' : 'ghost'}
            size="icon-sm"
            aria-label={`Go to page ${item}`}
            aria-current={item === page ? 'page' : undefined}
            disabled={disabled}
            onClick={() => onPageChange(item)}
          >
            {item}
          </Button>
        ),
      )}

      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Go to next page"
        disabled={disabled || page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight />
      </Button>
    </nav>
  );
}
