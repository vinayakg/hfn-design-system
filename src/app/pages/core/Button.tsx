// app/demo/Button/page.tsx

// import ThemeToggle from "@/app/components/layout/ThemeToggle"
import { HFNButton } from '@/components/core/button';
import { HFNIcon } from '@/components/core/icon';

interface ButtonVariant {
  variant?: 'solid' | 'outline' | 'text';
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'default';
  label: string;
  description: string;
  disabled?: boolean;
  size?: 'l' | 'm' | 's';
}

const buttonVariants: ButtonVariant[] = [
  {
    color: 'primary',
    label: 'Primary',
    description: 'Primary action Button with prominent styling.',
  },
  {
    color: 'secondary',
    label: 'Secondary',
    description: 'Secondary action Button with prominent styling.',
  },
  {
    color: 'success',
    label: 'Success',
    description: 'Success Button.',
  },
  {
    color: 'warning',
    label: 'warning',
    description: 'Warning Button.',
  },
  {
    color: 'error',
    label: 'Error',
    description: 'Error Button.',
  },
  {
    color: 'default',
    label: 'default',
    description: 'default action Button like Cancel.',
  },
  {
    color: 'primary',
    variant: 'outline',
    label: 'Outline',
    description: 'Neutral Button with a border. Ideal for secondary actions.',
  },
  {
    color: 'primary',
    label: 'Text',
    variant: 'text',
    description: 'Minimal Button with no background. Useful in toolbars.',
  },
] as const;

export default function Button() {
  return (
    <div className="p-10">
      <h1 className="hfn-h3 border-b pb-4 mb-4">Button</h1>

      {buttonVariants.map(({ color, variant, label, description }) => (
        <section
          key={variant}
          className="border border-muted rounded-lg hfn-p-4 hfn-m-2"
        >
          <h2 className="text-xl font-semibold mb-2">{label} Variant</h2>
          <p className="text-muted-foreground mb-4">{description}</p>
          <HFNButton
            color={color}
            variant={variant}
            onClick={(e) => {
              console.log('clicked', e);
            }}
            iconName="download"
            iconPosition="right"
          >
            {label}
          </HFNButton>
          <p>
            Code:{' '}
            {`<HFNButton variant={${variant || 'solid'}} color={${color || 'default'}}>${label} </HFNButton>`}
          </p>
        </section>
      ))}

      <section className="border border-muted rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-2">Button Sizes</h2>
        <p className="text-muted-foreground mb-4">
          Customize Button size with the <code>size</code> prop.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <HFNButton size="sm">Small</HFNButton>
          <HFNButton size="md">Medium</HFNButton>
          <HFNButton size="lg">Large</HFNButton>
          <HFNButton aria-label="Icon Button">
            <HFNIcon name="download" size={24} />
            &nbsp;Search
          </HFNButton>
        </div>
      </section>
    </div>
  );
}
