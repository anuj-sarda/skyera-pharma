type SectionTitleProps = {
  title: string;
};

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <h2 className="text-2xl font-semibold text-sky-700 mb-4">
      {title}
    </h2>
  );
}
