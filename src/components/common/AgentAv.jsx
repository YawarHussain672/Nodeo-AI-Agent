const letters = { finance:'F', marketing:'M', research:'R', ops:'O', user:'Y' };

export default function AgentAv({ kind, lg }) {
  return <span className={`av ${lg ? 'lg' : ''} ${kind}`}>{letters[kind]}</span>;
}
