const Home: React.FC = () => {
  return (
    <div className="flex justify-center items-center min-h-full py-12">
      <div className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 p-8 bg-white max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Welcome to the Dashboard</h1>
        <p className="text-gray-600">This is the homepage of your Next.js dashboard application.</p>
      </div>
    </div>
  );
};

export default Home;
