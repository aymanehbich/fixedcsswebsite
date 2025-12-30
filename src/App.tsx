import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom"; // Import Routes and Route correctly
import ImageGallery from "./components/ImageGallary";
import { Notifications } from "@mantine/notifications";

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <Notifications />
      <Router>
        <Routes>
          {/* Define routes here */}
          {/* <Route path="/" element={<PathInputForm />} /> */}
          <Route path="/" element={<Navigate to="/gallery" />} />
          <Route path="/gallery" element={<ImageGallery />} />
        </Routes>
      </Router>
    </MantineProvider>
  );
}
