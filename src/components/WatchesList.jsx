import Watch from './Watch';

export default function WatchList({ watches, onRemove }) {
  return (
    <div className="watches-list">
      {watches.map((watch) => (
        <Watch watch={watch} key={watch.id}
          onRemove={onRemove}/>
      ))}
    </div>
  );
};
