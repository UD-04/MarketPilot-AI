'use client';

import * as React from 'react';

import { Icon } from '@/components/icons';
import { EmptyState, ErrorState, LoadingState } from '@/components/feedback';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { BreadcrumbTrail } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal } from '@/components/ui/modal';
import { Pagination } from '@/components/ui/pagination';
import { Separator } from '@/components/ui/separator';
import { Skeleton, SkeletonText } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { TooltipHint } from '@/components/ui/tooltip';
import { Code, Heading, Text } from '@/components/ui/typography';
import { SEMANTIC_COLOR_TOKENS, TYPOGRAPHY_SCALE } from '@/config/design-tokens';
import { toast } from '@/lib/toast';
import { useCommandPalette } from '@/providers/command-palette-provider';
import { useDialog } from '@/providers/dialog-provider';
import { useModal } from '@/providers/modal-provider';

function Block({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4" aria-labelledby={`block-${title}`}>
      <div className="flex flex-col gap-1">
        <Heading id={`block-${title}`} level="h4" as="h2">
          {title}
        </Heading>
        <Text variant="body-sm" tone="muted">
          {description}
        </Text>
      </div>
      <div className="surface-panel flex flex-col gap-6 p-6">{children}</div>
    </section>
  );
}

export function DesignSystemShowcase() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [page, setPage] = React.useState(3);
  const { confirm } = useDialog();
  const { open: openManagedModal } = useModal();
  const { toggle: toggleCommandPalette } = useCommandPalette();

  return (
    <div className="flex flex-col gap-12">
      <Block
        title="Colour tokens"
        description="Semantic roles that flip automatically between light and dark themes."
      >
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {SEMANTIC_COLOR_TOKENS.map((token) => (
            <li key={token} className="flex flex-col gap-1.5">
              <span
                className="h-12 w-full rounded-lg border border-border"
                style={{ backgroundColor: `var(--${token})` }}
                aria-hidden="true"
              />
              <Code className="bg-transparent px-0 text-xs">{token}</Code>
            </li>
          ))}
        </ul>
      </Block>

      <Block
        title="Typography"
        description="One hierarchy, applied through the .type-* classes and the Text / Heading primitives."
      >
        <ul className="flex flex-col gap-3">
          {TYPOGRAPHY_SCALE.slice(0, 12).map((token) => (
            <li
              key={token}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <Code className="w-40 shrink-0 bg-transparent px-0 text-xs">{token}</Code>
              <span className={`${token} truncate`}>
                The quick brown fox jumps over 1,250 ads
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block
        title="Buttons"
        description="Seven variants, five sizes, loading and icon states."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="subtle">Subtle</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Add item">
            <Icon name="Plus" />
          </Button>
          <Button loading>Saving</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Block>

      <Block
        title="Form controls"
        description="Labelled, keyboard-friendly and validation ready."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-email" required>
              Work email
            </Label>
            <Input id="ds-email" type="email" placeholder="you@company.com" />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-invalid">Invalid example</Label>
            <Input id="ds-invalid" aria-invalid defaultValue="not-an-email" />
            <Text variant="caption" tone="destructive">
              Enter a valid email address
            </Text>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="ds-notes">Notes</Label>
            <Textarea id="ds-notes" placeholder="Describe your campaign goals…" />
          </div>
        </div>
      </Block>

      <Block
        title="Feedback"
        description="Alerts, badges and the three canonical page states."
      >
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="brand">Brand</Badge>
          <Badge tone="success" dot>
            Live
          </Badge>
          <Badge tone="warning">Warning</Badge>
          <Badge tone="destructive">Failed</Badge>
          <Badge tone="info">Info</Badge>
          <Badge tone="outline">Outline</Badge>
        </div>

        <div className="flex flex-col gap-3">
          <Alert tone="info">
            <AlertTitle>Foundation phase</AlertTitle>
            <AlertDescription>
              Business features are intentionally excluded until the next specification.
            </AlertDescription>
          </Alert>
          <Alert tone="destructive">
            <AlertTitle>Action required</AlertTitle>
            <AlertDescription>
              Add DATABASE_URL to .env.local before running Prisma.
            </AlertDescription>
          </Alert>
        </div>

        <Separator label="States" />

        <div className="grid gap-4 lg:grid-cols-3">
          <Card variant="muted">
            <CardContent className="p-0">
              <EmptyState
                size="sm"
                title="Nothing here yet"
                description="Create your first item to get started."
              />
            </CardContent>
          </Card>
          <Card variant="muted">
            <CardContent className="p-0">
              <LoadingState label="Loading" />
            </CardContent>
          </Card>
          <Card variant="muted">
            <CardContent className="p-0">
              <ErrorState
                description="We couldn't load this panel."
                onRetry={() => undefined}
              />
            </CardContent>
          </Card>
        </div>
      </Block>

      <Block
        title="Overlays"
        description="Modal, drawer, dropdown, tooltip, dialog service and toasts."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>

          <Button
            variant="outline"
            onClick={() =>
              openManagedModal({
                title: 'Managed modal',
                description: 'Opened imperatively through the ModalProvider stack.',
                content: (
                  <Text variant="body-sm" tone="muted">
                    Features describe what to show; the provider owns mounting and
                    stacking.
                  </Text>
                ),
              })
            }
          >
            Managed modal
          </Button>

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Open drawer</Button>
            </DrawerTrigger>
            <DrawerContent side="right">
              <DrawerHeader>
                <DrawerTitle>Panel</DrawerTitle>
                <DrawerDescription>
                  Side sheet built on the dialog primitive.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody>
                <SkeletonText lines={5} />
              </DrawerBody>
            </DrawerContent>
          </Drawer>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Dropdown
                <Icon name="ChevronDown" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>
                <Icon name="Copy" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem destructive>
                <Icon name="X" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <TooltipHint content="Tooltips are keyboard accessible">
            <Button variant="ghost" size="icon" aria-label="Help">
              <Icon name="CircleHelp" />
            </Button>
          </TooltipHint>

          <Button
            variant="outline"
            onClick={async () => {
              const confirmed = await confirm({
                title: 'Discard changes?',
                description: 'This cannot be undone.',
                destructive: true,
                confirmLabel: 'Discard',
              });
              toast.message(confirmed ? 'Confirmed' : 'Cancelled');
            }}
          >
            Confirm dialog
          </Button>

          <Button
            variant="outline"
            onClick={() => toast.success('Design tokens applied')}
          >
            Toast
          </Button>

          <Button variant="ghost" onClick={toggleCommandPalette}>
            <Icon name="Command" />
            Command palette
          </Button>
        </div>
      </Block>

      <Block
        title="Navigation & disclosure"
        description="Tabs, accordion, breadcrumb and pagination."
      >
        <BreadcrumbTrail
          items={[
            { label: 'Home', href: '/' },
            { label: 'Design system', href: '/design-system' },
            { label: 'Components' },
          ]}
        />

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="a11y">Accessibility</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Text variant="body-sm" tone="muted">
              Every primitive shares the same tone and size vocabulary.
            </Text>
          </TabsContent>
          <TabsContent value="tokens">
            <Text variant="body-sm" tone="muted">
              Components consume semantic tokens only — never raw palette values.
            </Text>
          </TabsContent>
          <TabsContent value="a11y">
            <Text variant="body-sm" tone="muted">
              Focus states, labels and semantic HTML are enforced at the primitive level.
            </Text>
          </TabsContent>
        </Tabs>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="one">
            <AccordionTrigger>How are variants defined?</AccordionTrigger>
            <AccordionContent>
              With class-variance-authority, so every variant is typed and discoverable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="two">
            <AccordionTrigger>Where do tokens live?</AccordionTrigger>
            <AccordionContent>
              In src/styles/tokens.css, mirrored for TypeScript in
              src/config/design-tokens.ts.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Pagination page={page} totalPages={12} onPageChange={setPage} />
      </Block>

      <Block title="Data display" description="Avatars, skeletons and spinners.">
        <div className="flex flex-wrap items-center gap-6">
          <AvatarGroup max={3}>
            {['AM', 'BK', 'CL', 'DR', 'EP'].map((initials) => (
              <Avatar key={initials} ring>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>

          <div className="flex items-center gap-3">
            <Spinner size="sm" />
            <Spinner size="md" tone="brand" />
            <Spinner size="lg" tone="muted" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card variant="flat">
            <CardHeader>
              <CardTitle>Skeleton</CardTitle>
              <CardDescription>Content-shaped loading placeholder</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Skeleton shape="block" />
              <SkeletonText lines={3} />
            </CardContent>
          </Card>

          <Card variant="gradient">
            <CardHeader>
              <CardTitle>Card variants</CardTitle>
              <CardDescription>
                elevated · flat · muted · ghost · gradient
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Block>

      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Composed modal"
        description="Labelled by default so assistive technology announces it correctly."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Confirm</Button>
          </>
        }
      >
        <Text variant="body-sm" tone="muted">
          Focus is trapped while open and restored to the trigger on close.
        </Text>
      </Modal>
    </div>
  );
}
