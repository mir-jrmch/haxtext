import SegmentCounter from '../SegmentCounter';

export default function SegmentCounterExample() {
  return (
    <div className="p-6 max-w-2xl space-y-6">
      <SegmentCounter current={72} max={255} />
      <SegmentCounter current={230} max={255} />
      <SegmentCounter current={280} max={255} />
    </div>
  );
}
