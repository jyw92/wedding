import Calendar from './components/sections/Calendar';
import Heading from './components/sections/Heading';
import ImageGallery from './components/sections/ImageGallery';
import Intro from './components/sections/Intro';
import Video from './components/sections/Video';
import FullScreenMessage from './components/shared/FullScreenMessage';
import {useWedding} from './hooks/queries/useWedding';
import Map from '@/components/sections/Map';

function App() {
  const {data: wedding, isLoading, isError} = useWedding();

  if (isLoading) return <FullScreenMessage type="loading" />;
  if (isError || !wedding) return <FullScreenMessage type="error" />;

  const {
    date,
    galleryImages,
    groom,
    bride,
    location,
    message: {intro, invitation},
  } = wedding;

  console.log('wedding', wedding);

  return (
    <>
      <Heading date={date} />
      <Video />
      <Intro groomName={groom.name} brideName={bride.name} locationName={location.name} date={date} message={intro} />
      <ImageGallery images={galleryImages} />
      <Calendar date={date} />
      <Map location={location} />
    </>
  );
}

export default App;
