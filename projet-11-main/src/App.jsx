import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Single from './pages/Single';
import PageError from './pages/Error';
import Accueil from './pages/Accueil';
import Header from './components/Header';
import Footer from './components/Footer';
import APropos from './pages/APropos';

function RouteFallback() {
  return <div className="route-fallback">Chargement…</div>;
}

const proxify = (url) =>
  url?.startsWith('https://s3-eu-west-1.amazonaws.com')
    ? url.replace('https://s3-eu-west-1.amazonaws.com', '/oc-static')
    : url;

const transformItem = (item) => ({
  ...item,
  cover: proxify(item.cover),
  pictures: item.pictures?.map(proxify),
  host: { ...item.host, picture: proxify(item.host?.picture) },
});

async function fetchAll() {
  const res = await fetch('/src/data/data.json');
  const data = await res.json();
  return data.map(transformItem);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <PageError />,
    HydrateFallback: RouteFallback,
    children: [
      {
        index: true,
        element: <Accueil />,
        loader: async () => fetchAll(),
      },
      {
        path: ":id",
        element: <Single />,
        errorElement: <PageError />,
        loader: async ({ params }) => {
          const all = await fetchAll();
          const item = all.find((x) => x.id === params.id);
          if (!item) {
            throw new Response('Not Found', { status: 404, statusText: 'Not Found' });
          }
          return item;
        },
      },
      {
        path: "a-propos",
        element: <APropos />,
      },
      {
        path: "*",
        element: <PageError />,
      },
    ],
  },
], {
  future: {
    v7_partialHydration: false,
  },
});

function Root() {
  return (
    <div className="root-flex">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <RouterProvider
  router={router}
    />
  );
}

export default App
