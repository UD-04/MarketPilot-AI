import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { EmptyState } from '@/components/feedback/empty-state';
import { Button } from '@/components/ui/button';
import { buildPageRange } from '@/components/ui/pagination';

describe('Button', () => {
  it('renders an accessible button with the default type', () => {
    render(<Button>Save campaign</Button>);

    const button = screen.getByRole('button', { name: 'Save campaign' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('type', 'button');
  });

  it('communicates the loading state to assistive technology', () => {
    render(<Button loading>Save</Button>);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByText('Loading')).toBeInTheDocument();
  });
});

describe('EmptyState', () => {
  it('renders a heading and description', () => {
    render(<EmptyState title="No campaigns" description="Create one to get started." />);

    expect(screen.getByRole('heading', { name: 'No campaigns' })).toBeInTheDocument();
    expect(screen.getByText('Create one to get started.')).toBeInTheDocument();
  });
});

describe('buildPageRange', () => {
  it('lists every page when the total fits', () => {
    expect(buildPageRange(1, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it('inserts ellipses around the current page', () => {
    expect(buildPageRange(10, 20)).toEqual([1, 'ellipsis', 9, 10, 11, 'ellipsis', 20]);
  });
});
