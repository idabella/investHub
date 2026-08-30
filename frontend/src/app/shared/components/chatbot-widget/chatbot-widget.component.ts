import {
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
  effect,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';
import { I18nService } from '../../../core/services/i18n.service';
import { AppIconComponent } from '../app-icon/app-icon.component';

interface ChatMessage {
  sender: 'bot' | 'user';
  text: string;
  formattedHtml?: SafeHtml;
  time: string;
  link?: string;
  isError?: boolean;
}

@Component({
  selector: 'app-chatbot-widget',
  standalone: true,
  imports: [FormsModule, AppIconComponent],
  template: `
    <div class="bot">
      @if (open()) {
        <div class="bot__panel" role="dialog" aria-label="Assistant Tunisia Invest">
          <!-- Header -->
          <header class="bot__head">
            <div class="bot__head-info">
              <div class="bot__avatar">
                <app-icon name="bot" [size]="18" />
                <span class="bot__status-dot"></span>
              </div>
              <div class="bot__head-text">
                <span class="bot__title">{{ i18n.t('chatbot.title') }}</span>
                <span class="bot__subtitle">
                  <span class="bot__live-badge"></span> IA InvestHub · En ligne
                </span>
              </div>
            </div>
            <button
              type="button"
              class="bot__icon-btn"
              (click)="open.set(false)"
              [attr.aria-label]="i18n.t('chatbot.close')"
              title="Fermer"
            >
              <app-icon name="x" [size]="16" />
            </button>
          </header>

          <!-- Messages list -->
          <div class="bot__messages" #messagesContainer>
            @for (msg of messages(); track $index) {
              <div
                class="bot__msg"
                [class.bot__msg--user]="msg.sender === 'user'"
                [class.bot__msg--bot]="msg.sender === 'bot'"
              >
                @if (msg.sender === 'bot') {
                  <div class="bot__msg-avatar">
                    <app-icon name="bot" [size]="14" />
                  </div>
                }

                <div class="bot__bubble-wrap">
                  <div
                    class="bot__bubble"
                    [class.bot__bubble--error]="msg.isError"
                  >
                    @if (msg.sender === 'bot' && msg.formattedHtml) {
                      <div class="bot__formatted-content" [innerHTML]="msg.formattedHtml"></div>
                    } @else {
                      <div class="bot__plain-content">{{ msg.text }}</div>
                    }

                    @if (msg.link) {
                      <div class="bot__link-wrap">
                        <a [href]="msg.link" class="bot__action-link">
                          <span>Explorer la section</span>
                          <app-icon name="arrow-right" [size]="14" />
                        </a>
                      </div>
                    }
                  </div>
                  <span class="bot__time">{{ msg.time }}</span>
                </div>
              </div>
            }

            @if (loading()) {
              <div class="bot__msg bot__msg--bot">
                <div class="bot__msg-avatar">
                  <app-icon name="bot" [size]="14" />
                </div>
                <div class="bot__bubble-wrap">
                  <div class="bot__bubble bot__bubble--typing">
                    <span class="bot__dot"></span>
                    <span class="bot__dot"></span>
                    <span class="bot__dot"></span>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Quick suggestions -->
          <div class="bot__suggestions">
            <div class="bot__suggestions-track">
              @for (chip of currentSuggestions(); track chip) {
                <button type="button" class="bot__chip" (click)="ask(chip)">
                  {{ chip }}
                </button>
              }
            </div>
          </div>

          <!-- Input footer -->
          <form class="bot__footer" (ngSubmit)="sendUserMessage()">
            <div class="bot__input-wrapper">
              <input
                type="text"
                class="bot__input"
                [(ngModel)]="userInput"
                name="userPrompt"
                placeholder="Posez votre question à l'IA..."
                [disabled]="loading()"
                autocomplete="off"
              />
              <button
                type="submit"
                class="bot__send-btn"
                [disabled]="!userInput.trim() || loading()"
                aria-label="Envoyer"
                title="Envoyer la question"
              >
                <app-icon name="send" [size]="15" />
              </button>
            </div>
          </form>
        </div>
      }

      <!-- Floating Action Button -->
      <button
        type="button"
        class="bot__fab"
        [class.bot__fab--open]="open()"
        (click)="toggleOpen()"
        aria-label="Assistant Virtuel Tunisia Invest"
      >
        <app-icon [name]="open() ? 'x' : 'message-circle'" [size]="22" />
        @if (!open()) {
          <span class="bot__fab-ping"></span>
        }
      </button>
    </div>
  `,
  styles: [
    `
      .bot {
        position: fixed;
        right: 1.25rem;
        bottom: 1.25rem;
        z-index: 150;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.75rem;
        font-family: inherit;
      }

      /* Floating Action Button */
      .bot__fab {
        width: 3.4rem;
        height: 3.4rem;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: linear-gradient(135deg, #f3d495 0%, #d4a753 100%);
        color: #0a1628;
        cursor: pointer;
        display: grid;
        place-items: center;
        box-shadow: 0 8px 25px rgba(212, 167, 83, 0.45), 0 2px 6px rgba(0, 0, 0, 0.2);
        transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        position: relative;
      }

      .bot__fab:hover {
        transform: scale(1.08) translateY(-2px);
        box-shadow: 0 12px 30px rgba(212, 167, 83, 0.6);
      }

      .bot__fab:active {
        transform: scale(0.95);
      }

      .bot__fab--open {
        background: #1e293b;
        color: #f8fafc;
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      }

      .bot__fab-ping {
        position: absolute;
        top: 2px;
        right: 2px;
        width: 11px;
        height: 11px;
        background: #22c55e;
        border-radius: 999px;
        border: 2px solid #0a1628;
        animation: pulse-ring 2s infinite ease-out;
      }

      @keyframes pulse-ring {
        0% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
        70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(34, 197, 94, 0); }
        100% { transform: scale(0.9); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
      }

      /* Panel: exact original compact dimensions */
      .bot__panel {
        width: min(22rem, calc(100vw - 2.5rem));
        height: 28rem;
        background: rgba(15, 23, 42, 0.96);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(231, 194, 122, 0.25);
        border-radius: 1.25rem;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: bot-appear 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      }

      @keyframes bot-appear {
        from { opacity: 0; transform: scale(0.92) translateY(12px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }

      /* Header */
      .bot__head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.85rem 1rem;
        background: linear-gradient(135deg, rgba(231, 194, 122, 0.15) 0%, rgba(30, 41, 59, 0.8) 100%);
        border-bottom: 1px solid rgba(231, 194, 122, 0.18);
      }

      .bot__head-info {
        display: flex;
        align-items: center;
        gap: 0.65rem;
      }

      .bot__avatar {
        width: 2.2rem;
        height: 2.2rem;
        border-radius: 999px;
        background: linear-gradient(135deg, #f3d495 0%, #d4a753 100%);
        color: #0a1628;
        display: grid;
        place-items: center;
        position: relative;
        box-shadow: 0 4px 12px rgba(212, 167, 83, 0.3);
      }

      .bot__status-dot {
        position: absolute;
        bottom: 0px;
        right: 0px;
        width: 8px;
        height: 8px;
        background: #22c55e;
        border-radius: 999px;
        border: 2px solid #0f172a;
      }

      .bot__title {
        font-weight: 700;
        font-size: 0.95rem;
        color: #f8fafc;
        display: block;
        letter-spacing: -0.01em;
      }

      .bot__subtitle {
        font-size: 0.72rem;
        color: #94a3b8;
        display: flex;
        align-items: center;
        gap: 0.35rem;
        margin-top: 0.1rem;
      }

      .bot__live-badge {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #22c55e;
        display: inline-block;
      }

      .bot__icon-btn {
        width: 1.85rem;
        height: 1.85rem;
        border-radius: 0.5rem;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: rgba(255, 255, 255, 0.04);
        cursor: pointer;
        color: #94a3b8;
        display: grid;
        place-items: center;
        transition: all 0.15s ease;
      }

      .bot__icon-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #f8fafc;
        transform: rotate(90deg);
      }

      /* Messages area */
      .bot__messages {
        flex: 1;
        overflow-y: auto;
        padding: 0.9rem 0.85rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        scrollbar-width: thin;
        scrollbar-color: rgba(231, 194, 122, 0.3) transparent;
      }

      .bot__messages::-webkit-scrollbar {
        width: 4px;
      }

      .bot__messages::-webkit-scrollbar-track {
        background: transparent;
      }

      .bot__messages::-webkit-scrollbar-thumb {
        background: rgba(231, 194, 122, 0.25);
        border-radius: 999px;
      }

      .bot__messages::-webkit-scrollbar-thumb:hover {
        background: rgba(231, 194, 122, 0.5);
      }

      .bot__msg {
        display: flex;
        gap: 0.5rem;
        max-width: 88%;
        animation: msg-in 0.2s ease-out;
      }

      @keyframes msg-in {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .bot__msg--bot {
        align-self: flex-start;
      }

      .bot__msg--user {
        align-self: flex-end;
        flex-direction: row-reverse;
      }

      .bot__msg-avatar {
        width: 1.5rem;
        height: 1.5rem;
        border-radius: 999px;
        background: rgba(231, 194, 122, 0.15);
        border: 1px solid rgba(231, 194, 122, 0.3);
        color: #e7c27a;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        margin-top: 0.15rem;
      }

      .bot__bubble-wrap {
        display: flex;
        flex-direction: column;
      }

      .bot__msg--user .bot__bubble-wrap {
        align-items: flex-end;
      }

      .bot__bubble {
        padding: 0.65rem 0.9rem;
        border-radius: 1rem;
        font-size: 0.85rem;
        line-height: 1.5;
        position: relative;
        word-break: break-word;
      }

      .bot__msg--bot .bot__bubble {
        background: rgba(30, 41, 59, 0.75);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: #e2e8f0;
        border-top-left-radius: 0.25rem;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
      }

      .bot__msg--user .bot__bubble {
        background: linear-gradient(135deg, #f3d495 0%, #d4a753 100%);
        color: #0a1628;
        font-weight: 600;
        border-top-right-radius: 0.25rem;
        box-shadow: 0 4px 15px rgba(212, 167, 83, 0.25);
      }

      .bot__bubble--error {
        border-color: rgba(239, 68, 68, 0.4) !important;
        background: rgba(239, 68, 68, 0.12) !important;
        color: #fca5a5 !important;
      }

      /* Formatted Content & Bold Texture */
      :host ::ng-deep .bot__formatted-content {
        line-height: 1.52;
      }

      :host ::ng-deep .bot__formatted-content p {
        margin: 0 0 0.45rem 0;
      }

      :host ::ng-deep .bot__formatted-content p:last-child {
        margin-bottom: 0;
      }

      /* Bold Texture Styling */
      :host ::ng-deep .bot-bold {
        font-weight: 700;
        color: #f6d48c;
        background: rgba(231, 194, 122, 0.14);
        padding: 0.06rem 0.3rem;
        border-radius: 0.25rem;
        border: 1px solid rgba(231, 194, 122, 0.22);
        letter-spacing: 0.01em;
        display: inline-block;
        line-height: 1.25;
      }

      :host ::ng-deep .bot-h {
        font-size: 0.9rem;
        font-weight: 700;
        color: #f8fafc;
        margin: 0.65rem 0 0.3rem 0;
        padding-bottom: 0.2rem;
        border-bottom: 1px solid rgba(231, 194, 122, 0.2);
        display: flex;
        align-items: center;
        gap: 0.35rem;
      }

      :host ::ng-deep .bot-h:first-child {
        margin-top: 0;
      }

      :host ::ng-deep .bot-ul {
        margin: 0.35rem 0 0.5rem 0;
        padding-left: 1rem;
        list-style-type: none;
      }

      :host ::ng-deep .bot-li {
        position: relative;
        margin-bottom: 0.3rem;
      }

      :host ::ng-deep .bot-li::before {
        content: '•';
        color: #e7c27a;
        font-weight: bold;
        font-size: 1rem;
        position: absolute;
        left: -0.75rem;
        top: -0.1rem;
      }

      :host ::ng-deep .bot-code {
        font-family: monospace;
        font-size: 0.8rem;
        background: rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 0.08rem 0.25rem;
        border-radius: 4px;
        color: #cbd5e1;
      }

      :host ::ng-deep .bot-para-break {
        height: 0.4rem;
      }

      /* Links */
      .bot__link-wrap {
        margin-top: 0.55rem;
        padding-top: 0.4rem;
        border-top: 1px dashed rgba(255, 255, 255, 0.1);
      }

      .bot__action-link {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        color: #e7c27a;
        font-size: 0.75rem;
        font-weight: 600;
        text-decoration: none;
        background: rgba(231, 194, 122, 0.08);
        border: 1px solid rgba(231, 194, 122, 0.25);
        padding: 0.2rem 0.5rem;
        border-radius: 0.35rem;
        transition: all 0.15s ease;
      }

      .bot__action-link:hover {
        background: rgba(231, 194, 122, 0.2);
        color: #fef08a;
        transform: translateX(2px);
      }

      /* Typing Animation */
      .bot__bubble--typing {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 0.65rem 0.95rem;
      }

      .bot__dot {
        width: 6px;
        height: 6px;
        background: #e7c27a;
        border-radius: 50%;
        animation: typing-dots 1.4s infinite ease-in-out both;
      }

      .bot__dot:nth-child(1) { animation-delay: -0.32s; }
      .bot__dot:nth-child(2) { animation-delay: -0.16s; }

      @keyframes typing-dots {
        0%, 80%, 100% { transform: scale(0.3); opacity: 0.3; }
        40% { transform: scale(1.1); opacity: 1; }
      }

      .bot__time {
        font-size: 0.66rem;
        color: #64748b;
        margin-top: 0.2rem;
        padding: 0 0.3rem;
      }

      /* Quick suggestions */
      .bot__suggestions {
        padding: 0.4rem 0.65rem;
        background: rgba(15, 23, 42, 0.6);
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        overflow: hidden;
      }

      .bot__suggestions-track {
        display: flex;
        gap: 0.4rem;
        overflow-x: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
        padding: 0.05rem 0;
      }

      .bot__suggestions-track::-webkit-scrollbar {
        display: none;
      }

      .bot__chip {
        font-size: 0.72rem;
        font-weight: 500;
        padding: 0.3rem 0.65rem;
        border-radius: 999px;
        border: 1px solid rgba(231, 194, 122, 0.25);
        background: rgba(30, 41, 59, 0.8);
        color: #cbd5e1;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.2s ease;
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }

      .bot__chip:hover {
        border-color: #e7c27a;
        background: rgba(231, 194, 122, 0.15);
        color: #f8fafc;
        transform: translateY(-1px);
      }

      .bot__chip:active {
        transform: scale(0.96);
      }

      /* Input footer */
      .bot__footer {
        padding: 0.55rem 0.75rem 0.75rem;
        background: rgba(15, 23, 42, 0.95);
        border-top: 1px solid rgba(255, 255, 255, 0.06);
      }

      .bot__input-wrapper {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        background: rgba(30, 41, 59, 0.6);
        border: 1px solid rgba(231, 194, 122, 0.25);
        border-radius: 999px;
        padding: 0.25rem 0.3rem 0.25rem 0.8rem;
        transition: all 0.2s ease;
      }

      .bot__input-wrapper:focus-within {
        border-color: #e7c27a;
        box-shadow: 0 0 0 3px rgba(231, 194, 122, 0.15);
        background: rgba(30, 41, 59, 0.9);
      }

      .bot__input {
        flex: 1;
        background: transparent;
        border: 0;
        outline: none;
        font-size: 0.84rem;
        color: #f8fafc;
      }

      .bot__input::placeholder {
        color: #64748b;
      }

      .bot__send-btn {
        width: 2rem;
        height: 2rem;
        border-radius: 999px;
        border: 0;
        background: linear-gradient(135deg, #f3d495 0%, #d4a753 100%);
        color: #0a1628;
        display: grid;
        place-items: center;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        flex-shrink: 0;
        box-shadow: 0 2px 8px rgba(212, 167, 83, 0.3);
      }

      .bot__send-btn:hover:not(:disabled) {
        transform: scale(1.08);
        box-shadow: 0 4px 12px rgba(212, 167, 83, 0.5);
      }

      .bot__send-btn:active:not(:disabled) {
        transform: scale(0.92);
      }

      .bot__send-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
        background: #475569;
        color: #94a3b8;
        box-shadow: none;
      }
    `,
  ],
})
export class ChatbotWidgetComponent {
  readonly i18n = inject(I18nService);
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);

  readonly messagesContainer = viewChild<ElementRef<HTMLDivElement>>('messagesContainer');
  readonly open = signal(false);
  readonly loading = signal(false);
  userInput = '';

  readonly currentSuggestions = signal<string[]>([
    '💡 Fiscalité',
    '👔 Experts certifiés',
    '🏢 Créer société',
    '🚀 Secteurs porteurs',
  ]);

  readonly messages = signal<ChatMessage[]>([
    {
      sender: 'bot',
      text: 'Bonjour ! Je suis votre assistant virtuel officiel Tunisia Invest. Comment puis-je vous orienter aujourd’hui ?',
      formattedHtml: this.parseMarkdown(
        'Bonjour ! Je suis votre **assistant officiel Tunisia Invest**.\n\nComment puis-je vous aider aujourd’hui ? Explorez les **avantages fiscaux**, les **secteurs porteurs** ou posez-moi vos questions.'
      ),
      time: this.currentTime(),
    },
  ]);

  constructor() {
    effect(() => {
      this.messages();
      this.loading();
      setTimeout(() => this.scrollToBottom(), 50);
    });
  }

  toggleOpen(): void {
    this.open.update((v) => !v);
    if (this.open()) {
      setTimeout(() => this.scrollToBottom(), 100);
    }
  }

  ask(question: string): void {
    this.userInput = question;
    this.sendUserMessage();
  }

  sendUserMessage(): void {
    const text = this.userInput.trim();
    if (!text || this.loading()) return;

    const time = this.currentTime();
    this.messages.update((prev) => [...prev, { sender: 'user', text, time }]);
    this.userInput = '';
    this.loading.set(true);

    this.http
      .post<{ reply: string; suggestions?: string[]; link?: string }>(`${environment.apiUrl}/chatbot/message`, {
        message: text,
        lang: this.i18n.lang(),
      })
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          this.messages.update((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: res.reply,
              formattedHtml: this.parseMarkdown(res.reply),
              time: this.currentTime(),
              link: res.link,
            },
          ]);
          if (res.suggestions && res.suggestions.length > 0) {
            this.currentSuggestions.set(res.suggestions);
          }
        },
        error: (err) => {
          this.loading.set(false);
          const errorMsg =
            err?.error?.reply ||
            'La plateforme Tunisia Invest vous permet d’explorer les opportunités d’investissement, les avantages fiscaux et d’échanger avec des experts certifiés.';
          this.messages.update((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: errorMsg,
              formattedHtml: this.parseMarkdown(errorMsg),
              time: this.currentTime(),
            },
          ]);
        },
      });
  }

  /**
   * Safe and robust Markdown parser for Bot responses.
   * Formats **bold text** with custom golden texture badges,
   * handles headings, bullet lists, code, and clean spacing.
   */
  private parseMarkdown(raw: string): SafeHtml {
    if (!raw) return '';

    // 1. Sanitize raw HTML tags to prevent XSS
    let html = raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 2. Bold text formatting: **word** or __word__ -> <strong class="bot-bold">word</strong>
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="bot-bold">$1</strong>');
    html = html.replace(/__(.*?)__/g, '<strong class="bot-bold">$1</strong>');

    // 3. Italic formatting: *word* -> <em>word</em> (excluding list markers)
    html = html.replace(/(?<!\*)\*(?!\s)([^*]+)(?<!\s)\*(?!\*)/g, '<em>$1</em>');

    // 4. Inline code: `code`
    html = html.replace(/`([^`]+)`/g, '<code class="bot-code">$1</code>');

    // 5. Headings: ### Title or ## Title
    html = html.replace(/^### (.*$)/gim, '<h5 class="bot-h">$1</h5>');
    html = html.replace(/^## (.*$)/gim, '<h4 class="bot-h">$1</h4>');
    html = html.replace(/^# (.*$)/gim, '<h4 class="bot-h">$1</h4>');

    // 6. List processing (* item or - item or 1. item)
    const lines = html.split('\n');
    let inList = false;
    const processedLines: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (/^[\*\-]\s+(.+)/.test(line)) {
        if (!inList) {
          processedLines.push('<ul class="bot-ul">');
          inList = true;
        }
        processedLines.push(line.replace(/^[\*\-]\s+(.+)/, '<li class="bot-li">$1</li>'));
      } else if (/^\d+\.\s+(.+)/.test(line)) {
        if (!inList) {
          processedLines.push('<ul class="bot-ul">');
          inList = true;
        }
        processedLines.push(line.replace(/^\d+\.\s+(.+)/, '<li class="bot-li">$1</li>'));
      } else {
        if (inList) {
          processedLines.push('</ul>');
          inList = false;
        }
        processedLines.push(lines[i]);
      }
    }
    if (inList) {
      processedLines.push('</ul>');
    }
    html = processedLines.join('\n');

    // 7. Paragraph and line breaks
    html = html
      .replace(/\n{2,}/g, '<div class="bot-para-break"></div>')
      .replace(/\n/g, '<br/>');

    // Clean up unwanted <br/> adjacent to block elements
    html = html.replace(/<br\/>(?=<\/?(ul|li|h4|h5|div))/gi, '');
    html = html.replace(/(<\/(ul|li|h4|h5|div)>)<br\/>/gi, '$1');

    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  private scrollToBottom(): void {
    const el = this.messagesContainer()?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }

  private currentTime(): string {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  }
}

