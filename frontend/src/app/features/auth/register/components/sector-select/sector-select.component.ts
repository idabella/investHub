import { Component, Input, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Sector } from '../../models/register.models';
import { SectorService } from '../../services/sector.service';
import { AppIconComponent } from '../../../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-sector-select',
  standalone: true,
  imports: [CommonModule, AppIconComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SectorSelectComponent),
      multi: true,
    },
  ],
  template: `
    <div class="sector-select">
      <!-- Selected chips -->
      @if (selected.length > 0) {
        <div class="sector-select__chips">
          @for (id of selected; track id) {
            <span class="sector-select__chip">
              {{ getLabelById(id) }}
              <button
                type="button"
                class="sector-select__chip-remove"
                (click)="remove(id)"
                [attr.aria-label]="'Remove ' + getLabelById(id)"
              >
                <app-icon name="x" [size]="12" />
              </button>
            </span>
          }
        </div>
      }

      <!-- Dropdown trigger -->
      <div class="sector-select__trigger-wrap" [class.sector-select__trigger-wrap--open]="open">
        <button
          type="button"
          class="sector-select__trigger input"
          (click)="toggle()"
          [attr.aria-expanded]="open"
          aria-haspopup="listbox"
        >
          <span class="sector-select__placeholder">
            {{ selected.length === 0 ? (multiple ? 'Sélectionnez des secteurs…' : 'Sélectionnez un secteur…') : (multiple ? 'Ajouter un secteur…' : 'Changer de secteur…') }}
          </span>
          <app-icon
            name="chevron-down"
            [size]="16"
            className="sector-select__chevron"
            [class.sector-select__chevron--open]="open"
          />
        </button>

        @if (open) {
          <div class="sector-select__dropdown" role="listbox" aria-multiselectable="true">
            @for (sector of sectors; track sector.id) {
              @if (!isSelected(sector.id)) {
                <button
                  type="button"
                  class="sector-select__option"
                  role="option"
                  [attr.aria-selected]="isSelected(sector.id)"
                  (click)="add(sector)"
                >
                  {{ sector.label }}
                </button>
              }
            }
            @if (availableSectors.length === 0) {
              <p class="sector-select__empty">Tous les secteurs sont sélectionnés</p>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .sector-select {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .sector-select__chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .sector-select__chip {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.2rem 0.5rem 0.2rem 0.65rem;
      border-radius: 999px;
      background: color-mix(in srgb, var(--primary) 12%, var(--card));
      color: var(--primary);
      font-size: 0.78rem;
      font-weight: 600;
      border: 1px solid color-mix(in srgb, var(--primary) 20%, var(--border));
    }

    .sector-select__chip-remove {
      display: inline-flex;
      align-items: center;
      border: none;
      background: none;
      cursor: pointer;
      color: inherit;
      padding: 1px;
      border-radius: 50%;
      opacity: 0.7;
      transition: opacity 0.15s;

      &:hover { opacity: 1; }
    }

    .sector-select__trigger-wrap {
      position: relative;
    }

    .sector-select__trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      text-align: left;
      background: var(--card);
    }

    .sector-select__placeholder {
      color: color-mix(in srgb, var(--muted-foreground) 55%, var(--background));
      font-size: 0.88rem;
    }

    .sector-select__chevron {
      color: var(--muted-foreground);
      transition: transform 0.2s ease;
      flex-shrink: 0;
    }

    .sector-select__chevron--open {
      transform: rotate(180deg);
    }

    .sector-select__dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-elegant);
      z-index: 100;
      max-height: 12rem;
      overflow-y: auto;
      animation: fade-in 0.15s ease;
    }

    .sector-select__option {
      width: 100%;
      padding: 0.6rem 0.85rem;
      border: none;
      background: none;
      cursor: pointer;
      font-size: 0.88rem;
      color: var(--foreground);
      text-align: left;
      transition: background 0.15s ease;

      &:hover { background: var(--muted); }
    }

    .sector-select__empty {
      padding: 0.75rem 0.85rem;
      color: var(--muted-foreground);
      font-size: 0.85rem;
      font-style: italic;
      margin: 0;
    }
  `],
})
export class SectorSelectComponent implements ControlValueAccessor, OnInit {
  @Input() multiple = true;
  sectors: Sector[] = [];
  selected: string[] = [];
  open = false;
  disabled = false;

  private onChange: (v: string[] | string | null) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private readonly sectorService: SectorService) {}

  ngOnInit(): void {
    this.sectorService.getAll().subscribe((s) => (this.sectors = s));
    document.addEventListener('click', this.onOutsideClick);
  }

  ngOnDestroy(): void {
    document.removeEventListener('click', this.onOutsideClick);
  }

  private onOutsideClick = (e: MouseEvent): void => {
    const target = e.target as HTMLElement;
    if (!target.closest('app-sector-select')) {
      this.open = false;
    }
  };

  get availableSectors(): Sector[] {
    return this.sectors.filter((s) => !this.selected.includes(s.id));
  }

  getLabelById(id: string): string {
    return this.sectors.find((s) => s.id === id)?.label ?? id;
  }

  isSelected(id: string): boolean {
    return this.selected.includes(id);
  }

  toggle(): void {
    if (!this.disabled) this.open = !this.open;
  }

  add(sector: Sector): void {
    if (this.multiple) {
      if (!this.selected.includes(sector.id)) {
        this.selected = [...this.selected, sector.id];
        this.emit();
      }
    } else {
      this.selected = [sector.id];
      this.emit();
    }
    this.open = false;
  }

  remove(id: string): void {
    this.selected = this.selected.filter((s) => s !== id);
    this.emit();
    this.onTouched();
  }

  private emit(): void {
    this.onChange(this.multiple ? this.selected : (this.selected[0] ?? null));
    this.onTouched();
  }

  writeValue(v: string[] | string | null): void {
    if (Array.isArray(v)) {
      this.selected = v;
    } else if (typeof v === 'string' && v) {
      this.selected = [v];
    } else {
      this.selected = [];
    }
  }

  registerOnChange(fn: (v: string[] | string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }
}
