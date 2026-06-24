function App() {
  return (
    <div className="flex justify-center items-center w-screen h-screen bg-white">
      <div className="relative h-full w-auto aspect-390/844 max-w-full overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/src/assets/videos/bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
    </div>
  );
}

export default App;
