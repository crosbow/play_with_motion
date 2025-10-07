import Keyframe from "./components/Keyframe";
import Modal from "./components/Modal";
import SoundController from "./components/SoundController";
import XIcon from "./components/XIcon";

function App() {
  return (
    <div className="m-5 flex gap-14">
      <Modal />
      <Keyframe />
      <SoundController />
      <XIcon />
    </div>
  );
}

export default App;
