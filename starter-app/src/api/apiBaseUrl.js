import { Platform } from 'react-native';

// Where the backend runs. The backend's default port is 4000.
const PORT = 4000;

// 1.2 Testing on a physical phone? Put your computer's LAN IP address here, for example
// 'http://192.168.1.50:4000'. Leave it empty for the Android emulator, iOS simulator or web.
const PHYSICAL_DEVICE_BASE_URL = '';

export function getApiBaseUrl() {
  if (PHYSICAL_DEVICE_BASE_URL) {
    return PHYSICAL_DEVICE_BASE_URL;
  }

  // On the Android emulator, localhost is the emulator itself. 10.0.2.2 is your computer.
  if (Platform.OS === 'android') {
    return `http://10.0.2.2:${PORT}`;
  }

  // The iOS simulator and the web browser can reach your computer as localhost.
  return `http://localhost:${PORT}`;
}
