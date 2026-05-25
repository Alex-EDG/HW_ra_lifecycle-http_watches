import './App.css';
import './assets/css/google-icons.css';
import WatchForm from './components/WatchForm';
import { useState } from 'react';
import WatchesList from './components/WatchesList';
import { nanoid } from 'nanoid';

function App() {
  const [ watches, setWatches ] = useState([]);
  const [ title, setTitle ] = useState('');
  const [ timezone, setTimezone ] = useState('');
  const handlerChangeTitle = (event) => {
    setTitle(event.target.value);
  };
  const handlerChangeTimezone = (event) => {
    setTimezone(event.target.value);
  };
  const onSubmit = (event) => {
    event.preventDefault();
    if (!title) return;
    setWatches([ ...watches, {
      id: nanoid(),
      title,
      timezone
    } ]);
    setTitle('');
    setTimezone('');
  };
  const onRemove = (id) => {
    setWatches(watches.filter(clock => clock.id !== id));
  };
  return (
    <div className="app">
      <WatchForm onSubmit={onSubmit} handlerChangeTitle={handlerChangeTitle}
        handlerChangeTimezone={handlerChangeTimezone}
        timezone={timezone} title={title}/>
      <WatchesList watches={watches} onRemove={onRemove}/>
    </div>
  );
};

export default App;
