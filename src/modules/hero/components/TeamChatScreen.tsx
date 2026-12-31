import { useLocale } from 'next-intl';
import { localize } from '@/content/localize';
import type { Hero } from '@/content/schemas/heroSchema';
import { ChatMessage } from '@/modules/hero/components/ChatMessage';
import styles from '@/modules/hero/components/TeamChatScreen.module.css';

type TeamChatScreenProps = {
  chat: Hero['screens']['chat'];
};

/** An example of how a client's question becomes a delivery. The people and the case are invented. */
export function TeamChatScreen({ chat }: TeamChatScreenProps) {
  const locale = useLocale();
  const authors = [...new Set(chat.messages.map(({ author }) => author))];
  const activeChannel = chat.channels.find(({ isActive }) => isActive);

  return (
    <div className={styles.chat}>
      <div className={styles.rail}>
        <b>{chat.workspace.initials}</b>
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.side}>
        <p className={styles.workspace}>{localize(chat.workspace.name, locale)}</p>
        <p className={styles.label}>{localize(chat.channelsLabel, locale)}</p>
        <ul>
          {chat.channels.map(({ name, isActive, unread }) => (
            <li key={name.en} data-active={isActive} data-unread={Boolean(unread)}>
              # {localize(name, locale)} {unread && <em>{unread}</em>}
            </li>
          ))}
        </ul>
        <p className={styles.label}>{localize(chat.peopleLabel, locale)}</p>
        <ul className={styles.people}>
          {chat.people.map(({ name, isOnline }) => (
            <li key={name} data-online={isOnline}>
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.main}>
        <div className={styles.header}>
          <strong># {activeChannel && localize(activeChannel.name, locale)}</strong>
          <span>{localize(chat.members, locale)}</span>
        </div>
        <div className={styles.messages}>
          <p className={styles.day}>
            <span>{localize(chat.day, locale)}</span>
          </p>
          {chat.messages.map((message) => (
            <ChatMessage key={message.time} message={message} authorIndex={authors.indexOf(message.author)} />
          ))}
        </div>
        <p className={styles.composer}>{localize(chat.placeholder, locale)}</p>
      </div>
    </div>
  );
}
