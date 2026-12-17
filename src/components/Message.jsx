function Message({ message }) {
  if (!message) return null;
  return <p className={message.ok ? "msg msg-ok" : "msg msg-error"}>{message.text}</p>;
}

export default Message;