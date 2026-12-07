type Props = { title: string; note?: string };

export default function SectionHead({ title, note }: Props) {
  return (
    <div className="shead">
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}
