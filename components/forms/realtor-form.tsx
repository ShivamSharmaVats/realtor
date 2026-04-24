"use client";

import { FormEvent, useState } from "react";

interface RealtorFormProps {
  defaultMessage: string;
  teamLabel: string;
}

export function RealtorForm({ defaultMessage, teamLabel }: RealtorFormProps): React.JSX.Element {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  const [note, setNote] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNote(`Thanks ${name || "there"}! A ${teamLabel} specialist will contact you at ${email} soon.`);
  };

  return (
    <form className="realtor-form" onSubmit={onSubmit}>
      <label>
        Name
        <input type="text" name="name" required value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <button type="submit" className="button">
        Send
      </button>
      <p className="form-note" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
