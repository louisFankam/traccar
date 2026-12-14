import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import App from '../App';
import Loader from '../common/components/Loader';
import { useAsyncTask } from '../reactHelper';
import { sessionActions } from '../store';
import LandingPage from './LandingPage';

// Visitors without a session see the presentation page on "/".
// Everything else keeps the usual behaviour handled by <App />.
const HomeGate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.session.user);
  const newServer = useSelector((state) => state.session.server.newServer);

  const [guest, setGuest] = useState(false);

  const atRoot = location.pathname === '/';

  useAsyncTask(
    async ({ signal }) => {
      if (user || !atRoot) {
        return;
      }
      const response = await fetch('api/session', { signal });
      if (response.ok) {
        dispatch(sessionActions.updateUser(await response.json()));
      } else if (newServer) {
        navigate('/register', { replace: true });
      } else {
        setGuest(true);
      }
    },
    [user, atRoot, newServer, dispatch, navigate],
  );

  if (user || !atRoot) {
    return <App />;
  }
  if (guest) {
    return <LandingPage />;
  }
  return <Loader />;
};

export default HomeGate;
