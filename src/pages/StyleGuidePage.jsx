import { ArrowRight, Plus, Search } from 'lucide-react';
import Section from '@/components/common/Section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { COLOR } from '@/styles/color';

// Live preview of src/styles. Class names are written out in full so Tailwind can find them.
const TYPE_SCALE = [
  ['H1', 'text-h1'],
  ['H2', 'text-h2'],
  ['H3', 'text-h3'],
  ['H4', 'text-h4'],
  ['H5', 'text-h5'],
  ['H6', 'text-h6'],
  ['SUBTITLE1', 'text-subtitle1'],
  ['SUBTITLE2', 'text-subtitle2'],
  ['BODY1', 'text-body1'],
  ['BODY2', 'text-body2'],
  ['CAPTION', 'text-caption'],
  ['OVERLINE', 'text-overline uppercase'],
  ['LABEL', 'text-label'],
  ['BUTTON', 'text-button'],
];

const SWATCHES = [
  'primary',
  'secondary',
  'text',
  'subText',
  'background',
  'border',
  'success',
  'error',
  'warning',
  'info',
  'dark',
  'focusRing',
  'blueLightest',
  'blueBright',
  'blueMedium',
  'blueMid',
  'blueDark',
  'blueDarkest',
];

const BUTTON_COLORS = ['primary', 'secondary', 'success', 'error', 'warning', 'info', 'dark'];
const BUTTON_VARIANTS = ['contained', 'outlined', 'text', 'gradient'];
const SIZES = ['sm', 'md', 'lg'];

function Block({ title, children }) {
  return (
    <div className="flex flex-col gap-4 border-t border-divider pt-8">
      <h2 className="text-h4">{title}</h2>
      {children}
    </div>
  );
}

function StyleGuidePage() {
  return (
    <Section containerClassName="flex flex-col gap-12">
      <div className="flex flex-col gap-2">
        <p className="text-overline text-muted-foreground uppercase">src/styles</p>
        <h1 className="text-brand-dark">Style guide</h1>
      </div>

      <Block title="Màu">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SWATCHES.map((key) => (
            <div key={key} className="flex flex-col gap-2">
              <div
                className="h-16 rounded-card border border-divider"
                style={{ background: COLOR[key] }}
              />
              <span className="text-label">{key}</span>
              <span className="font-mono text-caption text-muted-foreground">{COLOR[key]}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typography">
        <div className="flex flex-col gap-3">
          {TYPE_SCALE.map(([name, cls]) => (
            <div key={name} className="flex items-baseline gap-6">
              <span className="w-24 shrink-0 font-mono text-caption text-muted-foreground">{name}</span>
              <span className={cls}>Thiết kế giao diện rõ ràng</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Nút: variant × màu">
        <div className="flex flex-col gap-3">
          {BUTTON_VARIANTS.map((variant) => (
            <div key={variant} className="flex flex-wrap items-center gap-3">
              <span className="w-24 shrink-0 font-mono text-caption text-muted-foreground">{variant}</span>
              {BUTTON_COLORS.map((color) => (
                <Button key={color} variant={variant} color={color}>
                  {color}
                </Button>
              ))}
              <Button variant={variant} disabled>
                disabled
              </Button>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Kích thước: nút và input thẳng hàng">
        <div className="flex flex-col gap-4">
          {SIZES.map((size) => (
            <div key={size} className="flex max-w-xl items-center gap-3">
              <Input size={size} placeholder={`Input ${size}`} aria-label={`Input ${size}`} />
              <Button size={size}>
                <Search />
                Tìm
              </Button>
              <Button size={`icon${size === 'md' ? '' : `-${size}`}`} variant="outlined" aria-label="Thêm">
                <Plus />
              </Button>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Trạng thái input">
        <div className="grid max-w-xl gap-4 sm:grid-cols-3">
          <Input placeholder="Mặc định" aria-label="Mặc định" />
          <Input defaultValue="Sai định dạng" aria-invalid="true" aria-label="Lỗi" />
          <Input placeholder="Disabled" disabled aria-label="Disabled" />
        </div>
      </Block>

      <Block title="Link">
        <Button variant="link" color="info" className="self-start">
          Xem thêm <ArrowRight />
        </Button>
      </Block>
    </Section>
  );
}

export default StyleGuidePage;
