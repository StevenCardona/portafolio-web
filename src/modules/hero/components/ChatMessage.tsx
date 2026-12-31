import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Hero } from '@/content/schemas/heroSchema';
import styles from '@/modules/hero/components/TeamChatScreen.module.css';

type ChatMessageProps = {
  message: Hero['screens']['chat']['messages'][number];
  /** Gives each person a colour */
  authorIndex: number;
};

function getInitials(name: string): string {
  const words = name.split(' ');

  return words.map((word) => word.charAt(0)).join('');
}

export function ChatMessage({ message, authorIndex }: ChatMessageProps) {
  const locale = useLocale();
  const { author, time, text, file, thread, reactions } = message;
  const textParts = localize(text, locale).split(/(@\w+)/);

  return (
    <div className={styles.message}>
      <i data-author={authorIndex}>{getInitials(author)}</i>
      <div>
        <p className={styles.author}>
          {author} <small>{time}</small>
        </p>
        <p>
          {textParts.map((part) =>
            part.startsWith('@') ? <mark key={part}>{part}</mark> : <span key={part}>{part}</span>,
          )}
        </p>
        {file && (
          <p className={styles.file}>
            <b />
            <span>
              <strong>{localize(file.name, locale)}</strong>
              {localize(file.detail, locale)}
            </span>
          </p>
        )}
        {thread && (
          <p className={styles.thread}>
            {localize(thread.replies, locale)} <small>{localize(thread.lastReply, locale)}</small>
          </p>
        )}
        {reactions && (
          <p className={styles.reactions}>
            {reactions.map((reaction) => (
              <span key={reaction}>{reaction}</span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
