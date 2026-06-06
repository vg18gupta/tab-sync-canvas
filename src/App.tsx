import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import CanvasHome from './pages/CanvasHome';
import CanvasMirror from './pages/CanvasMirror';
import ErrorPage from './pages/ErrorPage';

const routes = createBrowserRouter([
  {
    path: '/',
    element: <CanvasHome />,
    errorElement: <ErrorPage />
  },
  {
    path: '/mirror',
    element: <CanvasMirror />,
    errorElement: <ErrorPage />
  }
]);

function App() {
  return (
    <RouterProvider router={routes} />
  );
}

export default App;
