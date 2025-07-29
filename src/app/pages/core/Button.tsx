// app/demo/Button/page.tsx

// import ThemeToggle from "@/app/components/layout/ThemeToggle"
import { HFNButton } from '@/components/core/button';
import { Icon } from '@/components/ui/icon';

const buttonVariants = [
  {
    variant: 'primary',
    label: 'Primary',
    description: 'Primary action Button with prominent styling.',
  },
  {
    variant: 'success',
    label: 'Success',
    description: 'Success Button.',
  },
  {
    variant: 'warning',
    label: 'warning',
    description: 'Warning Button.',
  },
  {
    variant: 'error',
    label: 'Error',
    description: 'Error Button.',
  },
  {
    variant: 'secondary',
    label: 'Secondary',
    description: 'secondary action Button like Cancel.',
  },
  {
    variant: 'outline',
    label: 'Outline',
    description: 'Neutral Button with a border. Ideal for secondary actions.',
  },
  {
    variant: 'text',
    label: 'Text',
    description: 'Minimal Button with no background. Useful in toolbars.',
  },
] as const;

export default function Button() {
  return (
    <div className="p-10">
      <h1 className="hfn-h3 border-b pb-4 mb-4">Button</h1>

      {buttonVariants.map(({ variant, label, description }) => (
        <section key={variant} className="border border-muted rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">{label} Variant</h2>
          <p className="text-muted-foreground mb-4">{description}</p>
          <HFNButton
            variant={
              variant as
                | 'text'
                | 'primary'
                | 'success'
                | 'warning'
                | 'error'
                | 'secondary'
                | 'outline'
            }
          >
            {label}
          </HFNButton>
          <p>Code: {`<HFNButton variant={${variant}}>${label} </HFNButton>`}</p>
        </section>
      ))}

      <section className="border border-muted rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-2">Button Sizes</h2>
        <p className="text-muted-foreground mb-4">
          Customize Button size with the <code>size</code> prop.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <HFNButton size="s">Small</HFNButton>
          <HFNButton size="m">Medium</HFNButton>
          <HFNButton size="l">Large</HFNButton>
          <HFNButton aria-label="Icon Button">
            <Icon name="download" size={24} className="text-red-500" /> Search
          </HFNButton>
        </div>
      </section>
    </div>
  );
}
