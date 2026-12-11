
import Post from './components/post.jsx';
import image1 from './images/image1.png';
import image2 from './images/image2.jpg';
import image3 from './images/image3.png';
import './App.css';

function App() {
  return (
    <div className="posts">
      <h1>Mini Image Feed</h1>
      <Post title="Beautiful Sunset" content="Check out this amazing sunset I captured!" image={image1} />
      <Post title="Delicious Food" content="This meal was absolutely delicious!" image={image2} />
      <Post title="Cute Puppy" content="Look at this adorable puppy I found!" image={image3} />
    </div>
  );
}


export default App;

