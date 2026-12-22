import { createContext, useContext, useEffect, useState } from 'react';
import { createReturn, fetchReturns } from '../api/returns';
import { useAuth } from './AuthContext';

// Shared book returns for every signed-in screen.
//
// What every screen gets from useReturns():
//   records       the signed-in librarian's book returns
//   isLoading     true while the returns are being fetched
//   errorMessage  the error from the last fetch, or ''
//   loadRecords   loadRecords(): fetches the returns again (the error card's Try again button)
//   addReturn     addReturn(bookReturn): sends a new return to the backend, then adds it to `records`
//
// Every screen reads these same values, so a change here shows up on every screen at once.

const ReturnsContext = createContext(null);

export function ReturnsProvider({ children }) {
  const { token, signOut } = useAuth();
  const [records, setRecords] = useState([]);
  // 1.1 Nothing has loaded yet when the app opens. What should isLoading start as?
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  async function loadRecords() {
    // 1.2 Fetch the signed-in librarian's returns with fetchReturns(token), and keep them in state:
    //   - before the request: isLoading becomes true, and errorMessage is cleared
    setIsLoading(true);
    setErrorMessage("");
    //   - when it works: store the returns in `records`
    try {
      const result = await fetchReturns(token);
      setRecords(result);
    //   - when it fails: store error.message in `errorMessage`
    } catch (error) {
      if (error.status === 401) {
        signOut();
        return;
      }
      setErrorMessage(error.message);
    //   - either way, when it's finished: isLoading becomes false
    } finally {
      setIsLoading(false);
    };
    //
    // Done for you, to paste into your catch block before you set errorMessage: an expired token
    // signs the user out, which sends them back to Sign In.
    //
    //   if (error.status === 401) {
    //     signOut();
    //     return;
    //   }
  }

  // 1.3 Call loadRecords in a useEffect that runs whenever `token` changes, so a different
  //     librarian signing in gets their own returns. When token is null (nobody is signed in),
  //     don't send a request.
  useEffect(() => {
    if (token) loadRecords();
  }, [token]);

  async function addReturn(bookReturn) {
    // 3.3 Send the new return to the backend with createReturn(token, bookReturn), then:
    //   - add the record it resolves with to the end of `records`. Use the function form of the
    //     setter, setRecords((current) => ...), so you add to the latest list
    //   - return that record, so the Check In form can show it
    //   - don't call loadRecords: the point is that every screen updates without fetching again
    //   - if createReturn throws, let the error reach the form (the form shows its message).
    //     Done for you, to use in a catch block: if (error.status === 401) signOut(); then throw error;
    try {
      const response = await createReturn(token, bookReturn);
      setRecords((currentRecords) => [...currentRecords, response.return]);
      return response.return
    } catch (error) {
      if (error.status === 401) signOut(); 
      throw error;
    }
  }

  const value = { records, isLoading, errorMessage, loadRecords, addReturn };

  return <ReturnsContext value={value}>{children}</ReturnsContext>;
}

// Call this in any screen to read the shared book returns.
export function useReturns() {
  const context = useContext(ReturnsContext);

  if (!context) {
    throw new Error('useReturns must be used inside ReturnsProvider');
  }

  return context;
}
