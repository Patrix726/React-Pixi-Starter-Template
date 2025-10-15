import { useState } from "react";
import "./App.css";
import { PixieComponent } from "./components/PixieComponent";

function App() {
	const [count, setCount] = useState(0);

	return <PixieComponent />;
}

export default App;
