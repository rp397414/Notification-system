import { Navbar } from './components/layout/Navbar';
import { NotificationContainer } from './features/notifications/components/NotificationContainer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <NotificationContainer />
      <main className="p-8">
        <h1 className="text-2xl font-bold">Redux Toolkit Notification System</h1>
        <p className="mt-4 text-gray-600">Click the buttons in the navbar to test.</p>
      </main>
    </div>
  );
}

export default App;